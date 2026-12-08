# Design System Rules

The design specification is authoritative for visual and interaction details. Preserve the AETHER "Quiet Luxury Tech" direction: precise, restrained, high-contrast, and legible; avoid decorative clutter, loud neon, and bouncy motion.

## Tokens

- Canvas: Obsidian `#060608`; card: Carbon `#0E0E12`; elevated surface: `#14141A`.
- Text: Alabaster `#F4F4F6`; secondary Muted Slate `#8A8F98`; tertiary `#626772` only where contrast remains sufficient.
- Hairline border: `rgba(255, 255, 255, 0.08)`; strong/focus border: `rgba(255, 255, 255, 0.16)`.
- Primary accent: Electric Sapphire `#3B82F6`; live/success accent: Emerald Pulse `#10B981`; validation: Amber `#F59E0B` and Red `#EF4444`.
- Use Plus Jakarta Sans for display/UI and JetBrains Mono for telemetry, code, labels, and changing numeric values. Use tabular numerals for changing metrics.
- Use the shared 4px-based spacing scale and shared CSS tokens; do not invent one-off values where a token applies.

## Layout and components

- Center content in a max-width container of approximately 1200–1280px with responsive side padding.
- Use a 3-column bento grid on wide desktop, 2 columns on tablet, and 1 column on mobile.
- Use consistent glass panels, segmented tabs, status badges, code/copy blocks, range sliders, and modal/drawer shells.
- Provide at least 44px touch targets for primary interactive controls and avoid horizontal overflow at 320px.
- Keep one logical `h1`, semantic landmarks, explicit form labels, and clear non-color-only status/error communication.

## Motion and accessibility

- Use `cubic-bezier(0.16, 1, 0.3, 1)` for restrained transitions. Avoid spring overshoot.
- Animate primarily `transform` and `opacity`; do not sacrifice readable content for motion.
- Honor `prefers-reduced-motion`: disable continuous marquees, tilt, shimmer, and automatic scroll-scrubbing while retaining all content and controls.
- Provide visible `:focus-visible` states, keyboard-operable tabs and controls, correct dialog semantics, focus containment/restoration, and polite live updates for dynamic status.
- Hide the contextual cursor on touch/coarse-pointer devices and ensure it never intercepts input.
