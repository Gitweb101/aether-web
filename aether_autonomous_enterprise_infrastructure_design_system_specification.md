# DESIGN.md — AETHER // Autonomous Enterprise Infrastructure — Flagship Brand & Interactive Conversion System

| Document Metadata | Details |
| :--- | :--- |
| **Product Title** | AETHER // Autonomous Enterprise Infrastructure — Flagship Brand & Interactive Conversion System |
| **Source of Truth** | `PRD.md` (v1.0) |
| **Document Role** | Single Source of Truth for Visual Design, UX Patterns, and Design Tokens |
| **Deployment Model** | Zero-Backend Static Frontend Web Application (SPA) |

---

## 1. Visual Direction & Design Principles

### 1.1 Aesthetic Direction: "Quiet Luxury Tech"
AETHER is designed for Series B+ AI, FinTech, and cloud-infrastructure decision-makers who evaluate credibility through precision, restraint, and engineering discipline. The visual system avoids loud neon gradients, playful mascot illustrations, bouncy springs, and cluttered SaaS templates. Instead, it pairs deep obsidian and carbon surfaces with hairline translucent borders, surgical telemetry accents, editorial display typography, and high-contrast monospace instrumentation.

### 1.2 Core Design Principles
1. **Signal Over Ornamentation:** Every border, glow, badge, and readout serves hierarchy, spatial separation, or system feedback. Decorative flourishes that do not clarify structure or state are excluded.
2. **Tactile Restraint:** Interactive controls respond with crisp, weighted transitions (`cubic-bezier(0.16, 1, 0.3, 1)`) and clear state changes—never frantic movement or perpetual visual noise.
3. **Institutional Legibility:** High contrast between foreground text and background surfaces is enforced across all states, ensuring rapid scanning by executives and technical evaluators.
4. **System-Wide Token Consistency:** Surface elevations, border hairlines, spacing increments, type scales, and motion curves are governed by shared design tokens rather than ad-hoc per-component values.
5. **Keyboard & Reduced-Motion First-Class Citizenship:** Keyboard shortcuts (`⌘K` / `Ctrl+K`, arrow keys, `Enter`, `Esc`) and `@media (prefers-reduced-motion: reduce)` are foundational UX behaviors, not afterthoughts.

---

## 2. Colors & Typography

### 2.1 Color System
Colors are organized into surface layers, text hierarchy, border hairlines, and functional status accents.

| Token Role | Hex / Value | Usage Rule |
| :--- | :--- | :--- |
| **Canvas Obsidian** | `#060608` | Primary page background and base viewport surface. |
| **Carbon Surface** | `#0E0E12` | Elevated cards, consoles, drawers, and interactive modules. |
| **Elevated Carbon** | `#14141A` | Active tabs, nested readouts, input fields, and hover surfaces. |
| **Noise Texture Overlay** | `rgba(255, 255, 255, 0.02)` (2% SVG fractal noise) | Subtle surface grain across background layers to prevent flat dark-mode banding. |
| **Hairline Border** | `rgba(255, 255, 255, 0.08)` | Default structural divider and card border. |
| **Strong Border** | `rgba(255, 255, 255, 0.16)` | Focused controls, active selection borders, and modal framing. |
| **Primary Text (Alabaster)** | `#F4F4F6` | Headings, primary copy, active navigation labels, and primary values. |
| **Secondary Text (Muted Slate)** | `#8A8F98` | Supporting descriptions, secondary metadata, and inactive labels. |
| **Tertiary / Caption Text** | `#626772` | Micro-labels, timestamps, and subtle hints (must still maintain accessible contrast on intended surfaces). |
| **Primary Accent (Electric Sapphire)** | `#3B82F6` | Primary CTA emphasis, active selection indicators, routing arcs, and focus highlights. |
| **Live Accent (Emerald Pulse)** | `#10B981` | Operational health indicators, live telemetry status, and completed/copied confirmations. |
| **Warning / Validation State** | `#F59E0B` / `#EF4444` | Form validation alerts and submission retry states. |

### 2.2 Typography System
* **Display & UI Sans (`Plus Jakarta Sans`):** Used for hero headlines, section titles, navigation labels, button labels, and body copy. Display headings use tight letter-spacing (`-0.03em` to `-0.02em`) and line-heights between `1.05` and `1.2`. Body copy uses `15px–16px` with `1.6` line-height for comfortable reading.
* **Telemetry & Code Mono (`JetBrains Mono`):** Used for hub codes (`LOS-01`, `LON-02`, `NYC-01`, `TYO-04`), latency figures, compliance tags, command palette shortcuts, ROI readouts, and SDK code blocks (`TypeScript`, `Python`, `cURL`). Tabular numerals (`font-variant-numeric: tabular-nums`) are required on all changing numbers, timers, sliders, and telemetry metrics to prevent layout jitter.

---

## 3. Spacing & Layout System

### 3.1 Spatial Scale
Spacing follows a consistent `4px` base unit (`8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`, `96px`, `128px`).
* **Section Vertical Rhythm:** Generous vertical separation (`96px–128px` on desktop; `64px–80px` on mobile) between major sections so each module reads as a distinct chapter.
* **Card & Module Internal Padding:** `24px–32px` for primary cards, calculators, and stage consoles; `12px–16px` for compact rows, badges, and controls.
* **Grid Gutters:** `16px–24px` between bento cards, metrics, and form fields.

### 3.2 Layout Container & Grid Rules
* **Max Content Width:** Centered container capped at `1200px–1280px` with horizontal edge padding (`20px` on mobile, `24px–32px` on tablet/desktop).
* **Bento Grid Structure:** Responsive multi-column grid (`3 columns` on wide desktop, `2 columns` on tablet/medium desktop, `1 column` stacked on mobile) where cards span balanced tracks without orphan voids on desktop viewports.
* **Alignment Discipline:** Section headers align cleanly with their respective containers; numeric values and status badges align consistently along baseline or right-aligned columns within telemetry rows.

---

## 4. Reusable Components

All components must be built as reusable primitives with consistent states, focus rings, and token usage:

1. **Glass Panel / Surface Card:** Carbon (`#0E0E12`) surface with `1px solid rgba(255, 255, 255, 0.08)` border, defined corner radius (`16px–20px`), and optional pointer-tracked radial spotlight border highlight.
2. **Primary & Secondary Action Buttons:**
   * **Primary CTA:** High-contrast Alabaster or Electric Sapphire treatment with clear hover/active states, optional cursor-pull affordance, and periodic border shimmer sweep (disabled when reduced motion is active).
   * **Secondary / Ghost Button:** Translucent surface with `1px` hairline border and crisp hover state.
   * **Icon / Utility Button:** Compact square or pill button (`36px–40px` touch target minimum) for triggers like `⌘K` or sound toggle.
3. **Segmented Tab Control:** Used for region selectors (`NYC`, `LON`, `LOS`, `TYO`), pipeline stages (`Ingest`, `Process`, `Deploy`), and SDK languages (`TypeScript`, `Python`, `cURL`). Active tab receives clear visual separation and `aria-selected="true"`.
4. **Range Slider Control:** Custom-styled slider with a visible track, active fill indicator, crisp thumb handle, `tabular-nums` value readout, and associated `<label>` + `aria-valuemin` / `aria-valuemax` / `aria-valuenow`.
5. **Status & Compliance Pill Badge:** Monospace label with optional status dot (`Emerald Pulse` for active/operational, `Electric Sapphire` for informational/tier tags).
6. **Code & Copy Block:** Monospace code container with syntax/line legibility, horizontal scroll containment on narrow screens, and a copy action button that transitions cleanly to a `✓ Copied` confirmation state for `2000ms`.
7. **Modal / Slide-Over Drawer Shell:** Backdrop scrim (`rgba(6, 6, 8, 0.72)` with blur), surface container, close button, `Esc` dismissal, and focus containment while open.

---

## 5. Navigation & Forms

### 5.1 Navigation System
* **Floating Glassmorphic Pill Navigation (`NavbarPill`):**
  * Floats near the top of the viewport with frosted glass blur (`backdrop-filter: blur(16px)`) and hairline border.
  * Contains brand identity mark, primary section anchor links, a smooth sliding active/hover indicator pill, optional UI audio toggle, `⌘K` palette trigger, and primary Access CTA.
  * On mobile viewports, condenses cleanly so navigation links and utility controls never wrap awkwardly or overflow horizontally.
* **Command Palette (`CommandPalette`):**
  * Opens via `⌘K` (`Mac`) or `Ctrl+K` (`Windows/Linux`) or clicking the palette trigger.
  * Features an immediate search input at the top, a filtered list of actionable commands (section jumps, copy sandbox key, copy enterprise email, toggle UI sound, open Access Drawer), keyboard navigation (`↑` / `↓` to move selection, `Enter` to run, `Esc` to close), and a footer legend showing key hints.
* **Contextual Desktop Cursor Pill (`ContextualCursor`):**
  * Shown only on fine-pointer desktop devices (`@media (hover: hover) and (pointer: fine)`).
  * Displays concise context labels (`EXPLORE`, `COPY`, `DRAG`) over designated interactive regions without obstructing text or blocking clicks (`pointer-events: none`).

### 5.2 Forms & Conversion UX (`RoiCalculator` & `AccessDrawer`)
* **ROI Calculator Controls:** Sliders update outputs immediately without form submission. Calculated metrics (`Projected Latency Reduction`, `Reclaimed Engineering Hours`, `Estimated Annual Compute Optimization`, and `Recommended Tier`) remain clearly labeled and pass context into the Access Drawer when the user clicks the conversion CTA.
* **Access Request Form:**
  * Fields: **Full Name**, **Work Email**, **Company Name**, and **Primary Infrastructure Need**, plus a visible summary chip showing attached ROI parameters (when modeled).
  * Every input has an explicit `<label>`, clear placeholder guidance, and accessible error messaging linked via `aria-describedby`.
  * Required fields and business email format are validated on blur and on submit.

---

## 6. Loading, Empty & Error States

### 6.1 Loading States
* **Initial Render:** Page background renders immediately in `#060608` to prevent white flash. Hero typography and the 3D telemetry console animate cleanly into view on mount with fallback system fonts active until webfonts finish loading.
* **Form Submission (`Submitting`):** When submitting an access request, disable the submit button, show a subtle spinner or progress label (`"Provisioning Request..."`), and prevent duplicate form posts.

### 6.2 Empty States
* **Command Palette Zero-Match Query:** When a search filter matches no commands, display a calm empty state message (`"No matching commands found for '<query>'"`) alongside a direct button to clear the search query.
* **Access Drawer Without Prior ROI Calculation:** If opened directly from the navbar or hero CTA without adjusting the ROI calculator, omit the ROI summary chip gracefully rather than showing blank or `NaN` values.

### 6.3 Error States
* **Inline Field Validation Errors:** Display clear, concise messages directly beneath invalid inputs (e.g., `"Enter a valid work email address"`). Do not rely on color alone; pair with text and clear field border states.
* **Webhook / Network Submission Failure:** If sending the payload fails or times out, surface a non-destructive error banner inside the drawer with a `"Retry Submission"` button and a one-click option to copy the enterprise contact email while preserving all entered form values.

---

## 7. Interactions & Animations

* **Primary Easing Curve:** Use `cubic-bezier(0.16, 1, 0.3, 1)` for UI transitions, drawers, tabs, and reveals.
* **Hero Entrance:** Masked line-by-line headline reveal and 3D telemetry console entry occur once on load; avoid re-triggering entrance animations repeatedly on minor scroll ticks.
* **Mouse-Reactive 3D Telemetry Card:** Subtle tilt (`rotateX` / `rotateY` clamped to small angles) following pointer position inside the stage; resets smoothly to neutral on pointer leave.
* **Dual-Velocity Marquee:** Two horizontal tracks moving in opposite directions with left/right edge fade masks. Hovering over a track smoothly slows or pauses its motion so logos and hub readouts (`LOS-01`, `LON-02`, `NYC-01`, `TYO-04`) can be inspected.
* **Spotlight Bento Borders:** Pointer coordinates inside each bento card update CSS custom properties (`--mouse-x`, `--mouse-y`) to illuminate a subtle radial spotlight along the card border.
* **Execution Pipeline (`Ingest -> Process -> Deploy`):** Supports both scroll-driven progression and direct tab selection; updates stage indicators and trace logs predictably without layout jumps.
* **SDK Copy Feedback:** Clicking copy copies the active snippet (`TypeScript`, `Python`, or `cURL`) and changes the button state to `✓ Copied` for `2000ms` before returning to default.
* **Optional Web Audio Feedback:** Disabled by default. When enabled by the user, plays low-volume, non-intrusive synthesized hover/click tones via the Web Audio API.

---

## 8. Responsive Behavior

| Breakpoint | Layout & Interaction Rules |
| :--- | :--- |
| **Mobile (`320px–767px`)** | Single-column stacking for bento cards, ROI inputs, and stage details. Navigation pill stays compact with no horizontal overflow. Access Drawer expands into a clean mobile sheet/drawer. Custom cursor pill is hidden. |
| **Tablet (`768px–1023px`)** | 2-column grid adaptation where appropriate; comfortable touch targets (`>= 44px` for primary interactive elements) and balanced horizontal margins (`24px`). |
| **Desktop (`>= 1024px`)** | Full multi-column bento grid, sticky/scroll-choreographed pipeline console, 3D hero tilt, dual marquees, and contextual desktop cursor pill (`pointer: fine`). |

---

## 9. Accessibility Requirements

* **Semantic Landmarks & Headings:** Use `<header>`, `<main>`, `<section>`, `<nav>`, and `<footer>` landmarks with a single logical `<h1>` in the hero and sequential heading levels (`<h2>`, `<h3>`) down the page.
* **Keyboard Navigation:** All interactive elements (links, buttons, tabs, sliders, command palette items, drawer controls) must be reachable via `Tab` / `Shift+Tab` and operable via keyboard.
* **Focus Visibility & Focus Trap:** Provide a high-contrast visible focus ring (`:focus-visible`) on all interactive elements. When the Command Palette or Access Drawer is open, trap focus inside the modal/drawer, move initial focus appropriately, and restore focus to the triggering element on close.
* **Reduced Motion (`prefers-reduced-motion: reduce`):** Disable continuous marquee translation, 3D mouse-tilt physics, border shimmer sweeps, and automatic scroll-scrubbed motion while keeping all sections, tabs, sliders, and interactive states immediately accessible.
* **ARIA & Live Regions:** Use proper `aria-expanded`, `aria-selected`, `aria-controls`, `role="dialog"`, `aria-modal="true"`, and `aria-live="polite"` for dynamic status updates (such as copy confirmation, ROI tier updates, and form submission status).

---

## 10. Page-Level Layout Guidance

The single-page flagship flow should be structured in the following vertical sequence so narrative authority builds logically toward conversion:

1. **Top Floating Navigation (`NavbarPill`):** Persistent floating pill header providing instant section access, sound toggle, `⌘K` trigger, and primary CTA.
2. **Hero & 3D Telemetry Stage (`HeroTelemetryStage`):** Establishes positioning, headline clarity, primary conversion action, and live-feeling telemetry visual proof above the fold.
3. **Dual-Velocity Trust & Hub Marquee (`DualMarquee`):** Reinforces credibility immediately below the hero with partner logos and global hub telemetry (`LOS-01`, `LON-02`, `NYC-01`, `TYO-04`).
4. **Execution Pipeline (`PipelineShowcase`):** Explains how workloads move through **Ingest -> Process -> Deploy** with clear stage selection and trace log feedback.
5. **Six-Card Spotlight Bento Grid (`SpotlightBentoGrid`):** Presents modular technical proof across Global Edge Network, Sub-Millisecond Inference (`NYC`, `LON`, `LOS`, `TYO`), Zero-Trust Encryption (scramble-decode on hover), One-Line SDK Integration (`TypeScript`, `Python`, `cURL` with `✓ Copied`), Autonomous Scaling (`1.0x–10.0x` surge slider), and Compliance & Trust (`SOC2 TYPE II`, `ISO 27001`, `HIPAA / GDPR`).
6. **ROI & Latency Calculator (`RoiCalculator`):** Converts technical evaluation into quantified business metrics and recommended tier, leading directly into the Access Drawer.
7. **Footer (`<footer>`):** Displays system uptime status (`All Systems Operational — 99.999% Uptime`), navigation links, legal/contact info, and keyboard shortcut reminder (`⌘K`).