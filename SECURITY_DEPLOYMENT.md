# Security Deployment Notes

## 1) Set required Netlify environment variable

In Netlify dashboard for this site:

- Go to Site configuration -> Environment variables.
- Add `WEB3FORMS_ACCESS_KEY` with your active key value.
- Redeploy after saving.

## 2) Rotate leaked key

Because the old key was previously in client-side JavaScript, rotate it before launch:

- Generate a new key in Web3Forms.
- Use only the new key in Netlify environment variables.
- Disable/revoke the old key.

## 3) Confirm serverless form route

This project now posts booking forms to `/api/booking`, which is routed by `netlify.toml` to:

- `/.netlify/functions/submit-booking`

## 4) Validate after deploy

- Submit a valid booking from `contact.html`.
- Submit an intentionally invalid booking (bad email) and confirm it is rejected.
- Confirm repeated fast submissions trigger protection.
- Verify response headers from `netlify.toml` are active.

Automated validation command:

- `powershell -ExecutionPolicy Bypass -File scripts/verify-security.ps1 -BaseUrl https://www.electricalsolution.co.uk`
- For a non-intrusive check (no valid booking submission), add `-SkipValidSubmission`.

## 5) Publish security contact metadata

- Ensure `/.well-known/security.txt` is publicly reachable after deployment.
- Keep the contact email and expiry date in that file current.

## 6) Operational maintenance

- Rotate `WEB3FORMS_ACCESS_KEY` every 90 days.
- Review Netlify function logs weekly.
- Keep CSP in `netlify.toml` aligned with actual third-party usage.

## 7) Daily automated verification (GitHub Actions)

- Workflow file: `.github/workflows/security-verification.yml`
- In your GitHub repository settings, add secret `PROD_BASE_URL` (example: `https://www.electricalsolution.co.uk`).
- The scheduled workflow runs daily and manually (`workflow_dispatch`) using `-SkipValidSubmission` to avoid creating real booking emails.
