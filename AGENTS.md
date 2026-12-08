# AETHER Agent Context

## Product

AETHER is a single-page flagship marketing and conversion experience for enterprise AI, FinTech, and cloud-infrastructure buyers. Its purpose is to demonstrate technical credibility through restrained motion, client-side infrastructure simulations, SDK examples, and an interactive ROI calculator, then capture qualified access requests.

The product requirements and visual specifications are the source of truth:
- [Product requirements](./aether_autonomous_enterprise_infrastructure_product_requirements_document.md)
- [Design system specification](./aether_autonomous_enterprise_infrastructure_design_system_specification.md)

Follow those documents when implementing behavior, content, responsive layouts, and visual details. If they conflict, follow the PRD for product scope and the design specification for visual/interaction details.

## Architecture

- Build a static, client-rendered SPA with React 18+ and Vite.
- Keep runtime behavior in the browser. Do not add a server, database, authentication, or persistent account system without explicit approval to change the zero-backend architecture.
- Organize UI into reusable components, static/demo data, small utilities, and shared CSS tokens. Follow the structure and naming in the PRD when creating the app.
- Telemetry and infrastructure visuals are deterministic client-side simulations, not claims of live production connectivity.
- Send access requests only to a configured HTTPS webhook. Support a clear demo mode when none is configured; never imply a webhook submission succeeded when it failed.
- Payment is not part of the current PRD. If payment is explicitly added, use Flutterwave only; do not add Paystack. Confirm any scope/architecture change before implementing payment.

## Product essentials

- Include the floating navigation, keyboard command palette, optional synthesized sound (off by default), hero telemetry, two trust/telemetry marquees, three-stage pipeline, six-card technical proof grid, ROI calculator, access drawer, and footer described in the PRD.
- Support desktop, tablet, and mobile layouts; keyboard access; visible focus; modal focus management; and `prefers-reduced-motion`.
- Preserve the specified AETHER visual language: deep obsidian/carbon surfaces, Alabaster text, Electric Sapphire and Emerald Pulse accents, Plus Jakarta Sans, JetBrains Mono, and restrained motion.
- Keep the ROI model deterministic and pass the calculated summary into the access form when available.

## Implementation rules

- Read the relevant PRD/design requirements before making product decisions; do not invent unsupported features, live services, credentials, or guarantees.
- Prefer existing project conventions and dependencies. Keep changes focused and validate with the smallest relevant build, lint, or test command available.
- Never put secrets in frontend code or Vite-exposed environment variables. Public client configuration is not secret.
- Keep form values on network errors and surface a retry path. Validate inputs for usability, but do not treat client-side validation as a security boundary.
- Use the detailed rules in [`.agents/rules/`](./.agents/rules/), the task skills in [`skills/`](./skills/), and the build workflows in [`workflows/`](./workflows/) when relevant.
