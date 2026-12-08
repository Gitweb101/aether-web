# PRD.md — AETHER // Autonomous Enterprise Infrastructure — Flagship Brand & Interactive Conversion System

| Document Metadata | Details |
| :--- | :--- |
| **Product Title** | AETHER // Autonomous Enterprise Infrastructure — Flagship Brand & Interactive Conversion System |
| **Version** | 1.0 (Source of Truth for Engineering) |
| **Deployment Model** | Zero-Backend Static Frontend Web Application (SPA) |
| **Primary Stack (Assumed)** | React + Vite Static Export, CSS Tokens (`tokens.css`), Web Audio API |
| **Status** | Ready for Stakeholder Approval & Engineering Build |

---

## 1. Problem, Value Proposition & Target Users

### 1.1 Problem Statement
Series B+ AI, FinTech, and cloud-infrastructure companies routinely lose enterprise deals and investor momentum because their public marketing websites look like generic templates, suffer from sluggish load times, or fail to visually communicate deep technical rigor. Simultaneously, marketing and growth teams do not want to maintain dedicated backend servers, databases, or authentication infrastructure just to run an interactive flagship website.

### 1.2 Value Proposition
**AETHER** is a zero-backend, frontend-engineered flagship brand and conversion system that delivers institutional authority, sub-millisecond technical credibility, and tactile interactive proof in a static deployment. It combines restrained editorial motion choreography, real-time client-side infrastructure simulations, keyboard-driven navigation, and an interactive ROI calculator wired directly to third-party lead webhooks—eliminating server maintenance while maximizing high-intent enterprise conversions.

### 1.3 Target Users
1. **Primary Buyer Persona — Enterprise CTO / VP of Engineering / Infrastructure Lead:** Evaluates technical credibility, latency guarantees, security attestations (SOC2, ISO 27001, HIPAA/GDPR), and SDK ergonomics before approving a vendor proof-of-concept.
2. **Secondary Buyer Persona — Founder / CEO / Head of Product (Series B+):** Assesses category authority, brand maturity, and business ROI to justify enterprise procurement or investor alignment.
3. **Internal Stakeholder — Client Marketing / Growth Operator (Post-Handoff):** Updates static configuration/copy files and receives structured lead payloads in their CRM/Slack/Form webhook without touching backend infrastructure.

---

## 2. Core User Journeys & User Stories

### 2.1 Primary User Journeys
* **Journey A: Executive Evaluation & Conversion**
  1. Visitor lands on the Hero stage, experiencing masked display typography and the interactive 3D telemetry console.
  2. Visitor scans partner trust logos and live hub telemetry across global regions via the dual-velocity marquee.
  3. Visitor steps through the scroll-choreographed execution pipeline (`Ingest -> Process -> Deploy`) and interacts with the 6-card Spotlight Bento Grid to validate latency, encryption, SDK integration, scaling, and compliance.
  4. Visitor adjusts sliders in the Client-Side ROI Calculator to model latency reduction, reclaimed engineering hours, and compute savings.
  5. Visitor clicks the pre-filled CTA to open the Slide-Over Access Drawer, submits their work email and company details, and receives instant confirmation.
* **Journey B: Technical Power-User Exploration**
  1. Visitor presses `⌘K` (or `Ctrl+K`) to open the Command Palette.
  2. Visitor uses arrow keys (`↑`/`↓`) and `Enter` to jump directly to the SDK card, switches between TypeScript, Python, and cURL, copies the snippet with one click, or copies a sandbox key.
* **Journey C: Mobile Quick-Scan & Lead Capture**
  1. Mobile visitor navigates via the responsive pill header/drawer, inspects stacked bento cards with touch-friendly controls, models ROI, and submits an access request via the full-height mobile drawer.

### 2.2 User Stories
* **US-01:** As an Enterprise CTO, I want to inspect interactive regional latency waveforms and SDK snippets directly on the page so I can evaluate technical rigor without booking a sales call first.
* **US-02:** As a Founder, I want to calculate projected latency savings, reclaimed engineering hours, and tier fit using real-time sliders so I can quantify business value before requesting access.
* **US-03:** As a keyboard-centric developer, I want to press `⌘K` / `Ctrl+K` to navigate sections, copy sandbox credentials, toggle UI sound, or trigger the access drawer without touching my mouse.
* **US-04:** As a security-conscious buyer, I want to inspect compliance attestations (SOC2 Type II, ISO 27001, HIPAA/GDPR) and zero-trust encryption behaviors in an intuitive, high-trust interface.
* **US-05:** As a marketing stakeholder, I want all access requests (including calculated ROI parameters) to route cleanly to a configured webhook without maintaining a database or server.

---

## 3. Features & Functional Requirements

### 3.1 Brand Identity & Visual System
* **FR-01 Color & Surface Tokens:** Implement Deep Obsidian (`#060608`) canvas, Carbon (`#0E0E12`) elevated cards, 2% opacity SVG fractal noise overlay, 1px translucent borders (`rgba(255, 255, 255, 0.08)`), Alabaster (`#F4F4F6`) primary text, Muted Slate (`#8A8F98`) secondary text, Electric Sapphire (`#3B82F6`) primary accent, and Emerald Pulse (`#10B981`) live status accent.
* **FR-02 Typography System:** Load and apply `Plus Jakarta Sans` for display headlines (tight negative tracking) and `JetBrains Mono` for telemetry readouts, status badges, command items, and code blocks.
* **FR-03 Motion Easing Standard:** Apply restrained `cubic-bezier(0.16, 1, 0.3, 1)` deceleration curves across UI transitions; avoid bouncy or spring-overshoot animations.

### 3.2 Navigation & Global Utilities
* **FR-04 Floating Glassmorphic Pill Navigation (`NavbarPill`):** Fixed/sticky detached frosted-glass header with brand mark, section links, sliding active background pill tracking hovered/active sections, sound toggle control, `⌘K` trigger badge, and primary CTA button. Must adapt cleanly to mobile viewports.
* **FR-05 Keyboard-Accessible Command Palette (`CommandPalette`):** Triggered via `⌘K` / `Ctrl+K` or header button. Supports text filtering, `↑` / `↓` keyboard selection, `Enter` execution, and `Esc` / backdrop dismissal. Actions must include: jumping to page sections, copying sandbox API key, copying enterprise contact email, toggling UI sound feedback, and opening the Access Drawer.
* **FR-06 Contextual Desktop Cursor Pill (`ContextualCursor`):** Active only on fine-pointer devices (`pointer: fine`). Smoothly follows cursor coordinates and morphs into a pill label (`EXPLORE`, `COPY`, `DRAG`) when hovering designated interactive targets. Hidden on touch devices.
* **FR-07 Optional Synthesized UI Audio (`soundEngine`):** Muted by default. When toggled on by the user, synthesizes subtle mechanical hover and click feedback purely via the browser Web Audio API with zero external audio files.

### 3.3 Core Content & Interactive Modules
* **FR-08 Hero Stage (`HeroTelemetryStage`):**
  * Line-by-line masked headline reveal on initial load.
  * Magnetic primary CTA button with subtle cursor pull and periodic border shimmer sweep.
  * Mouse-reactive 3D-tilted telemetry console displaying live simulated metrics and a continuously updating SVG inference stream.
* **FR-09 Dual-Velocity Edge-Faded Marquees (`DualMarquee`):**
  * Two horizontal infinite-scrolling tracks moving in opposite directions with CSS gradient edge masks.
  * Track 1 displays monochrome enterprise partner wordmarks/logos; Track 2 displays live hub telemetry across Lagos (`LOS-01`), London (`LON-02`), New York (`NYC-01`), and Tokyo (`TYO-04`).
  * Both tracks decelerate/pause smoothly on pointer hover.
* **FR-10 Scroll-Choreographed Execution Pipeline (`PipelineShowcase`):**
  * Three sequential stages: **Ingest** (zero-hop edge ingress), **Process** (confidential enclave execution), and **Deploy** (signed deployment receipts).
  * Supports both scroll-driven progression and manual stage tab clicking, updating a sticky stage console with stage-specific metrics and live trace logs.
* **FR-11 Six-Card Cursor-Tracking Spotlight Bento Grid (`SpotlightBentoGrid`):**
  * All 6 cards track local pointer coordinates to illuminate a radial spotlight gradient along their 1px borders.
  * **Card 1 — Global Edge Network:** Interactive SVG routing arcs and pulsing nodes connecting Lagos, London, New York, and Tokyo.
  * **Card 2 — Sub-Millisecond Inference:** Region selector tabs (`NYC`, `LON`, `LOS`, `TYO`) that dynamically update a latency bar waveform and millisecond ping readout.
  * **Card 3 — Zero-Trust Encryption:** Hover-triggered cipher scramble-to-decode text animation revealing an enclave root key.
  * **Card 4 — One-Line SDK Integration:** Switchable tabs for `TypeScript`, `Python`, and `cURL` snippets with a one-click copy button morphing into a `✓ Copied` state for 2 seconds.
  * **Card 5 — Autonomous Scaling:** Interactive traffic surge slider (`1.0x` to `10.0x`) that dynamically updates active worker pod counts and load distribution bars in real time.
  * **Card 6 — Compliance & Trust:** Layered glass attestation badges (`SOC2 TYPE II`, `ISO 27001`, `HIPAA / GDPR`) that fan out smoothly on hover.
* **FR-12 Client-Side ROI Calculator (`RoiCalculator`):**
  * Three interactive range sliders: Monthly Request Volume, Engineering Team Size, and Baseline P99 Latency (ms).
  * Real-time deterministic calculation displaying: Projected Latency Reduction, Reclaimed Engineering Hours/Month, Estimated Annual Compute Optimization ($), and Recommended Tier (`Growth`, `Scale`, or `Enterprise`).
  * CTA button ("Lock In Enterprise Estimate") passes the calculated summary directly into the Access Drawer.
* **FR-13 Slide-Over Access Drawer (`AccessDrawer`):**
  * Slide-over modal drawer triggered from header CTAs, Command Palette, or ROI Calculator.
  * Captures Full Name, Work Email, Company Name, Primary Infrastructure Need, and auto-attached ROI summary (if calculated).
  * Performs client-side validation (required fields, valid business email format) and posts JSON payload to a configurable webhook endpoint (or simulates clean submission in demo mode).

---

## 4. Non-Functional Requirements

* **NFR-01 Zero-Backend Architecture:** 100% static client-side bundle (HTML/CSS/JS/SVG). Zero server-side runtime, database, or session storage dependencies.
* **NFR-02 Performance & Frame Rate:** All hover, cursor spotlight, marquee, and 3D tilt animations must use GPU-composited properties (`transform`, `opacity`, CSS custom properties) to maintain 60fps. Target Lighthouse Performance score >= 95.
* **NFR-03 Accessibility & Reduced Motion:**
  * Full keyboard operability for Navigation, Command Palette, Pipeline tabs, Bento tabs/sliders, ROI Calculator, and Access Drawer (including focus trapping inside open modals).
  * Respect `@media (prefers-reduced-motion: reduce)` by disabling continuous marquees, 3D tilt, and automatic parallax/scroll scrubbing while keeping all content readable and interactive.
* **NFR-04 Responsive Design:** Seamless layout adaptation across Desktop (`>= 1024px`), Tablet (`768px–1023px`), and Mobile (`320px–767px`). Custom cursor pill disabled on touch viewports.
* **NFR-05 Security & Privacy:** No third-party tracking cookies required. Form payloads transmitted strictly over HTTPS to the configured webhook URL.

---

## 5. Pages / Screens & Structural Architecture

This product is engineered as a **Single-Page Flagship Experience** with modular overlay drawers, eliminating page-reload friction:

1. **Primary Flagship View (`App.jsx`):**
   * Section 1: Floating Glassmorphic Pill Header (`NavbarPill`)
   * Section 2: Hero Stage & 3D Telemetry Console (`HeroTelemetryStage`)
   * Section 3: Dual-Velocity Partner & Hub Telemetry Marquee (`DualMarquee`)
   * Section 4: Scroll-Choreographed Execution Pipeline (`PipelineShowcase`)
   * Section 5: Six-Card Spotlight Bento Grid (`SpotlightBentoGrid`)
   * Section 6: Client-Side ROI & Latency Calculator (`RoiCalculator`)
   * Section 7: Enterprise Footer with System Status Indicator (`All Systems Operational — 99.999% Uptime`), Quick Links, and `⌘K` hint.
2. **Command Palette Overlay (`CommandPalette`):** Centered modal dialog with backdrop blur.
3. **Slide-Over Access Drawer (`AccessDrawer`):** Right-aligned slide-over panel with form, validation states, and confirmation screen.

```text
aether-flagship/
├── public/
│   └── og-preview.png
├── src/
│   ├── components/
│   │   ├── NavbarPill.jsx
│   │   ├── CommandPalette.jsx
│   │   ├── ContextualCursor.jsx
│   │   ├── HeroTelemetryStage.jsx
│   │   ├── DualMarquee.jsx
│   │   ├── PipelineShowcase.jsx
│   │   ├── SpotlightBentoGrid.jsx
│   │   ├── RoiCalculator.jsx
│   │   └── AccessDrawer.jsx
│   ├── data/
│   │   └── telemetryAndSdk.js
│   ├── utils/
│   │   └── soundEngine.js
│   ├── styles/
│   │   └── tokens.css
│   └── App.jsx
└── package.json
```

---

## 6. Roles & Permissions

Because AETHER has no authentication system or backend database, permissions are binary:
* **Public Visitor (Unauthenticated):** Full read and interactive access to all visual modules, simulations, command palette actions, ROI calculator, and lead submission drawer.
* **Client Repository Owner (Post-Delivery):** Edits static brand tokens (`tokens.css`), telemetry/SDK copy (`telemetryAndSdk.js`), and webhook environment variables prior to static CDN deployment.

---

## 7. Data Requirements

All operational data is static, deterministic, or ephemeral in client memory (`src/data/telemetryAndSdk.js`):

* **Hub Telemetry Dataset:** Regional nodes (`LOS-01`, `LON-02`, `NYC-01`, `TYO-04`) with baseline latency (`ms`), throughput (`req/s`), status string, and waveform array values.
* **Partner Logo Dataset:** List of enterprise partner names and minimal monochrome SVG marks.
* **Pipeline Stage Dataset:** 3 objects (`Ingest`, `Process`, `Deploy`) containing title, summary, latency badge, and simulated trace log lines.
* **SDK Snippets Dataset:** Code strings for `TypeScript`, `Python`, and `cURL`, plus sandbox demo key string for clipboard actions.
* **ROI Formula Constants (Assumed):** Deterministic multipliers converting Monthly Requests, Team Size, and Baseline P99 Latency into estimated savings, reclaimed hours, and tier classification.
* **Lead Submission Payload Schema:**
  ```json
  {
    "fullName": "string",
    "workEmail": "string",
    "company": "string",
    "useCase": "string",
    "roiContext": {
      "monthlyRequests": "number",
      "teamSize": "number",
      "baselineLatencyMs": "number",
      "projectedAnnualSavingsUsd": "number",
      "recommendedTier": "string"
    },
    "submittedAt": "ISO-8601 timestamp"
  }
  ```

---

## 8. Integrations

* **Lead Capture Webhook (Configurable via Environment Variable, e.g., `VITE_LEAD_WEBHOOK_URL`):** Supports standard JSON `POST` requests to Formspree, Tally, HubSpot Forms API, Make/Zapier, or a Slack incoming webhook.
* **Calendar Scheduling Link (Optional):** Post-submission confirmation state includes a direct link/embed trigger for Cal.com or Calendly if configured.
* **Web Audio API (Native Browser):** Used exclusively by `soundEngine.js` for synthesized hover/click micro-sounds without external dependencies.

---

## 9. Loading, Empty & Error States

* **Initial Page Load State:**
  * Inline critical CSS background (`#060608`) prevents white flash on load.
  * Masked hero headline and 3D telemetry card execute a smooth entrance sequence immediately upon mount; fonts swap cleanly with system grotesque/monospace fallbacks so text is never invisible.
* **Command Palette Empty State:**
  * When a user types a search query matching zero commands, display a clean muted-slate message: `"No matching commands found for '<query>'"` with a one-click `"Reset Search"` action.
* **Access Drawer Form States:**
  * **Idle:** Clean inputs with subtle focus borders; pre-populated ROI summary pill if the user interacted with the ROI Calculator.
  * **Validation Error:** Inline field-level error messages in muted coral/amber (e.g., `"Please enter a valid work email address"`) without jarring shake animations.
  * **Submitting:** Submit button enters disabled loading state (`"Provisioning Request..."`) to prevent duplicate submissions.
  * **Submission Error:** If the webhook request fails or times out, display a non-destructive inline alert with a `"Retry Submission"` button and fallback direct email copy option.
  * **Success:** Drawer transitions cleanly to a confirmation receipt view displaying a generated reference ID, summary of submitted details, and optional calendar booking CTA.

---

## 10. MVP Scope, Out-of-Scope & Success Criteria

### 10.1 MVP Scope (Included in v1.0)
* Complete single-page flagship application matching the modular `aether-flagship/` directory structure.
* All 9 core UI/motion components (`NavbarPill`, `CommandPalette`, `ContextualCursor`, `HeroTelemetryStage`, `DualMarquee`, `PipelineShowcase`, `SpotlightBentoGrid`, `RoiCalculator`, `AccessDrawer`).
* Static data layer (`telemetryAndSdk.js`), synthesized sound utility (`soundEngine.js`), and design token system (`tokens.css`).
* Responsive desktop/tablet/mobile support, `prefers-reduced-motion` support, and configurable webhook submission with demo fallback mode.

### 10.2 Out-of-Scope (Explicitly Excluded)
* Backend servers, databases, user authentication, or persistent user accounts.
* Real-time WebSocket connections to live production cloud clusters (telemetry is deterministic client-side simulation).
* Multi-page CMS admin dashboard or visual drag-and-drop page builder.
* External `.mp3`/`.wav` sound asset libraries or heavy WebGL/Three.js 3D model pipelines.

### 10.3 Success Criteria
1. **Visual & Motion Fidelity:** All 6 Bento cards, dual marquees, 3D hero card, and command palette run smoothly at 60fps on modern desktop and mobile browsers with zero layout shift (`CLS < 0.05`).
2. **Conversion Readiness:** A visitor can model ROI and submit a validated access request from either desktop or mobile in under 45 seconds.
3. **Turnkey White-Label Portability:** A developer or client can rebrand colors, typography, partner logos, SDK snippets, and webhook URLs solely by editing `tokens.css`, `telemetryAndSdk.js`, and environment variables without rewriting component logic.

---

## 11. Assumptions & Decisions Requiring Your Approval

### Explicit Assumptions Made
1. **Framework Choice:** Assumed **React 18+ with Vite** (matching the `.jsx` files in your modular project structure) rather than Next.js App Router, to keep the static build lightweight and fast.
2. **Styling Approach:** Assumed **CSS Modules / vanilla CSS custom properties (`tokens.css`)** so zero-runtime styling, custom `cubic-bezier` curves, and `::before`/`::after` radial border spotlights remain completely portable without Tailwind config overhead.
3. **Demo Mode Default:** Assumed that if no `VITE_LEAD_WEBHOOK_URL` is configured during preview/testing, the Access Drawer simulates a 600ms network request and displays the success confirmation state so prospective buyers can test the full conversion flow out of the box.

### Decisions Requiring Your Approval Before Coding Starts
* [ ] **Decision 1 — Styling Engine:** Confirm whether you want pure CSS + `tokens.css` (as structured in Section 5) or Tailwind CSS utility classes.
* [ ] **Decision 2 — Default Brand Copy:** Confirm whether the initial build should ship with the **AETHER** flagship brand copy (ready as a showcase/template) or a specific client's brand name, partner logos, and domain copy.
* [ ] **Decision 3 — Lead Webhook Destination:** Specify your preferred default webhook provider (e.g., Formspree, Tally, HubSpot, or Demo Simulation Mode) and whether you want a Cal.com booking link included in the confirmation screen.