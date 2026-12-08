# Code Style Rules

- Follow the repository's existing conventions and formatting. The PRD assumes React 18+ with Vite and JSX; use the established language and file patterns once present.
- Prefer small, composable components and descriptive names aligned with the product modules (for example `RoiCalculator` and `AccessDrawer`).
- Keep content/data separate from presentation when it is reusable or static. Avoid duplicating labels, configuration, and calculations across components.
- Use semantic HTML and native controls before custom interaction primitives. Keep every interactive state operable by keyboard.
- Use CSS custom properties from the shared token system instead of scattering repeated colors, spacing, or motion values.
- Keep effects and event listeners scoped and cleaned up. Avoid unnecessary renders, layout reads in animation loops, and state updates on every animation frame when CSS can handle the effect.
- Handle failures explicitly. Do not swallow exceptions, show success after a failed request, or silently substitute invalid data.
- Do not add comments that merely repeat the code; explain only non-obvious intent.
- Add focused tests for new behavior or bug fixes when the repository has a test setup. Run the smallest relevant validation command.
