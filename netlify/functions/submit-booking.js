'use strict';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const MIN_SUBMIT_DELAY_MS = 3000;
const MAX_NOTES_LENGTH = 1500;
const MAX_NAME_LENGTH = 120;
const MAX_PHONE_LENGTH = 40;
const MAX_POSTCODE_LENGTH = 20;

// Best-effort in-memory throttling per warm function instance.
const rateWindowMs = 10 * 60 * 1000;
const maxRequestsPerWindow = 20;
const rateBuckets = new Map();

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    },
    body: JSON.stringify(payload)
  };
}

function sanitizeText(value, maxLength) {
  if (!value) return '';
  return String(value).replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(value || '');
}

function isValidDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value || '');
}

function isValidTime(value) {
  return /^\d{2}:\d{2}$/.test(value || '');
}

function isSuspiciousPhone(value) {
  const normalized = (value || '').replace(/[^\d+]/g, '');
  return normalized.length < 8 || normalized.length > 16;
}

function isSuspiciousPostcode(value) {
  const normalized = (value || '').replace(/\s+/g, '').toUpperCase();
  return normalized.length < 4 || normalized.length > 8;
}

function getClientIp(event) {
  const forwarded = event.headers['x-forwarded-for'] || event.headers['X-Forwarded-For'] || '';
  return String(forwarded).split(',')[0].trim() || 'unknown';
}

function checkRateLimit(clientIp) {
  const now = Date.now();
  const bucket = rateBuckets.get(clientIp) || [];
  const recent = bucket.filter((ts) => now - ts < rateWindowMs);

  if (recent.length >= maxRequestsPerWindow) {
    rateBuckets.set(clientIp, recent);
    return false;
  }

  recent.push(now);
  rateBuckets.set(clientIp, recent);
  return true;
}

function getRequestId(event, parsed) {
  const headerId = sanitizeText(
    event.headers['x-request-id'] || event.headers['X-Request-ID'] || '',
    100
  );
  if (headerId) return headerId;

  const bodyId = sanitizeText(parsed.requestId, 100);
  if (bodyId) return bodyId;

  return `req-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

exports.handler = async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, { success: false, message: 'Method not allowed.' });
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    console.error('Missing WEB3FORMS_ACCESS_KEY environment variable.');
    return jsonResponse(500, { success: false, message: 'Booking service is temporarily unavailable.' });
  }

  let parsed;
  try {
    parsed = JSON.parse(event.body || '{}');
  } catch (error) {
    return jsonResponse(400, { success: false, message: 'Invalid request payload.' });
  }

  const requestId = getRequestId(event, parsed);

  const clientIp = getClientIp(event);
  if (!checkRateLimit(clientIp)) {
    console.warn('Rate limit triggered', { requestId, clientIp });
    return jsonResponse(429, { success: false, message: 'Too many requests. Please try again later.', requestId });
  }

  // Honeypot: real users should never fill this hidden field.
  if (sanitizeText(parsed.company, 80)) {
    console.warn('Honeypot triggered', { requestId, clientIp });
    return jsonResponse(200, { success: true, message: 'Request received.', requestId });
  }

  const startedAt = Number(parsed.formStartedAt || 0);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_SUBMIT_DELAY_MS) {
    return jsonResponse(400, { success: false, message: 'Please take a moment and try again.', requestId });
  }

  const payload = {
    service: sanitizeText(parsed.service, 140),
    serviceSlug: sanitizeText(parsed.serviceSlug, 80),
    category: sanitizeText(parsed.category, 140),
    plan: sanitizeText(parsed.plan, 140),
    quantity: Math.max(1, Number(parsed.quantity || 1) || 1),
    date: sanitizeText(parsed.date, 10),
    time: sanitizeText(parsed.time, 5),
    name: sanitizeText(parsed.name, MAX_NAME_LENGTH),
    email: sanitizeText(parsed.email, 160),
    phone: sanitizeText(parsed.phone, MAX_PHONE_LENGTH),
    postcode: sanitizeText(parsed.postcode, MAX_POSTCODE_LENGTH),
    notes: sanitizeText(parsed.notes, MAX_NOTES_LENGTH),
    sourcePage: sanitizeText(parsed.sourcePage, 200),
    requestId
  };

  if (!payload.service || !payload.category || !payload.plan || !payload.name || !payload.email || !payload.phone || !payload.postcode || !payload.date || !payload.time) {
    return jsonResponse(400, { success: false, message: 'Please complete all required fields.', requestId });
  }

  if (!isValidEmail(payload.email) || !isValidDate(payload.date) || !isValidTime(payload.time) || isSuspiciousPhone(payload.phone) || isSuspiciousPostcode(payload.postcode)) {
    return jsonResponse(400, { success: false, message: 'Please check your details and try again.', requestId });
  }

  const web3Body = {
    access_key: accessKey,
    subject: `Booking request: ${payload.service}`,
    from_name: payload.name,
    replyto: payload.email,
    ...payload,
    submittedAt: new Date().toISOString(),
    ip: clientIp
  };

  try {
    const upstream = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(web3Body)
    });

    const upstreamResult = await upstream.json();
    if (!upstream.ok || !upstreamResult.success) {
      console.error('Web3Forms request failed', {
        requestId,
        status: upstream.status,
        result: upstreamResult
      });
      return jsonResponse(502, { success: false, message: 'Could not send booking request right now.', requestId });
    }

    return jsonResponse(200, { success: true, message: 'Booking request sent successfully.', requestId });
  } catch (error) {
    console.error('Booking proxy error', { requestId, error });
    return jsonResponse(500, { success: false, message: 'Booking service is temporarily unavailable.', requestId });
  }
};
