# Component Builder

## Purpose

Build or update a focused, accessible AETHER UI component that matches the PRD and design specification.

## Workflow

1. Read the relevant feature requirements in the PRD and interaction/layout guidance in the design specification.
2. Inspect existing components, shared styles/tokens, data, and tests. Follow local conventions and reuse existing primitives.
3. Keep the component within the static client-side architecture. Keep reusable static content in data and visual values in shared tokens.
4. Implement semantic markup, responsive states, visible keyboard focus, and clear loading/empty/error/success states as applicable.
5. Support reduced motion and touch/coarse-pointer behavior wherever the component uses animation or pointer interaction.
6. Add focused tests for introduced behavior when test infrastructure exists; run the smallest relevant validation.

## Constraints

- Do not invent live telemetry, external services, or product behavior absent from the source docs.
- Do not add a backend, database, or secret to implement a visual component.
- Preserve the specified AETHER tokens, typography, and restrained motion.
- For payment-related UI, stop unless payment has been explicitly approved; use Flutterwave only, never Paystack.
