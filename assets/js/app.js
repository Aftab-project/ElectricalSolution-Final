// Ensure page starts at top on load
document.documentElement.style.scrollBehavior = 'auto';
if (window.location.hash) {
  window.location.hash = '';
}
window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

const state = {
  services: [],
  currency: 'GBP',
  basePath: window.location.pathname.includes('/service/') ? '..' : '.'
};

const fallbackServiceData = {
  currency: 'GBP',
  company: 'Electrical Solution London',
  services: [
    {
      slug: 'electrical-installation-condition-report-eicr',
      title: 'Electrical Installation Condition Report (EICR)',
      short: 'Check your entire electrical system to ensure safety and compliance.',
      categories: [
        {
          name: 'For Residential Property',
          plans: [
            { label: 'Studio Flat', price: 79.99 },
            { label: '1–2 bedrooms', price: 99.99 },
            { label: '3–4 bedrooms', price: 119.99 },
            { label: '5–6 bedrooms', price: 149.99 }
          ]
        },
        {
          name: 'For Commercial Property',
          plans: [
            { label: '1–5 circuits', price: 149.99 },
            { label: '6–10 circuits', price: 199.99 },
            { label: '11–20 circuits', price: 249.99 }
          ]
        }
      ]
    },
    {
      slug: 'ev-charger-installation',
      title: 'EV Charger Installation',
      short: 'Fast and reliable home EV charger setup.',
      categories: [
        {
          name: 'For General Service',
          plans: [
            { label: 'Installation Only', price: 399.99 }
          ]
        }
      ]
    },
    {
      slug: 'fuse-box-installation',
      title: 'Fuse Box Installation',
      short: 'Upgrade or install your fuse box for safety and reliability.',
      categories: [
        {
          name: 'For Residential Property',
          plans: [
            { label: 'Up to 6 Circuits', price: 499.99 },
            { label: 'Up to 12 Circuits', price: 599.0 },
            { label: 'Up to 16 Circuits', price: 699.99 }
          ]
        },
        {
          name: 'For Commercial Property',
          plans: [
            { label: 'Up to 6 Circuits', price: 699.99 },
            { label: 'Up to 12 Circuits', price: 799.0 },
            { label: 'Up to 16 Circuits', price: 899.0 }
          ]
        }
      ]
    },
    {
      slug: 'portable-appliance-testing-pat',
      title: 'Portable Appliance Testing (PAT)',
      short: 'Test appliances to prevent hazards and keep your property safe.',
      categories: [
        {
          name: 'For Residential Property',
          plans: [
            { label: '1–10 items', price: 59.99 },
            { label: '11–20 items', price: 79.99 },
            { label: '21–40 items', price: 99.99 }
          ]
        },
        {
          name: 'For Commercial Property',
          plans: [
            { label: '1–10 items', price: 79.99 },
            { label: '11–20 items', price: 99.99 },
            { label: '21–30 items', price: 119.99 },
            { label: 'Custom Plan (31 items)', price: 121.99, quantity: 31 }
          ]
        }
      ]
    },
    {
      slug: 'emergency-lighting-certificates',
      title: 'Emergency Lighting Certificates',
      short: 'Test and certify emergency lighting for full compliance.',
      categories: [
        {
          name: 'For Residential Property',
          plans: [
            { label: '1–3 Emergency Lights', price: 59.99 },
            { label: '4–6 Emergency Lights', price: 79.99 },
            { label: '7–12 Emergency Lights', price: 129.99 },
            { label: 'Custom Plan (13 lights)', price: 149.99, quantity: 13 }
          ]
        },
        {
          name: 'For Commercial Property',
          plans: [
            { label: '1–3 Emergency Lights', price: 79.99 },
            { label: '4–6 Emergency Lights', price: 99.99 },
            { label: '7–12 Emergency Lights', price: 149.99 },
            { label: 'Custom Plan (13 lights)', price: 179.99, quantity: 13 }
          ]
        }
      ]
    },
    {
      slug: 'emergency-lighting-installation',
      title: 'Emergency Lighting Installation',
      short: 'Professional emergency lighting installation.',
      categories: [
        {
          name: 'For General Service',
          plans: [
            { label: 'Installation Only (per light)', price: 139.99, quantity: 1 }
          ]
        }
      ]
    },
    {
      slug: 'fire-risk-assessment',
      title: 'Fire Risk Assessment',
      short: 'Identify risks and strengthen fire safety with a thorough assessment.',
      categories: [
        {
          name: 'For Residential Property',
          plans: [
            { label: 'HMO Fire Risk Assessment', price: 349.99 },
            { label: 'Standard Property Assessment', price: 249.99 }
          ]
        },
        {
          name: 'For Commercial Property',
          plans: [
            { label: 'Commercial Property Assessment', price: 399.99 },
            { label: 'Communal Area Assessment', price: 299.99 }
          ]
        }
      ]
    },
    {
      slug: 'fire-alarm-certificates',
      title: 'Fire Alarm Certificates',
      short: 'Certify your fire alarm system to meet safety standards.',
      categories: [
        {
          name: 'For Residential Property',
          plans: [
            { label: '1–3 detectors', price: 79.0 },
            { label: '4–6 detectors', price: 89.0 },
            { label: '7–9 detectors', price: 99.0 },
            { label: 'Custom Plan (10 detectors)', price: 119.0, quantity: 10 }
          ]
        },
        {
          name: 'For Commercial Property',
          plans: [
            { label: '1–3 detectors', price: 109.0 },
            { label: '4–6 detectors', price: 159.0 },
            { label: '7–9 detectors', price: 199.0 },
            { label: 'Custom Plan (10 detectors)', price: 229.0, quantity: 10 }
          ]
        }
      ]
    },
    {
      slug: 'fire-alarm-installation',
      title: 'Fire Alarm Installation',
      short: 'Reliable fire alarm installation by professionals.',
      categories: [
        {
          name: 'For General Service',
          plans: [
            { label: 'Mains Smoke Alarms Installation', price: 129.99 }
          ]
        }
      ]
    },
    {
      slug: 'fire-extinguisher-check',
      title: 'Fire Extinguisher Check',
      short: 'Ensure your fire extinguishers are ready when needed.',
      categories: [
        {
          name: 'For General Service',
          plans: [
            { label: '1–5 Extinguishers', price: 59.99 },
            { label: '6–10 Extinguishers', price: 99.99 },
            { label: '11–20 Extinguishers', price: 149.99 }
          ]
        }
      ]
    },
    {
      slug: 'asbestos-surveys',
      title: 'Asbestos Surveys',
      short: 'Identify asbestos risks with a professional survey and report.',
      categories: [
        {
          name: 'For Residential Property',
          plans: [{ label: 'Survey & Report (Quote Required)', price: null }]
        },
        {
          name: 'For Commercial Property',
          plans: [{ label: 'Survey & Report (Quote Required)', price: null }]
        }
      ]
    },
    {
      slug: 'boiler-servicing-and-repair',
      title: 'Boiler Servicing & Repair',
      short: 'Boiler servicing and repair visits with transparent diagnostics.',
      categories: [
        {
          name: 'For General Service',
          plans: [{ label: 'Service Visit (Quote Required)', price: null }]
        }
      ]
    },
    {
      slug: 'energy-performance-certificate',
      title: 'Energy Performance Certificate',
      short: 'EPC assessments with practical recommendations for improvement.',
      categories: [
        {
          name: 'For Residential Property',
          plans: [{ label: 'Assessment & Certificate (Quote Required)', price: null }]
        },
        {
          name: 'For Commercial Property',
          plans: [{ label: 'Assessment & Certificate (Quote Required)', price: null }]
        }
      ]
    },
    {
      slug: 'gas-safety-certificates',
      title: 'Gas Safety Certificates',
      short: 'Gas safety inspections and certification for properties in London.',
      categories: [
        {
          name: 'For Residential Property',
          plans: [{ label: 'Inspection & Certificate (Quote Required)', price: null }]
        },
        {
          name: 'For Commercial Property',
          plans: [{ label: 'Inspection & Certificate (Quote Required)', price: null }]
        }
      ]
    },
    {
      slug: 'inventory-services',
      title: 'Inventory Services',
      short: 'Record your property’s condition and contents professionally.',
      categories: [
        {
          name: 'For General Service',
          plans: [
            { label: 'Check‑in Report', price: 129.99 },
            { label: 'Check‑out Report', price: 159.99 },
            { label: 'Inventory Report', price: 219.99 }
          ]
        }
      ]
    }
  ]
};

const serviceImageMap = {
  'electrical-installation-condition-report-eicr': 'ElectricalInstallationConditionReport(EICR).webp',
  'portable-appliance-testing-pat': 'Portable Appliance Testing (PAT).jpg',
  'ev-charger-installation': 'EVChargerInstallation.png',
  'boiler-servicing-and-repair': 'Boiler%20Servicing%20%26%20Repair.webp',
  'gas-safety-certificates': 'GasSafetyCertificates.jpg',
  'emergency-lighting-certificates': 'EmergencyLightingCertificates.jpg',
  'emergency-lighting-installation': 'Emergency%20Lighting%20Installation.webp',
  'fire-alarm-certificates': 'Fire%20Alarm%20Certificates.jpg',
  'fire-alarm-installation': 'Fire%20Alarm%20Installation.jpg',
  'fire-risk-assessment': 'Fire Risk Assessment.jpeg',
  'fire-extinguisher-check': 'Fire%20Extinguisher%20Check.jpg',
  'energy-performance-certificate': 'Energy%20Performance%20Certificate.webp',
  'inventory-services': 'Inventory Services.jpg',
  'asbestos-surveys': 'Asbestos Surveys.jpg'
};

const serviceCategories = [
  {
    label: 'Electrical Services',
    items: [
      { slug: 'electrical-installation-condition-report-eicr' },
      { slug: 'portable-appliance-testing-pat' },
      { slug: 'fuse-box-installation' },
      { label: 'Electrical Diagnostic & Repair Services', href: 'contact.html' },
      { slug: 'ev-charger-installation' }
    ],
    align: 'center'
  },
  {
    label: 'Fire Services',
    items: [
      { slug: 'fire-risk-assessment' },
      { slug: 'fire-alarm-certificates' },
      { slug: 'fire-alarm-installation' },
      { slug: 'emergency-lighting-installation' },
      { slug: 'emergency-lighting-certificates' },
      { slug: 'fire-extinguisher-check' }
    ],
    align: 'center'
  },
  {
    label: 'Property Management Services',
    items: [
      { slug: 'energy-performance-certificate' },
      { slug: 'gas-safety-certificates' },
      { slug: 'asbestos-surveys' },
      { slug: 'inventory-services' }
    ],
    align: 'center'
  }
];

const BOOKING_API_ENDPOINT = '/api/booking';

const boroughs = [
  'Barking and Dagenham', 'Barnet', 'Bexley', 'Brent', 'Bromley', 'Camden', 'Croydon', 'Ealing', 'Enfield',
  'Greenwich', 'Hackney', 'Hammersmith and Fulham', 'Haringey', 'Harrow', 'Havering', 'Hillingdon', 'Hounslow',
  'Islington', 'Kensington and Chelsea', 'Kingston upon Thames', 'Lambeth', 'Lewisham', 'Merton', 'Newham',
  'Redbridge', 'Richmond upon Thames', 'Southwark', 'Sutton', 'Tower Hamlets', 'Waltham Forest', 'Wandsworth', 'Westminster', 'City of London'
];

const coverageUIState = {
  selectedBorough: ''
};

const postcodeAreaToBorough = {
  EC: 'City of London',
  WC: 'Westminster',
  N: 'Islington',
  NW: 'Camden',
  W: 'Westminster',
  E: 'Tower Hamlets',
  SE: 'Southwark',
  SW: 'Wandsworth',
  BR: 'Bromley',
  CR: 'Croydon',
  DA: 'Bexley',
  EN: 'Enfield',
  HA: 'Harrow',
  IG: 'Redbridge',
  KT: 'Kingston upon Thames',
  RM: 'Havering',
  SM: 'Sutton',
  TW: 'Hounslow',
  UB: 'Hillingdon'
};

function createRequestId() {
  if (window.crypto && typeof window.crypto.randomUUID === 'function') {
    return window.crypto.randomUUID();
  }
  return `req-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function validateBookingPayload(payload) {
  const requiredFields = ['service', 'category', 'plan', 'date', 'time', 'name', 'email', 'phone', 'postcode'];
  const hasMissing = requiredFields.some((field) => !String(payload[field] || '').trim());
  if (hasMissing) return 'Please complete all required fields.';

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(payload.email || '');
  if (!emailOk) return 'Please enter a valid email address.';

  const phoneOk = /^[0-9+()\-\s]{8,40}$/.test(payload.phone || '');
  if (!phoneOk) return 'Please enter a valid phone number.';

  const postcodeOk = /^[A-Za-z0-9 ]{4,10}$/.test(payload.postcode || '');
  if (!postcodeOk) return 'Please enter a valid postcode.';

  return '';
}

function normalizePostcodeInput(value = '') {
  return value.toUpperCase().replace(/\s+/g, '').trim();
}

function getPostcodeArea(value = '') {
  const normalized = normalizePostcodeInput(value);
  // Handles common UK postcode patterns, e.g. SW1A1AA, E151EZ, CR02YR.
  if (!/^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/.test(normalized)) return '';
  const areaMatch = normalized.match(/^[A-Z]{1,2}/);
  return areaMatch ? areaMatch[0] : '';
}

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) => {
    const row = new Array(n + 1);
    row[0] = i;
    return row;
  });
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

function fuzzyFindBorough(value) {
  const q = (value || '').trim().toLowerCase();
  if (!q || q.length < 3) return null;
  const threshold = Math.max(2, Math.floor(q.length * 0.3));
  let best = null, bestDist = Infinity;
  for (const b of boroughs) {
    const dist = levenshtein(q, b.toLowerCase());
    if (dist < bestDist) { bestDist = dist; best = b; }
  }
  return bestDist <= threshold ? best : null;
}

function findCoverageBoroughByInput(value = '') {
  const raw = (value || '').trim();
  if (!raw) return { borough: '', source: 'empty' };

  const exactBorough = boroughs.find((b) => b.toLowerCase() === raw.toLowerCase());
  if (exactBorough) {
    return { borough: exactBorough, source: 'borough' };
  }

  const area = getPostcodeArea(raw);
  if (area && postcodeAreaToBorough[area]) {
    return { borough: postcodeAreaToBorough[area], source: 'postcode' };
  }

  const fuzzy = fuzzyFindBorough(raw);
  if (fuzzy) {
    return { borough: fuzzy, source: 'fuzzy' };
  }

  return { borough: raw, source: 'raw' };
}

document.addEventListener('DOMContentLoaded', () => {
  // Enable smooth scrolling after page loads
  document.body.classList.add('scroll-enabled');
  
  // Initialize page — synchronous, no yield before first paint
  init();
});

function init() {
  runSafely(setupMobileNav, 'mobile navigation');
  runSafely(setupDropdowns, 'desktop navigation');
  runSafely(setupCoverageFilter, 'coverage filter');
  runSafely(setupLondonMap, 'coverage map');
  runSafely(setupWhatsAppFab, 'WhatsApp button');
  runSafely(setupBrandHomeLink, 'brand navigation');

  // Render immediately with embedded fallback data — no network wait before first paint
  applyServiceData(fallbackServiceData);
  runSafely(populateNavServices, 'services dropdown');
  runSafely(renderServiceSubnav, 'services sub-navigation');
  runSafely(renderServiceCards, 'service cards');
  runSafely(renderServiceDetailPage, 'service detail page');
  runSafely(setupBookingForms, 'booking forms');

  // Silently refresh from remote JSON in the background without blocking render
  loadServices();
}

function runSafely(task, label) {
  try {
    return task();
  } catch (error) {
    console.error(`Failed to initialise ${label}.`, error);
    return null;
  }
}

function applyServiceData(data) {
  state.services = (data?.services || []).map((service) => ({
    ...service,
    categories: (service.categories || []).map((category) => ({
      ...category,
      plans: [...(category.plans || [])]
    }))
  }));
  state.currency = data?.currency || 'GBP';
}

function getServiceImage(slug, { absolute = false, card = false } = {}) {
  const cardOverrideMap = {
    'portable-appliance-testing-pat': 'Portable Appliance Testing (PAT)-card.jpg'
  };
  const file = (card ? cardOverrideMap[slug] : null) || serviceImageMap[slug] || 'electrician.jpg';
  if (absolute) {
    return `${location.origin}/image/${file}`;
  }
  return `${state.basePath}/image/${file}`;
}

async function loadServices() {
  const candidatePaths = [
    `${state.basePath}/data/services.json`,
    './data/services.json',
    '../data/services.json',
    'data/services.json'
  ];

  for (const path of candidatePaths) {
    try {
      const response = await fetch(path);
      if (!response.ok) continue;
      const data = await response.json();
      applyServiceData(data);
      if (state.services.length) return true;
    } catch (error) {
      // Try the next candidate path.
    }
  }

  // Fallback already applied before this function was called — nothing to do
  return state.services.length > 0;
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: state.currency || 'GBP',
    minimumFractionDigits: 2
  }).format(amount || 0);
}

function hasNumericPrice(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function formatServicePrice(value) {
  return hasNumericPrice(value) ? formatCurrency(value) : 'Price on request';
}

function populateNavServices() {
  const menu = document.querySelector('[data-services-dropdown]');
  if (!menu || !state.services.length) return;
  menu.innerHTML = '';

  const overviewLink = document.createElement('a');
  overviewLink.href = `${state.basePath}/services.html`;
  overviewLink.textContent = 'All Services';
  overviewLink.className = 'services-overview-link';
  menu.appendChild(overviewLink);
  
  // Group services by category
  serviceCategories.forEach((category) => {
    const categoryGroup = document.createElement('div');
    categoryGroup.className = 'services-category-group';
    
    const categoryTitle = document.createElement('div');
    categoryTitle.className = 'services-category-title';
    categoryTitle.textContent = category.label;
    categoryGroup.appendChild(categoryTitle);
    
    category.items.forEach((entry) => {
      if (entry.slug) {
        const svc = state.services.find((s) => s.slug === entry.slug);
        if (svc) {
          const link = document.createElement('a');
          link.href = `${state.basePath}/service/${svc.slug}.html`;
          link.textContent = svc.title;
          link.className = 'services-category-link';
          categoryGroup.appendChild(link);
        }
      } else if (entry.href && entry.label) {
        const link = document.createElement('a');
        link.href = `${state.basePath}/${entry.href.replace(/^\//, '')}`;
        link.textContent = entry.label;
        link.className = 'services-category-link';
        categoryGroup.appendChild(link);
      }
    });
    
    menu.appendChild(categoryGroup);
  });
}

function getStartingPrice(service) {
  const prices = service.categories
    .flatMap((cat) => cat.plans.map((p) => p.price))
    .filter((price) => hasNumericPrice(price));
  if (!prices.length) return 'Price on request';
  const minPrice = Math.min(...prices);
  return isFinite(minPrice) ? formatCurrency(minPrice) : 'Price on request';
}

function getRequestedServiceSlug() {
  const params = new URLSearchParams(window.location.search);
  return params.get('service') || '';
}

function renderServiceCards() {
  const grids = document.querySelectorAll('[data-services-grid]');
  if (!grids.length || !state.services.length) return;
  grids.forEach((grid) => {
    if (grid.getAttribute('data-rendered') === 'true') return;
    const INITIAL_VISIBLE = parseInt(grid.dataset.limit, 10) || Infinity;

    const createCard = (service) => {
      const el = document.createElement('article');
      el.className = 'card service-card';
      const objectPos = service.slug === 'ev-charger-installation' ? 'center top' : 'center';
      el.innerHTML = `
        <img src="${getServiceImage(service.slug, { card: true })}" alt="${service.title}" loading="lazy" width="960" height="600" decoding="async" style="object-position:${objectPos};" />
        <h3>${service.title}</h3>
        <p>${service.short}</p>
        <div class="price-tag">
          <span>From</span>
          <span>${getStartingPrice(service)}</span>
        </div>
        <div class="nav-actions">
          <a class="btn btn-primary" href="${state.basePath}/service/${service.slug}.html">View Details</a>
          <a class="btn btn-secondary" href="${state.basePath}/contact.html?service=${encodeURIComponent(service.slug)}#contact-form">Book Now</a>
        </div>
      `;
      return el;
    };

    const fragment = document.createDocumentFragment();
    state.services.forEach((service) => fragment.appendChild(createCard(service)));
    grid.appendChild(fragment);
    grid.setAttribute('data-rendered', 'true');

    // Hide cards beyond the initial visible count (only when a limit is set)
    const allCards = Array.from(grid.querySelectorAll('.service-card'));
    if (!isFinite(INITIAL_VISIBLE) || allCards.length <= INITIAL_VISIBLE) return;

    allCards.slice(INITIAL_VISIBLE).forEach((card) => {
      card.classList.add('hide');
    });

    // Build the Show More button
    const wrapper = document.createElement('div');
    wrapper.className = 'more-actions';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'show-more-btn';
    const remaining = allCards.length - INITIAL_VISIBLE;
    btn.textContent = 'Show more services';

    btn.addEventListener('click', () => {
      const isCollapsed = allCards.slice(INITIAL_VISIBLE).some((card) => card.classList.contains('hide'));

      if (isCollapsed) {
        allCards.slice(INITIAL_VISIBLE).forEach((card) => {
          card.classList.remove('hide');
        });
        btn.textContent = 'Show less';
      } else {
        allCards.slice(INITIAL_VISIBLE).forEach((card) => {
          card.classList.add('hide');
        });
        btn.textContent = 'Show more services';
        grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    wrapper.appendChild(btn);
    grid.insertAdjacentElement('afterend', wrapper);
  });
}

function renderServiceSubnav() {
  const header = document.querySelector('.header');
  if (!header || !state.services.length) return;
  if (header.querySelector('.service-subnav-shell')) return;

  const SUBNAV_OPEN_DELAY = 40;
  const SUBNAV_CLOSE_DELAY = 180;
  let subnavOpenTimer = null;
  let subnavCloseTimer = null;

  const shell = document.createElement('div');
  shell.className = 'service-subnav-shell';
  const container = document.createElement('div');
  container.className = 'container service-subnav';
  shell.appendChild(container);

  const addBase = (path) => `${state.basePath}/${path.replace(/^\//, '')}`;

  serviceCategories.forEach((category) => {
    const item = document.createElement('div');
    item.className = 'subnav-item';

    // Apply alignment if specified
    if (category.align) {
      item.style.textAlign = category.align;
      item.style.margin = '0 auto'; // Center the dropdown
    }

    const toggle = document.createElement('button');
    toggle.className = 'subnav-toggle';
    toggle.type = 'button';
    toggle.textContent = category.label;
    toggle.setAttribute('aria-expanded', 'false');
    item.appendChild(toggle);

    const menu = document.createElement('div');
    menu.className = 'subnav-menu';

    category.items.forEach((entry) => {
      if (entry.slug) {
        const svc = state.services.find((s) => s.slug === entry.slug);
        if (!svc) return;
        const link = document.createElement('a');
        link.href = addBase(`service/${svc.slug}.html`);
        link.textContent = svc.title;
        menu.appendChild(link);
      } else if (entry.href && entry.label) {
        const link = document.createElement('a');
        link.href = addBase(entry.href);
        link.textContent = entry.label;
        menu.appendChild(link);
      }
    });

    item.appendChild(menu);
    container.appendChild(item);

    const clearSubnavTimers = () => {
      if (subnavOpenTimer) {
        clearTimeout(subnavOpenTimer);
        subnavOpenTimer = null;
      }
      if (subnavCloseTimer) {
        clearTimeout(subnavCloseTimer);
        subnavCloseTimer = null;
      }
    };

    const openItem = () => {
      item.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      document.querySelectorAll('.subnav-item.open').forEach((other) => {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.subnav-toggle')?.setAttribute('aria-expanded', 'false');
        }
      });
    };

    const closeItem = () => {
      item.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    const scheduleOpen = () => {
      clearSubnavTimers();
      subnavOpenTimer = setTimeout(openItem, SUBNAV_OPEN_DELAY);
    };

    const scheduleClose = () => {
      clearSubnavTimers();
      subnavCloseTimer = setTimeout(closeItem, SUBNAV_CLOSE_DELAY);
    };

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      clearSubnavTimers();
      const isOpen = item.classList.contains('open');
      if (isOpen) {
        closeItem();
      } else {
        openItem();
      }
    });

    item.addEventListener('mouseenter', scheduleOpen);
    item.addEventListener('mouseleave', (event) => {
      if (event.relatedTarget && item.contains(event.relatedTarget)) {
        return;
      }
      scheduleClose();
    });
    item.addEventListener('focusin', scheduleOpen);
    item.addEventListener('focusout', (event) => {
      if (event.relatedTarget && item.contains(event.relatedTarget)) {
        return;
      }
      scheduleClose();
    });
  });

  document.addEventListener('click', () => {
    if (subnavOpenTimer) {
      clearTimeout(subnavOpenTimer);
      subnavOpenTimer = null;
    }
    if (subnavCloseTimer) {
      clearTimeout(subnavCloseTimer);
      subnavCloseTimer = null;
    }
    document.querySelectorAll('.subnav-item.open').forEach((openItem) => {
      openItem.classList.remove('open');
      openItem.querySelector('.subnav-toggle')?.setAttribute('aria-expanded', 'false');
    });
  });

  header.appendChild(shell);
}

function renderServiceDetailPage() {
  const detail = document.querySelector('[data-service-detail]');
  if (!detail || !state.services.length) return;
  const slug = detail.dataset.serviceSlug;
  const service = state.services.find((s) => s.slug === slug);
  if (!service) return;
  const heroImg = detail.querySelector('.hero-media img');
  if (heroImg) {
    heroImg.src = getServiceImage(slug);
    heroImg.alt = service.title;
    if (slug === 'ev-charger-installation') {
      heroImg.style.objectPosition = 'center top';
    }
  }

  const ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage) {
    ogImage.setAttribute('content', getServiceImage(slug, { absolute: true }));
  }
  const pricing = detail.querySelector('[data-pricing]');
  if (pricing) {
    pricing.innerHTML = '';
    service.categories.forEach((category) => {
      const card = document.createElement('div');
      card.className = 'card';
      const plans = category.plans
        .map((plan) => {
          const qtyLabel = plan.quantity ? ` · Qty ${plan.quantity}` : '';
          return `<div><strong>${plan.label}</strong><div class="price-tag">${formatServicePrice(plan.price)}${qtyLabel}</div></div>`;
        })
        .join('');
      card.innerHTML = `<h4>${category.name}</h4>${plans}`;
      pricing.appendChild(card);
    });
  }
}

function setupBookingForms() {
  const forms = document.querySelectorAll('[data-booking-form]');
  if (!forms.length || !state.services.length) return;
  forms.forEach((form) => {
    const serviceSelect = form.querySelector('select[name="service"]');
    const hiddenServiceInput = form.querySelector('input[name="service"]');
    const categorySelect = form.querySelector('select[name="category"]');
    const planSelect = form.querySelector('select[name="plan"]');
    const quantityWrapper = form.querySelector('[data-quantity-field]');
    const quantityInput = quantityWrapper ? quantityWrapper.querySelector('input[name="quantity"]') : null;
    const summaryService = form.querySelector('[data-summary-service]');
    const summaryPlan = form.querySelector('[data-summary-plan]');
    const summaryPlanPrice = form.querySelector('[data-summary-plan-price]');
    const summaryQuantity = form.querySelector('[data-summary-quantity]');
    const summaryTotal = form.querySelector('[data-summary-total]');
    const summaryContainer = form.querySelector('.booking-summary, .summary-panel');
    const confirmation = form.querySelector('[data-confirmation]');
    const submitButton = form.querySelector('button[type="submit"]');
    const defaultSubmitLabel = submitButton ? submitButton.textContent : 'Send Booking Request';
    const nameInput = form.querySelector('input[name="name"]');
    const emailInput = form.querySelector('input[name="email"]');
    const phoneInput = form.querySelector('input[name="phone"]');
    const postcodeInput = form.querySelector('input[name="postcode"]');
    const notesInput = form.querySelector('textarea[name="notes"]');

    function ensureHiddenField(name, value = '') {
      let input = form.querySelector(`input[name="${name}"]`);
      if (!input) {
        input = document.createElement('input');
        input.type = 'hidden';
        input.name = name;
        form.appendChild(input);
      }
      input.value = value;
      return input;
    }

    const honeypotInput = ensureHiddenField('company', '');
    const startedAtInput = ensureHiddenField('formStartedAt', Date.now().toString());

    if (nameInput) nameInput.maxLength = 120;
    if (emailInput) emailInput.maxLength = 160;
    if (phoneInput) {
      phoneInput.maxLength = 40;
      phoneInput.pattern = '[0-9+()\\-\\s]{8,40}';
      phoneInput.title = 'Use numbers and optional + ( ) - characters.';
    }
    if (postcodeInput) {
      postcodeInput.maxLength = 10;
      postcodeInput.pattern = '[A-Za-z0-9 ]{4,10}';
      postcodeInput.title = 'Use a valid UK postcode format.';
    }
    if (notesInput) notesInput.maxLength = 1500;

    const requestedServiceSlug = getRequestedServiceSlug();
    const requestedServiceExists = state.services.some((service) => service.slug === requestedServiceSlug);
    const defaultServiceSlug = form.dataset.defaultService || (requestedServiceExists ? requestedServiceSlug : '');

    function ensureSummaryDisclaimer() {
      if (!summaryContainer || summaryContainer.querySelector('.booking-summary-note')) return;

      const note = document.createElement('p');
      note.className = 'booking-summary-note';
      note.textContent = 'Estimated price only. The final price may change, and we will send a final quote after reviewing your details.';
      summaryContainer.appendChild(note);
    }

    function getSelectedServiceSlug() {
      if (serviceSelect && serviceSelect.value) return serviceSelect.value;
      if (hiddenServiceInput && hiddenServiceInput.value) return hiddenServiceInput.value;
      return defaultServiceSlug;
    }

    function populateServiceOptions() {
      if (!serviceSelect) {
        if (hiddenServiceInput && defaultServiceSlug) {
          hiddenServiceInput.value = defaultServiceSlug;
        }
        return;
      }
      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.disabled = true;
      placeholder.selected = !defaultServiceSlug;
      placeholder.textContent = 'Select a service';
      serviceSelect.innerHTML = '';
      serviceSelect.appendChild(placeholder);
      state.services.forEach((service) => {
        const opt = document.createElement('option');
        opt.value = service.slug;
        opt.textContent = service.title;
        if (defaultServiceSlug && service.slug === defaultServiceSlug) opt.selected = true;
        serviceSelect.appendChild(opt);
      });
    }

    function populateCategories(service) {
      if (!service || !categorySelect) return;
      categorySelect.innerHTML = '';
      service.categories.forEach((cat, idx) => {
        const opt = document.createElement('option');
        opt.value = idx.toString();
        opt.textContent = cat.name;
        categorySelect.appendChild(opt);
      });
    }

    function populatePlans(service, categoryIndex) {
      if (!service || !planSelect) return;
      planSelect.innerHTML = '';
      const category = service.categories[categoryIndex];
      if (!category) return;
      category.plans.forEach((plan, idx) => {
        const opt = document.createElement('option');
        opt.value = idx.toString();
        opt.textContent = `${plan.label} – ${formatServicePrice(plan.price)}`;
        planSelect.appendChild(opt);
      });
    }

    function getCurrentSelection() {
      const serviceSlug = getSelectedServiceSlug();
      const service = state.services.find((s) => s.slug === serviceSlug);
      const categoryIndex = Number(categorySelect.value || 0);
      const planIndex = Number(planSelect.value || 0);
      const category = service ? service.categories[categoryIndex] : null;
      const plan = category ? category.plans[planIndex] : null;
      return { service, category, plan };
    }

    function updateQuantityVisibility(plan) {
      if (!quantityWrapper || !quantityInput) return;
      if (plan && plan.quantity) {
        quantityWrapper.classList.remove('hide');
        quantityInput.value = plan.quantity;
        quantityInput.min = plan.quantity;
      } else {
        quantityWrapper.classList.add('hide');
        quantityInput.value = 1;
        quantityInput.min = 1;
      }
    }

    function updateSummary() {
      const { service, plan } = getCurrentSelection();
      const qty = quantityWrapper && !quantityWrapper.classList.contains('hide') ? Number(quantityInput.value || 1) : 1;
      const hasPrice = plan && hasNumericPrice(plan.price);
      const total = hasPrice ? plan.price * qty : null;
      if (summaryService) summaryService.textContent = service ? service.title : '—';
      if (summaryPlan) summaryPlan.textContent = plan ? plan.label : '—';
      if (summaryPlanPrice) summaryPlanPrice.textContent = plan ? formatServicePrice(plan.price) : 'Price on request';
      if (summaryQuantity) summaryQuantity.textContent = qty.toString();
      if (summaryTotal) summaryTotal.textContent = hasPrice ? formatCurrency(total) : 'Price on request';
    }

    function initialiseDefaults() {
      ensureSummaryDisclaimer();
      populateServiceOptions();
      if (serviceSelect && defaultServiceSlug) {
        serviceSelect.value = defaultServiceSlug;
      }
      const selectedSlug = getSelectedServiceSlug();
      const currentService = state.services.find((s) => s.slug === selectedSlug) || (serviceSelect ? state.services[0] : null);

      // Prevent unsupported service detail pages from silently defaulting to another service.
      if (!serviceSelect && hiddenServiceInput && !currentService) {
        hiddenServiceInput.value = '';
        categorySelect.innerHTML = '<option value="">Pricing unavailable</option>';
        planSelect.innerHTML = '<option value="">Pricing unavailable</option>';
        categorySelect.disabled = true;
        planSelect.disabled = true;
        const submitButton = form.querySelector('button[type="submit"]');
        if (submitButton) {
          submitButton.disabled = true;
          submitButton.textContent = 'Service temporarily unavailable';
        }
        const helpText = form.querySelector('.form-help');
        if (helpText) {
          helpText.textContent = 'This service is not currently available for instant booking. Please contact us for a custom quote.';
        }
        return;
      }

      if (currentService) {
        if (serviceSelect) {
          serviceSelect.value = currentService.slug;
        }
        if (hiddenServiceInput) {
          hiddenServiceInput.value = currentService.slug;
        }
        populateCategories(currentService);
        categorySelect.value = '0';
        populatePlans(currentService, 0);
        planSelect.value = '0';
        updateQuantityVisibility(currentService.categories[0].plans[0]);
        updateSummary();
      }
    }

    if (serviceSelect) {
      serviceSelect.addEventListener('change', () => {
        const currentService = state.services.find((s) => s.slug === serviceSelect.value);
        if (!currentService) return;
        if (hiddenServiceInput) {
          hiddenServiceInput.value = currentService.slug;
        }
        populateCategories(currentService);
        categorySelect.value = '0';
        populatePlans(currentService, 0);
        planSelect.value = '0';
        updateQuantityVisibility(currentService.categories[0].plans[0]);
        updateSummary();
      });
    }

    categorySelect.addEventListener('change', () => {
      const { service } = getCurrentSelection();
      if (!service) return;
      const catIdx = Number(categorySelect.value || 0);
      populatePlans(service, catIdx);
      planSelect.value = '0';
      const plan = service.categories[catIdx].plans[0];
      updateQuantityVisibility(plan);
      updateSummary();
    });

    planSelect.addEventListener('change', () => {
      const { plan } = getCurrentSelection();
      updateQuantityVisibility(plan);
      updateSummary();
    });

    if (quantityInput) {
      quantityInput.addEventListener('input', () => {
        if (Number(quantityInput.value) < Number(quantityInput.min || 1)) {
          quantityInput.value = quantityInput.min || 1;
        }
        updateSummary();
      });
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const { service, category, plan } = getCurrentSelection();
      const qty = quantityWrapper && !quantityWrapper.classList.contains('hide') ? Number(quantityInput.value || 1) : 1;
      const requestId = createRequestId();
      const payload = {
        service: (service?.title || '').trim(),
        serviceSlug: service?.slug || getSelectedServiceSlug(),
        category: (category?.name || '').trim(),
        plan: (plan?.label || '').trim(),
        quantity: qty,
        date: form.querySelector('input[name="date"]').value,
        time: form.querySelector('input[name="time"]').value,
        name: (nameInput?.value || '').trim(),
        email: (emailInput?.value || '').trim(),
        phone: (phoneInput?.value || '').trim(),
        postcode: (postcodeInput?.value || '').trim().toUpperCase(),
        notes: (notesInput?.value || '').trim(),
        company: honeypotInput.value || '',
        formStartedAt: startedAtInput.value,
        sourcePage: window.location.pathname,
        requestId
      };

      const validationError = validateBookingPayload(payload);
      if (validationError) {
        if (confirmation) {
          confirmation.textContent = validationError;
          confirmation.hidden = false;
        }
        return;
      }

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
      }

      try {
        const response = await fetch(BOOKING_API_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            'X-Request-ID': requestId
          },
          body: JSON.stringify(payload)
        });

        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Could not send booking request.');
        }

        if (confirmation) {
          confirmation.textContent = "Thank you! Your booking request has been received. We'll contact you shortly to confirm.";
          confirmation.hidden = false;
        }
        form.reset();
        updateSummary();
      } catch (err) {
        console.error('Could not send booking request', { requestId, error: err });
        if (confirmation) {
          confirmation.textContent = `Sorry, something went wrong while sending your request. Please try again or call us directly. Ref: ${requestId}`;
          confirmation.hidden = false;
        }
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = defaultSubmitLabel;
        }
      }
    });

    initialiseDefaults();
  });
}

function setupCoverageFilter() {
  const searchInput = document.querySelector('[data-coverage-search]');
  const clearButton = document.querySelector('[data-coverage-clear]');
  const chipButtons = document.querySelectorAll('[data-borough-chip]');
  const suggestions = document.querySelector('[data-coverage-suggestions]');
  if (!searchInput) return;

  function renderSuggestions(query) {
    if (!suggestions) return;
    const q = query.trim().toLowerCase();
    if (!q) { suggestions.hidden = true; suggestions.innerHTML = ''; return; }
    const startsWith = boroughs.filter(b => b.toLowerCase().startsWith(q));
    const contains = boroughs.filter(b => !b.toLowerCase().startsWith(q) && b.toLowerCase().includes(q));
    let matches = [...startsWith, ...contains];
    const postcodeMatch = findCoverageBoroughByInput(query);
    const hasPostcodeSuggestion = postcodeMatch.source === 'postcode' && !!postcodeMatch.borough;

    // Fuzzy fallback: show a "did you mean?" suggestion when no direct matches exist
    let fuzzyBorough = null;
    if (!matches.length && !hasPostcodeSuggestion && q.length >= 3) {
      fuzzyBorough = fuzzyFindBorough(q);
      if (fuzzyBorough) matches = [fuzzyBorough];
    }

    if (!matches.length && !hasPostcodeSuggestion) { suggestions.hidden = true; suggestions.innerHTML = ''; return; }
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const boroughButtons = matches.slice(0, 8).map(b => {
      if (b === fuzzyBorough) {
        return `<button type="button" class="coverage-suggestion-item" data-suggestion="${b}">${b} <small>(did you mean this?)</small></button>`;
      }
      const highlighted = b.replace(new RegExp(`(${escaped})`, 'gi'), '<mark>$1</mark>');
      return `<button type="button" class="coverage-suggestion-item" data-suggestion="${b}">${highlighted}</button>`;
    }).join('');

    const postcodeButton = hasPostcodeSuggestion
      ? `<button type="button" class="coverage-suggestion-item" data-suggestion="${postcodeMatch.borough}">${postcodeMatch.borough} <small>(from postcode)</small></button>`
      : '';

    suggestions.innerHTML = `${postcodeButton}${boroughButtons}`;
    suggestions.hidden = false;
    suggestions.querySelectorAll('[data-suggestion]').forEach(btn => {
      btn.addEventListener('click', () => selectBorough(btn.dataset.suggestion));
    });
  }

  searchInput.addEventListener('input', () => {
    renderSuggestions(searchInput.value);
    const resultEl = document.querySelector('[data-coverage-result]');
    if (resultEl) resultEl.hidden = true;
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const value = searchInput.value.trim();
      const resolved = findCoverageBoroughByInput(value);
      selectBorough(resolved.borough);
    }
    if (e.key === 'Escape' && suggestions) suggestions.hidden = true;
  });

  if (clearButton) {
    clearButton.addEventListener('click', () => {
      coverageUIState.selectedBorough = '';
      searchInput.value = '';
      searchInput.focus();
      if (suggestions) { suggestions.hidden = true; suggestions.innerHTML = ''; }
      const resultEl = document.querySelector('[data-coverage-result]');
      if (resultEl) resultEl.hidden = true;
      updateCoverageMapHighlight('', true);
      setChipState('');
    });
  }

  chipButtons.forEach(chip => {
    chip.addEventListener('click', () => selectBorough(chip.dataset.boroughChip || ''));
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.coverage-search-field')) {
      if (suggestions) suggestions.hidden = true;
    }
  });
}

function setupDropdowns() {
  const dropdowns = document.querySelectorAll('[data-dropdown]');
  const DROPDOWN_OPEN_DELAY = 50;
  const DROPDOWN_CLOSE_DELAY = 180;
  const timers = new WeakMap();
  const isCompactNav = () => window.matchMedia('(max-width: 900px)').matches;

  const clearTimers = (drop) => {
    const active = timers.get(drop);
    if (!active) return;
    if (active.open) clearTimeout(active.open);
    if (active.close) clearTimeout(active.close);
    timers.delete(drop);
  };

  const setTimer = (drop, type, id) => {
    const active = timers.get(drop) || {};
    active[type] = id;
    timers.set(drop, active);
  };

  const closeAllDropdowns = () => {
    dropdowns.forEach((drop) => {
      clearTimers(drop);
      drop.classList.remove('open');
      const dropToggle = drop.querySelector('[data-dropdown-toggle]');
      dropToggle?.setAttribute('aria-expanded', 'false');
    });
  };

  dropdowns.forEach((drop) => {
    const toggle = drop.querySelector('[data-dropdown-toggle]');

    toggle?.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      window.location.href = `${state.basePath}/services.html`;
    });

    const openDropdown = () => {
      closeAllDropdowns();
      drop.classList.add('open');
      toggle?.setAttribute('aria-expanded', 'true');
    };

    const closeDropdown = () => {
      drop.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    };

    const scheduleOpen = () => {
      clearTimers(drop);
      setTimer(
        drop,
        'open',
        setTimeout(() => {
          openDropdown();
          clearTimers(drop);
        }, DROPDOWN_OPEN_DELAY)
      );
    };

    const scheduleClose = () => {
      clearTimers(drop);
      setTimer(
        drop,
        'close',
        setTimeout(() => {
          closeDropdown();
          clearTimers(drop);
        }, DROPDOWN_CLOSE_DELAY)
      );
    };

    // Desktop behavior: open on hover with a tiny delay and close after grace period.
    drop.addEventListener('mouseenter', scheduleOpen);
    drop.addEventListener('mouseleave', (event) => {
      if (event.relatedTarget && drop.contains(event.relatedTarget)) {
        return;
      }
      scheduleClose();
    });

    drop.addEventListener('focusin', scheduleOpen);
    drop.addEventListener('focusout', (event) => {
      if (event.relatedTarget && drop.contains(event.relatedTarget)) {
        return;
      }
      scheduleClose();
    });
  });

  document.addEventListener('click', (e) => {
    if (![...dropdowns].some((drop) => drop.contains(e.target))) {
      closeAllDropdowns();
    }
  });
}

function setupMobileNav() {
  const toggle = document.querySelector('[data-mobile-toggle]');
  const nav = document.querySelector('[data-nav-links]');
  if (!toggle || !nav) return;

  const closeNav = () => {
    nav.classList.remove('open');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    nav.querySelectorAll('[data-dropdown].open').forEach((dropdown) => {
      dropdown.classList.remove('open');
      dropdown
        .querySelector('[data-dropdown-toggle]')
        ?.setAttribute('aria-expanded', 'false');
    });
  };

  toggle.setAttribute('aria-expanded', 'false');

  toggle.addEventListener('click', () => {
    const shouldOpen = !nav.classList.contains('open');
    if (!shouldOpen) {
      closeNav();
      return;
    }

    nav.classList.add('open');
    toggle.classList.add('active');
    toggle.setAttribute('aria-expanded', 'true');
  });
  
  // Close mobile nav when clicking a link
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      closeNav();
    });
  });

  document.addEventListener('click', (event) => {
    if (nav.contains(event.target) || toggle.contains(event.target)) return;
    closeNav();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeNav();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
      closeNav();
    }
  });
}

function setupLondonMap() {
  updateLondonMapViewBox();
  const boroughNodes = document.querySelectorAll('.london-map .borough');
  boroughNodes.forEach((borough, index) => {
    const polygon = borough.querySelector('polygon, path');
    const name = (borough.dataset.borough || '').trim();
    borough.setAttribute('role', 'button');
    borough.setAttribute('tabindex', '0');
    borough.setAttribute('aria-label', `Check coverage in ${name}`);
    borough.setAttribute('aria-pressed', 'false');
    if (polygon) {
      polygon.style.setProperty('--delay', `${index * 0.08}s`);
    }
    borough.addEventListener('mouseenter', () => {
      if (!coverageUIState.selectedBorough) {
        updateCoverageMapHighlight(name);
      }
    });
    borough.addEventListener('mouseleave', () => {
      updateCoverageMapHighlight(coverageUIState.selectedBorough);
    });
    borough.addEventListener('click', () => {
      selectBorough(name);
    });
    borough.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectBorough(name);
      }
    });
  });

  window.addEventListener('resize', updateLondonMapViewBox);
}

function updateLondonMapViewBox() {
  const map = document.querySelector('#london-map');
  if (!map) return;

  const content = map.querySelector('.map-content');
  if (!content || typeof content.getBBox !== 'function') return;

  const contentBox = content.getBBox();
  const minX = contentBox.x;
  const minY = contentBox.y;
  const maxX = contentBox.x + contentBox.width;
  const maxY = contentBox.y + contentBox.height;

  if (!Number.isFinite(minX) || !Number.isFinite(minY) || !Number.isFinite(maxX) || !Number.isFinite(maxY)) {
    return;
  }

  const padding = 30;
  const viewX = minX - padding;
  const viewY = minY - padding;
  const viewWidth = (maxX - minX) + padding * 2;
  const viewHeight = (maxY - minY) + padding * 2;

  map.setAttribute('viewBox', `${viewX} ${viewY} ${viewWidth} ${viewHeight}`);
  map.setAttribute('preserveAspectRatio', 'xMidYMid meet');

  keepMapLabelsInsideBounds(map, {
    left: viewX + 40,
    top: viewY + 40,
    right: viewX + viewWidth - 40,
    bottom: viewY + viewHeight - 40
  });
}

function keepMapLabelsInsideBounds(map, limits) {
  const labels = map.querySelectorAll('.map-content .borough-label');
  labels.forEach((label) => {
    label.setAttribute('transform', '');
  });

  labels.forEach((label) => {
    if (typeof label.getBBox !== 'function') return;
    const box = label.getBBox();

    let dx = 0;
    let dy = 0;

    if (box.x < limits.left) {
      dx = limits.left - box.x;
    } else if (box.x + box.width > limits.right) {
      dx = limits.right - (box.x + box.width);
    }

    if (box.y < limits.top) {
      dy = limits.top - box.y;
    } else if (box.y + box.height > limits.bottom) {
      dy = limits.bottom - (box.y + box.height);
    }

    if (dx !== 0 || dy !== 0) {
      label.setAttribute('transform', `translate(${dx} ${dy})`);
    }
  });
}

function setupWhatsAppFab() {
  try {
    const number = '+447305169494';
    const normalized = number.replace(/[^\d]/g, '').replace(/^0/, '44');
    const preset = encodeURIComponent(`Hi Electrical Solution London, I'd like to chat about: ${document.title} — ${location.href}`);
    const link = `https://wa.me/${normalized}?text=${preset}`;

    if (document.querySelector('.whatsapp-fab')) return; // avoid duplicates

    const a = document.createElement('a');
    a.className = 'whatsapp-fab';
    a.href = link;
    a.target = '_blank';
    a.rel = 'noopener nofollow';
    a.setAttribute('aria-label', 'Chat on WhatsApp');
    
    // WhatsApp logo - simple and clear
    a.innerHTML = `
      <svg width="42" height="42" viewBox="0 0 24 24" fill="white" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      <span class="notification-badge">1</span>
    `;

    document.body.appendChild(a);

    // Trigger attention animation after idle period
    let attentionTimer;
    const triggerAttention = () => {
      clearTimeout(attentionTimer);
      attentionTimer = setTimeout(() => {
        if (!a.matches(':hover') && a.classList.contains('show')) {
          a.classList.add('attention');
          setTimeout(() => a.classList.remove('attention'), 1200);
          
          // Repeat attention every 30 seconds if still idle
          triggerAttention();
        }
      }, 30000); // 30 seconds
    };
    
    // Start attention timer and reset on hover
    triggerAttention();
    a.addEventListener('mouseenter', () => clearTimeout(attentionTimer));
    a.addEventListener('mouseleave', triggerAttention);

    // Always show the FAB
    a.classList.add('show');
  } catch (e) {
    console.warn('WhatsApp FAB failed to initialise', e);
  }
}

  // Make the header brand/logo clickable to go home or scroll to top
  function setupBrandHomeLink() {
    try {
      const brand = document.querySelector('.brand');
      if (!brand) return;

      const goHomeOrTop = () => {
        const onHome = /\/index\.html$/.test(window.location.pathname) || window.location.pathname === '/' || window.location.pathname.endsWith('/ElectricalSolution/');
        if (onHome) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const homeUrl = `${state.basePath}/index.html`;
          window.location.href = homeUrl;
        }
      };

      // Click handler
      brand.addEventListener('click', (e) => {
        e.preventDefault();
        goHomeOrTop();
      });

      // Accessibility: keyboard interaction
      brand.setAttribute('role', 'link');
      brand.setAttribute('tabindex', '0');
      brand.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          goHomeOrTop();
        }
      });
    } catch (e) {
      console.warn('Brand link setup failed', e);
    }
  }

function setChipState(activeValue = '') {
  document.querySelectorAll('[data-borough-chip]').forEach((chip) => {
    chip.classList.toggle('is-active', chip.dataset.boroughChip === activeValue);
  });
}

function updateCoverageMapHighlight(name = '', persist = false) {
  const normalized = (name || '').toLowerCase();
  document.querySelectorAll('.london-map .borough').forEach((borough) => {
    const boroughName = (borough.dataset.borough || '').toLowerCase();
    const isActive = normalized && boroughName === normalized;
    borough.classList.toggle('is-active', !!isActive);
    borough.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });
  if (persist && name) {
    coverageUIState.selectedBorough = name;
  }
}

function selectBorough(name) {
  const searchInput = document.querySelector('[data-coverage-search]');
  const suggestions = document.querySelector('[data-coverage-suggestions]');
  coverageUIState.selectedBorough = name;
  if (searchInput) searchInput.value = name;
  if (suggestions) { suggestions.hidden = true; suggestions.innerHTML = ''; }
  showCoverageResult(name);
  updateCoverageMapHighlight(name, true);
  setChipState(name);
}

function showCoverageResult(name) {
  const resultEl = document.querySelector('[data-coverage-result]');
  if (!resultEl) return;
  const trimmed = (name || '').trim();
  const isCovered = boroughs.some(b => b.toLowerCase() === trimmed.toLowerCase());
  const exactName = isCovered ? boroughs.find(b => b.toLowerCase() === trimmed.toLowerCase()) : trimmed;
  if (isCovered) {
    resultEl.className = 'coverage-result is-covered';
    resultEl.innerHTML = `<div class="coverage-result-icon">&#10003;</div><div class="coverage-result-body"><strong>${exactName}</strong> is within our coverage area.<p>Same-day and next-day visits available — book online or call us.</p></div><a class="btn btn-primary" href="contact.html">Book Now</a>`;
  } else if (trimmed) {
    resultEl.className = 'coverage-result is-outside-area';
    resultEl.innerHTML = `<div class="coverage-result-icon">&#9432;</div><div class="coverage-result-body"><strong>${trimmed}</strong> isn't in our standard Greater London coverage area — but we may still be able to help.<p>Get in touch to discuss your location and requirements, and we'll see what we can arrange.</p></div><a class="btn btn-primary" href="contact.html">Get in Touch</a>`;
  }
  resultEl.hidden = !trimmed;
}


