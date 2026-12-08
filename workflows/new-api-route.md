# Workflow: New API Route

> AETHER is a zero-backend static SPA. A server API route is an architecture change, not routine MVP work.

1. **Check the requirement:** Determine whether the request can be met by the configured HTTPS lead webhook or existing client-side behavior.
2. **Obtain approval:** If a server route is still required, explain the runtime, hosting, security, and maintenance implications and obtain explicit approval before scaffolding.
3. **Clarify the contract:** Confirm route purpose, method/path, request and response schemas, authentication, data retention, rate/abuse controls, and deployment target.
4. **Inspect the repository:** Identify the selected server framework and conventions. Do not assume a framework or add one without agreement.
5. **Implement safely:** Validate input on the server, keep secrets server-side, minimize data, return non-sensitive errors, and avoid logging personal data.
6. **Test and document:** Add focused success, validation, and failure tests; run relevant checks; document runtime/deployment changes and configuration.
7. **Report:** State the route contract, changed files, checks run, and any remaining operational requirements.

Do not expose private webhook or payment credentials in frontend code. Payment is outside current scope; if explicitly approved, integrate Flutterwave only and never Paystack.
