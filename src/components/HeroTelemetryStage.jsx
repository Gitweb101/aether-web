import { useRef } from "react";
import { hubs } from "../data/telemetryAndSdk.js";

function Sparkline({ values }) {
  const path = values
    .map((value, index) => `${index ? "L" : "M"} ${(index / (values.length - 1)) * 320} ${88 - value}`)
    .join(" ");

  return (
    <svg
      className="sparkline"
      viewBox="0 0 320 100"
      role="img"
      aria-label="Illustrative request waveform"
    >
      <path className="chart-grid" d="M0 24H320 M0 50H320 M0 76H320" />
      <path className="chart-line chart-line-base" d={path} />
      <path className="chart-line chart-line-flow" d={path} />
    </svg>
  );
}

export default function HeroTelemetryStage({ onOpenAccess }) {
  const consoleRef = useRef(null);

  function handleConsolePointerMove(event) {
    if (event.pointerType === "touch") return;
    const consoleElement = consoleRef.current;
    if (!consoleElement) return;

    const bounds = consoleElement.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    consoleElement.style.setProperty("--pointer-x", `${x * 100}%`);
    consoleElement.style.setProperty("--pointer-y", `${y * 100}%`);
    consoleElement.style.setProperty("--tilt-x", `${(0.5 - y) * 12}deg`);
    consoleElement.style.setProperty("--tilt-y", `${(x - 0.5) * 12}deg`);
  }

  function resetConsolePointer() {
    const consoleElement = consoleRef.current;
    if (!consoleElement) return;
    consoleElement.style.setProperty("--pointer-x", "50%");
    consoleElement.style.setProperty("--pointer-y", "50%");
    consoleElement.style.setProperty("--tilt-x", "0deg");
    consoleElement.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <section className="hero-stage section-wrap" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title" aria-label="Autonomous infrastructure, made legible">
          <span className="hero-title-line"><span aria-hidden="true">Autonomous</span></span>
          <span className="hero-title-line"><span aria-hidden="true">infrastructure,</span></span>
          <span className="hero-title-line"><span aria-hidden="true">made legible</span></span>
        </h1>
        <p className="hero-lede">
          A client-side preview of edge execution, SDK patterns, and infrastructure economics.
        </p>
        <div className="hero-actions">
          <button className="button button-primary" type="button" onClick={onOpenAccess}>
            Request access
          </button>
          <a className="text-link" href="#proof">Explore technical proof</a>
        </div>
      </div>

      <figure
        className="telemetry-console"
        data-slot="hero"
        data-kind="product"
        ref={consoleRef}
        onPointerMove={handleConsolePointerMove}
        onPointerLeave={resetConsolePointer}
      >
        <figcaption className="console-heading">
          <span>Inference route</span>
          <span className="console-mode">Client-side simulation</span>
        </figcaption>
        <div className="console-topline">
          <div>
            <p className="console-label">Request waveform</p>
            <p className="console-value">Sample traffic</p>
          </div>
          <span className="console-range">Illustrative</span>
        </div>
        <Sparkline values={[35, 44, 37, 62, 49, 73, 52, 68, 45, 76, 54, 65, 43, 70, 56, 82]} />
        <div className="console-hubs">
          {hubs.map((hub) => (
            <div className="hub-line" key={hub.id}>
              <span className="hub-name">{hub.id}</span>
              <span>{hub.city}</span>
              <span className="hub-sample">{hub.latencyMs} ms sample</span>
            </div>
          ))}
        </div>
        <p className="console-disclaimer">
          Sample values illustrate the interface. No production cluster is connected.
        </p>
      </figure>
    </section>
  );
}
