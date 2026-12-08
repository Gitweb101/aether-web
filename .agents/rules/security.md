# Security Rules

## Client-only security boundary

- The shipped application is public frontend code. Never embed private keys, webhook secrets, passwords, privileged tokens, or other credentials in source, static assets, or `VITE_*` variables.
- Treat all client-side input and validation as untrusted. Validate for usability, and rely on the configured webhook provider for server-side validation, abuse controls, and secure handling.
- Send lead submissions only to an explicitly configured HTTPS endpoint. Do not transmit form data to analytics or unrelated third parties.
- Do not claim a lead was submitted if the request failed. Surface a useful error, preserve values, and allow retry or the documented contact fallback.
- Avoid collecting unnecessary personal information; do not add tracking cookies or persistent storage contrary to the PRD.
- Render user-controlled strings as text; do not inject them as HTML. Avoid logging submitted personal data or credentials.

## Payment boundary

- No payment flow is included in the current PRD; do not add one without explicit product approval.
- If an approved payment feature is added, Flutterwave is the required provider. Never integrate Paystack.
- Use Flutterwave's supported hosted/secure checkout flow and never expose private payment credentials in browser code. Do not represent a client-only redirect as authoritative payment verification.

## Infrastructure changes

- API routes, databases, migrations, authentication, and server-side secret handling are outside the current zero-backend architecture. Obtain explicit approval before adding them and document the resulting architecture and deployment implications.
