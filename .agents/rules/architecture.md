# Architecture Rules

## Current architecture

- AETHER is a static, client-rendered React 18+ / Vite single-page application.
- Keep rendering, interactions, and deterministic simulations in the browser. Do not introduce server runtime, database, authentication, or persistent user accounts without an explicitly approved architecture change.
- Use the PRD's modular structure: `src/components/` for UI, `src/data/` for static/demo content, `src/utils/` for focused utilities, and `src/styles/tokens.css` for design tokens.
- Keep components focused on the user-facing module and its interaction states. Share data and tokens rather than duplicating content or hard-coded styles.
- Simulated telemetry must be clearly treated as demo/client-side data; do not imply a live cloud connection.

## Integrations and data flow

- The access drawer submits the documented lead payload to the configured HTTPS webhook (`VITE_LEAD_WEBHOOK_URL`); it does not persist data in an application database.
- With no webhook configured, use the PRD's explicit demo-mode behavior and make the UI's simulated nature clear.
- Preserve entered form values on webhook failure and expose an explicit retry/fallback action.
- There are no API routes or database migrations in the current product. Treat requests for either as scope changes; first explain the static architecture conflict and obtain approval before adding infrastructure.
- Payment is outside current scope. If explicitly approved later, use Flutterwave only, never Paystack, and design the integration without exposing private credentials in the client.

## Boundaries

- Keep static brand, partner, telemetry, pipeline, and SDK content in data/configuration where practical.
- Keep browser-only APIs (clipboard, Web Audio, pointer, reduced-motion) behind feature-aware UI behavior; gracefully handle unsupported or denied browser capabilities.
- Avoid adding dependencies or abstraction layers unless a concrete requirement needs them.
