import { useEffect, useRef, useState } from "react";
import { capabilitySignals, hubs } from "../data/telemetryAndSdk.js";

function MarqueeTrack({ items, reverse = false, label }) {
  return (
    <div className="marquee-viewport">
      <div className={`marquee-track${reverse ? " is-reverse" : ""}`} role="list" aria-label={label}>
        {[false, true].map((duplicate) => (
          <div
            className="marquee-group"
            key={duplicate ? "duplicate" : "primary"}
            role="presentation"
            aria-hidden={duplicate || undefined}
          >
            {items.map((item, index) => (
              <span className="marquee-item" key={`${item}-${index}`} role="listitem">
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DualMarquee() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hubsLabel = hubs.map((hub) => `${hub.id} ${hub.city}`);
  const running = active && !paused && !prefersReducedMotion;

  function setPlaybackRate(rate) {
    sectionRef.current?.querySelectorAll(".marquee-track").forEach((track) => {
      track.getAnimations().forEach((animation) => {
        if (typeof animation.updatePlaybackRate === "function") {
          animation.updatePlaybackRate(rate);
        }
      });
    });
  }

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return undefined;
    const frame = window.requestAnimationFrame(() => {
      setPlaybackRate(hovering || focused ? 0.12 : 1);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [running, hovering, focused]);

  return (
    <section
      className={`marquee-section${running ? " is-running" : ""}`}
      id="regional-signals"
      ref={sectionRef}
      aria-label="Infrastructure signals"
      onPointerEnter={() => {
        setHovering(true);
        setPlaybackRate(0.12);
      }}
      onPointerLeave={() => {
        setHovering(false);
        setPlaybackRate(focused ? 0.12 : 1);
      }}
      onFocus={() => {
        setFocused(true);
        setPlaybackRate(0.12);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
          setPlaybackRate(hovering ? 0.12 : 1);
        }
      }}
    >
      <div className="marquee-row">
        <p>Platform capabilities</p>
        <MarqueeTrack items={capabilitySignals} label="A repeating list of platform capabilities" />
      </div>
      <div className="marquee-row">
        <p>Regional hubs</p>
        <MarqueeTrack items={hubsLabel} reverse label="A repeating list of simulated regional hubs" />
      </div>
      <button
        className="marquee-toggle"
        type="button"
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
        hidden={prefersReducedMotion}
      >
        {paused ? "Play movement" : "Pause movement"}
      </button>
      <p className="marquee-note">Hub activity is simulated in this browser.</p>
    </section>
  );
}
