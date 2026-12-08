# API Route Scaffolder

## Purpose

Evaluate requests for API routes against AETHER's zero-backend static SPA architecture and proceed safely only when the architecture change is explicitly approved.

## Default behavior

The current product has no server or API routes. Do not scaffold a route as though it belongs to the existing application. First explain that the requested route changes the deployment/security architecture and obtain explicit approval.

For the current lead-capture requirement, prefer the existing client-side HTTPS webhook integration using `VITE_LEAD_WEBHOOK_URL`. Never put a webhook secret or privileged credential in frontend code or a Vite-exposed variable.

## If a server route is explicitly approved

1. Confirm the hosting/runtime target, route purpose, request/response contract, authentication needs, and secret-management approach.
2. Inspect the repository's chosen server framework and existing conventions before implementation; do not assume one.
3. Define typed input/output and server-side validation. Apply least privilege, safe error responses, and appropriate abuse controls.
4. Keep credentials in the server's secret manager/environment, never in the browser bundle.
5. Add focused tests for valid input, invalid input, and integration failures; document deployment/runtime requirements.

## Payment requests

Payment is not in the current PRD. If explicitly approved, use Flutterwave only and never Paystack. A server-side verification mechanism must be designed for authoritative payment state; do not trust a browser redirect alone.
