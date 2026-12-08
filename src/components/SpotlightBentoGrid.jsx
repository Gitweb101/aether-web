import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { complianceTopics, demoApiKey, hubs, sdkSnippets } from "../data/telemetryAndSdk.js";

const cipherKey = "enclave-root: [not a credential]";
const cipherGlyphs = "0123456789ABCDEF#$%";

function handleTabNavigation(event, items, selected, onSelect, idForItem) {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  const index = items.findIndex((item) => item === selected);
  const offset = event.key === "ArrowRight" ? 1 : -1;
  const next = items[(index + offset + items.length) % items.length];
  onSelect(next);
  document.getElementById(idForItem(next))?.focus();
}

function RegionMap() {
  return (
    <svg className="region-map" viewBox="0 0 500 240" role="img" aria-labelledby="map-title map-desc">
      <title id="map-title">Illustrative regional routing</title>
      <desc id="map-desc">Four labeled simulated hubs connected by routing paths.</desc>
      <path id="route-primary" className="map-route" d="M84 114 C155 12 250 45 284 96 S386 194 430 104" />
      <path id="route-secondary" className="map-route map-route-secondary" d="M84 114 C198 226 333 227 430 104" />
      <path className="map-node" d="M84 108v12m-6-6h12M206 70v12m-6-6h12M284 90v12m-6-6h12M430 98v12m-6-6h12" />
      <g className="map-radar" aria-hidden="true">
        <circle className="radar-ring" cx="84" cy="114" r="13" />
        <circle className="radar-ring" cx="206" cy="76" r="13" />
        <circle className="radar-ring" cx="284" cy="96" r="13" />
        <circle className="radar-ring" cx="430" cy="104" r="13" />
      </g>
      <g className="map-packets" aria-hidden="true">
        <circle className="map-packet" r="3" />
        <circle className="map-packet map-packet-secondary" r="2.5" />
      </g>
      <text x="54" y="146">LOS-01</text>
      <text x="176" y="58">LON-02</text>
      <text x="254" y="132">NYC-01</text>
      <text x="400" y="139">TYO-04</text>
    </svg>
  );
}

export default function SpotlightBentoGrid({ onStatus }) {
  const [region, setRegion] = useState(hubs[0]);
  const [language, setLanguage] = useState("TypeScript");
  const [surge, setSurge] = useState(1);
  const [cipherHovered, setCipherHovered] = useState(false);
  const [cipherPinned, setCipherPinned] = useState(false);
  const [cipherProgress, setCipherProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const regionTabsRef = useRef(null);
  const sdkTabsRef = useRef(null);
  const selectedSnippet = sdkSnippets[language];
  const workerCount = Math.round(surge * 12);
  const cipherVisible = cipherHovered || cipherPinned;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduceMotion(preference.matches);
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useLayoutEffect(() => {
    function positionIndicator(containerRef) {
      const container = containerRef.current;
      const selected = container?.querySelector('[role="tab"][aria-selected="true"]');
      if (!container || !selected) return;
      container.style.setProperty("--indicator-x", `${selected.offsetLeft}px`);
      container.style.setProperty("--indicator-y", `${selected.offsetTop}px`);
      container.style.setProperty("--indicator-width", `${selected.offsetWidth}px`);
      container.style.setProperty("--indicator-height", `${selected.offsetHeight}px`);
      container.classList.add("is-positioned");
    }

    positionIndicator(regionTabsRef);
    positionIndicator(sdkTabsRef);
  }, [language, region]);

  useEffect(() => {
    if (!cipherVisible) {
      setCipherProgress(0);
      return undefined;
    }
    if (reduceMotion) {
      setCipherProgress(cipherKey.length);
      return undefined;
    }

    setCipherProgress(0);
    let timer;
    let progress = 0;
    function revealNext() {
      progress = Math.min(progress + 1, cipherKey.length);
      setCipherProgress(progress);
      if (progress < cipherKey.length) timer = window.setTimeout(revealNext, 24);
    }
    timer = window.setTimeout(revealNext, 24);
    return () => window.clearTimeout(timer);
  }, [cipherVisible, reduceMotion]);

  const cipherDisplay = cipherVisible
    ? [...cipherKey].map((character, index) => {
        if (index < cipherProgress) return character;
        if (index < cipherProgress + 5) {
          return cipherGlyphs[(index * 11 + cipherProgress * 7) % cipherGlyphs.length];
        }
        return "•";
      }).join("")
    : "••••••••••••••••";

  function trackCardPointer(event) {
    if (event.pointerType === "touch") return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--mouse-y", `${event.clientY - bounds.top}px`);
  }

  function resetCardPointer(event) {
    event.currentTarget.style.setProperty("--mouse-x", "50%");
    event.currentTarget.style.setProperty("--mouse-y", "50%");
  }

  async function copyText(value, label) {
    try {
      await navigator.clipboard.writeText(value);
      onStatus(`${label} copied.`);
      return true;
    } catch (error) {
      onStatus(`Could not copy ${label}. Check clipboard permissions and try again.`);
      return false;
    }
  }

  async function copySnippet() {
    const didCopy = await copyText(selectedSnippet, "SDK example");
    if (!didCopy) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="content-section proof-section" id="proof" aria-labelledby="proof-title">
      <div className="section-heading">
        <h2 id="proof-title">See the system under load</h2>
        <p>Explore interface patterns and sample data, not production claims.</p>
      </div>

      <div className="proof-grid">
        <article className="proof-card proof-card-network" onPointerMove={trackCardPointer} onPointerLeave={resetCardPointer}>
          <h3>Route across regions</h3>
          <p>Four named hubs in an illustrative routing diagram.</p>
          <RegionMap />
          <span className="card-caption">Simulated network topology</span>
        </article>

        <article className="proof-card proof-card-latency" onPointerMove={trackCardPointer} onPointerLeave={resetCardPointer}>
          <h3>Inspect regional latency</h3>
          <div
            className="segmented-control"
            ref={regionTabsRef}
            role="tablist"
            aria-label="Sample latency region"
            onKeyDown={(event) => handleTabNavigation(
              event,
              hubs,
              region,
              setRegion,
              (hub) => `region-tab-${hub.id}`,
            )}
          >
            <span className="segmented-indicator" aria-hidden="true" />
            {hubs.map((hub) => (
              <button
                id={`region-tab-${hub.id}`}
                key={hub.id}
                type="button"
                role="tab"
                aria-selected={region.id === hub.id}
                aria-controls="region-panel"
                tabIndex={region.id === hub.id ? 0 : -1}
                onClick={() => setRegion(hub)}
              >
                {hub.id.slice(0, 3)}
              </button>
            ))}
          </div>
          <div id="region-panel" role="tabpanel" aria-labelledby={`region-tab-${region.id}`}>
            <p className="latency-number" aria-live="polite">
              {region.latencyMs}<span> ms</span>
            </p>
            <p className="card-caption">{region.city} sample value, generated for this demo</p>
            <div className="latency-bars" aria-hidden="true">
              {region.waveform.slice(0, 8).map((value, index) => (
                <span key={index} style={{ "--bar-value": `${value}%` }} />
              ))}
            </div>
          </div>
        </article>

        <article id="trust-boundary" className="proof-card proof-card-encryption" onPointerMove={trackCardPointer} onPointerLeave={resetCardPointer}>
          <h3>Review a trust boundary</h3>
          <p>Example execution labels show where policy could be applied.</p>
          <div
            className="cipher-readout"
            aria-live="off"
            onPointerEnter={(event) => {
              if (event.pointerType !== "touch") setCipherHovered(true);
            }}
            onPointerLeave={() => setCipherHovered(false)}
          >
            {cipherDisplay}
          </div>
          <button
            className="text-button"
            type="button"
            aria-expanded={cipherVisible}
            onClick={() => setCipherPinned((pinned) => !pinned)}
          >
            {cipherPinned ? "Hide example" : "Reveal example"}
          </button>
        </article>

        <article className="proof-card proof-card-sdk" id="sdk" onPointerMove={trackCardPointer} onPointerLeave={resetCardPointer}>
          <h3>Start with an SDK example</h3>
          <div className="sdk-toolbar">
            <div
              className="segmented-control"
              ref={sdkTabsRef}
              role="tablist"
              aria-label="SDK language"
              onKeyDown={(event) => handleTabNavigation(
                event,
                Object.keys(sdkSnippets),
                language,
                setLanguage,
                (name) => `sdk-tab-${name}`,
              )}
            >
              <span className="segmented-indicator" aria-hidden="true" />
              {Object.keys(sdkSnippets).map((name) => (
                <button
                  id={`sdk-tab-${name}`}
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={language === name}
                  aria-controls="sdk-panel"
                  tabIndex={language === name ? 0 : -1}
                  onClick={() => {
                    setLanguage(name);
                    setCopied(false);
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
            <button className={`copy-button${copied ? " is-copied" : ""}`} type="button" onClick={copySnippet}>
              {copied ? "✓ Copied" : "Copy"}
            </button>
          </div>
          <div id="sdk-panel" role="tabpanel" aria-labelledby={`sdk-tab-${language}`}>
            <pre className="code-sample"><code>{selectedSnippet}</code></pre>
          </div>
          <button className="text-button" type="button" onClick={() => copyText(demoApiKey, "demo key string")}>
            Copy demo key string
          </button>
          <p className="card-caption">The demo string is not a working credential.</p>
        </article>

        <article className="proof-card proof-card-scaling" onPointerMove={trackCardPointer} onPointerLeave={resetCardPointer}>
          <h3>Adjust a traffic scenario</h3>
          <label className="range-label" htmlFor="traffic-surge">
            Sample traffic multiplier <output htmlFor="traffic-surge">{Number(surge).toFixed(1)}x</output>
          </label>
          <input
            id="traffic-surge"
            type="range"
            min="1"
            max="10"
            step="0.5"
            value={surge}
            style={{ "--range-progress": `${((surge - 1) / 9) * 100}%` }}
            onChange={(event) => setSurge(Number(event.target.value))}
          />
          <p className="worker-count" aria-live="polite">
            {workerCount} illustrative workers
          </p>
          <div className="worker-bars" aria-hidden="true">
            {[0, 1, 2, 3].map((item) => (
              <span key={item} style={{ "--worker-scale": Math.min(100, surge * (11 - item * 1.5)) / 100 }} />
            ))}
          </div>
          <p className="card-caption">Scenario values are generated locally.</p>
        </article>

        <article id="compliance-topics" className="proof-card proof-card-compliance" onPointerMove={trackCardPointer} onPointerLeave={resetCardPointer}>
          <h3>Map diligence topics</h3>
          <p>Topics to verify during vendor review, not certification claims.</p>
          <ul className="compliance-list">
            {complianceTopics.map((topic) => (
              <li className="compliance-badge" key={topic}>{topic}</li>
            ))}
          </ul>
          <p className="card-caption">Confirm current attestations with the provider.</p>
        </article>
      </div>
    </section>
  );
}
