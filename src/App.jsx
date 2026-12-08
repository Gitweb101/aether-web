import { useCallback, useEffect, useState } from "react";
import AccessDrawer from "./components/AccessDrawer.jsx";
import CommandPalette from "./components/CommandPalette.jsx";
import DualMarquee from "./components/DualMarquee.jsx";
import HeroTelemetryStage from "./components/HeroTelemetryStage.jsx";
import NavbarPill from "./components/NavbarPill.jsx";
import PipelineShowcase from "./components/PipelineShowcase.jsx";
import RoiCalculator from "./components/RoiCalculator.jsx";
import SpotlightBentoGrid from "./components/SpotlightBentoGrid.jsx";
import { demoApiKey } from "./data/telemetryAndSdk.js";
import { playUiTone } from "./utils/soundEngine.js";

export default function App() {
  const [accessOpen, setAccessOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [roiContext, setRoiContext] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [status, setStatus] = useState("");

  function handleMagneticMove(event) {
    if (event.pointerType === "touch") return;
    const target = event.target instanceof Element
      ? event.target.closest(".button-primary")
      : null;
    if (!target) return;

    const bounds = target.getBoundingClientRect();
    const pullX = Math.max(-7, Math.min(7, (event.clientX - bounds.left - bounds.width / 2) * 0.14));
    const pullY = Math.max(-5, Math.min(5, (event.clientY - bounds.top - bounds.height / 2) * 0.14));
    target.style.setProperty("--magnetic-x", `${pullX}px`);
    target.style.setProperty("--magnetic-y", `${pullY}px`);
  }

  function resetMagneticButton(event) {
    const target = event.target instanceof Element
      ? event.target.closest(".button-primary")
      : null;
    const nextTarget = event.relatedTarget instanceof Node
      ? event.relatedTarget
      : null;
    if (!target || (nextTarget && target.contains(nextTarget))) return;
    target.style.setProperty("--magnetic-x", "0px");
    target.style.setProperty("--magnetic-y", "0px");
  }

  const openAccess = useCallback((estimate = null) => {
    if (estimate) setRoiContext(estimate);
    setPaletteOpen(false);
    setAccessOpen(true);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((enabled) => {
      const next = !enabled;
      if (next) {
        try {
          playUiTone();
        } catch {
          setStatus("Web Audio is not available in this browser.");
        }
      }
      return next;
    });
  }, []);

  useEffect(() => {
    function handleShortcut(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    if (!soundEnabled) return undefined;
    function handleSound(event, kind) {
      const target = event.target instanceof Element ? event.target.closest("button, a") : null;
      if (!target || (kind === "hover" && event.relatedTarget instanceof Node && target.contains(event.relatedTarget))) {
        return;
      }
      try {
        playUiTone(kind);
      } catch {
        setStatus("Web Audio is not available in this browser.");
      }
    }
    const handleClick = (event) => handleSound(event, "click");
    const handlePointerOver = (event) => handleSound(event, "hover");
    document.addEventListener("click", handleClick);
    document.addEventListener("pointerover", handlePointerOver);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("pointerover", handlePointerOver);
    };
  }, [soundEnabled]);

  async function copyDemoKey() {
    try {
      await navigator.clipboard.writeText(demoApiKey);
      setStatus("Demo key string copied. It is not a working credential.");
    } catch {
      setStatus("Could not copy the demo key string. Check clipboard permissions.");
    }
  }

  return (
    <div
      className="site-shell"
      onPointerMove={handleMagneticMove}
      onPointerOut={resetMagneticButton}
    >
      <NavbarPill
        onOpenAccess={() => openAccess()}
        onOpenPalette={() => setPaletteOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
      />
      <main id="main">
        <HeroTelemetryStage onOpenAccess={() => openAccess()} />
        <DualMarquee />
        <PipelineShowcase />
        <SpotlightBentoGrid onStatus={setStatus} />
        <RoiCalculator onUseEstimate={openAccess} />
        <section className="closing-band" aria-labelledby="closing-title">
          <div>
            <h2 id="closing-title">Bring your infrastructure question</h2>
            <p>Share a use case and include an illustrative ROI scenario if it helps.</p>
          </div>
          <button className="button button-primary" type="button" onClick={() => openAccess()}>
            Request access
          </button>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-topline">
          <div className="footer-brand">
            <a className="wordmark" href="#main" aria-label="AETHER home">
              <span>AETHER</span>
            </a>
            <p>Autonomous infrastructure, explored through a client-side simulation.</p>
          </div>
          <div className="footer-status" role="status" aria-label="Environment status">
            <span className="footer-status-mark" aria-hidden="true" />
            <span className="footer-status-label">Environment</span>
            <strong>Client-side demo</strong>
            <p>No production system is connected.</p>
          </div>
          <button
            className="footer-command-hint"
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label="Open command palette, Command K or Control K"
          >
            <span className="footer-shortcuts"><kbd>⌘ K</kbd><kbd>Ctrl K</kbd></span>
            <span>Open command palette</span>
          </button>
        </div>
        <nav className="footer-directory" aria-label="Footer">
          <div className="footer-group">
            <h2>Platform</h2>
            <a href="#pipeline">Execution pipeline</a>
            <a href="#proof">Technical proof</a>
            <a href="#roi">ROI calculator</a>
          </div>
          <div className="footer-group">
            <h2>Security</h2>
            <a href="#trust-boundary">Trust boundary</a>
            <a href="#compliance-topics">Diligence topics</a>
          </div>
          <div className="footer-group">
            <h2>Resources</h2>
            <a href="#regional-signals">Regional signals</a>
            <a href="#sdk">SDK examples</a>
          </div>
          <div className="footer-group">
            <h2>Access</h2>
            <button type="button" onClick={() => openAccess()}>Request access</button>
            <button type="button" onClick={() => setPaletteOpen(true)}>Command palette</button>
          </div>
        </nav>
        <div className="footer-bottom">
          <p>Illustrative interface and data. Verify claims and assumptions before relying on them.</p>
          <button className="footer-copy-key" type="button" onClick={copyDemoKey}>Copy demo key string</button>
        </div>
      </footer>
      <p className="visually-hidden" role="status" aria-live="polite">{status}</p>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenAccess={() => openAccess()}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onStatus={setStatus}
      />
      <AccessDrawer
        open={accessOpen}
        roiContext={roiContext}
        onClose={() => setAccessOpen(false)}
        onStatus={setStatus}
      />
    </div>
  );
}
