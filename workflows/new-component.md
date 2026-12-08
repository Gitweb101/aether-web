# Workflow: New AETHER Component

1. **Confirm scope:** Find the component's user story, functional requirements, and design guidance in the PRD and design specification. Ask for clarification if behavior is materially ambiguous.
2. **Inspect prior art:** Review nearby components, shared tokens, data modules, and available tests before creating files or helpers.
3. **Define the boundary:** Keep the component focused and browser-only. Identify props/state, interactions, responsive behavior, and relevant loading/error states.
4. **Implement:** Use semantic React markup, shared design tokens, accessible labels/roles, visible focus, and established spacing/typography. Keep motion restrained and honor reduced-motion preferences.
5. **Validate:** Test keyboard and touch interactions where relevant. Run focused tests and the smallest applicable lint/build/type check.
6. **Report:** Summarize changed files, behavior, validation, and any unimplemented requirements or assumptions.

Do not introduce a server, database, or payment behavior as part of a component unless separately approved. Any approved payment flow must use Flutterwave, never Paystack.
