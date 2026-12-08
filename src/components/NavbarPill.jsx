import { useEffect, useRef, useState } from "react";

const destinations = [
  { href: "#pipeline", label: "Pipeline" },
  { href: "#proof", label: "Technical proof" },
  { href: "#roi", label: "ROI model" },
];

export default function NavbarPill({
  onOpenAccess,
  onOpenPalette,
  soundEnabled,
  onToggleSound,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const navLinksRef = useRef(null);
  const indicatorRef = useRef(null);

  function moveIndicator(link) {
    const navLinks = navLinksRef.current;
    const indicator = indicatorRef.current;
    if (!navLinks || !indicator || !link) return;

    const linkBounds = link.getBoundingClientRect();
    const navBounds = navLinks.getBoundingClientRect();
    indicator.style.width = `${linkBounds.width}px`;
    indicator.style.height = `${linkBounds.height}px`;
    indicator.style.transform = `translate3d(${linkBounds.left - navBounds.left}px, ${linkBounds.top - navBounds.top}px, 0)`;
    indicator.style.opacity = "1";
  }

  function resetIndicator() {
    const selected = navLinksRef.current?.querySelector("a.is-current");
    if (selected) {
      moveIndicator(selected);
    } else if (indicatorRef.current) {
      indicatorRef.current.style.opacity = "0";
    }
  }

  useEffect(() => {
    const sections = destinations
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean);
    if (!("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(`#${visible.target.id}`);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function syncIndicator() {
      if (!menuOpen && window.matchMedia("(max-width: 767px)").matches) {
        if (indicatorRef.current) indicatorRef.current.style.opacity = "0";
        return;
      }
      resetIndicator();
    }

    syncIndicator();
    window.addEventListener("resize", syncIndicator);
    return () => window.removeEventListener("resize", syncIndicator);
  }, [activeSection, menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <nav className="nav-pill" aria-label="Main navigation">
        <a className="wordmark" href="#top" aria-label="AETHER home" onClick={closeMenu}>
          <span>AETHER</span>
        </a>

        <button
          className="menu-toggle utility-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <div className={`nav-content${menuOpen ? " is-open" : ""}`} id="primary-links">
          <div
            className="nav-links"
            ref={navLinksRef}
            onPointerOver={(event) => {
              if (event.pointerType === "touch") return;
              const link = event.target instanceof Element
                ? event.target.closest("a")
                : null;
              if (link && event.currentTarget.contains(link)) moveIndicator(link);
            }}
            onPointerLeave={resetIndicator}
            onFocusCapture={(event) => {
              const link = event.target instanceof Element
                ? event.target.closest("a")
                : null;
              if (link) moveIndicator(link);
            }}
            onBlurCapture={(event) => {
              if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
                resetIndicator();
              }
            }}
          >
            <span className="nav-indicator" ref={indicatorRef} aria-hidden="true" />
            {destinations.map(({ href, label }) => (
              <a
                key={href}
                className={activeSection === href ? "is-current" : ""}
                href={href}
                aria-current={activeSection === href ? "location" : undefined}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <button
              className="utility-button sound-toggle"
              type="button"
              aria-pressed={soundEnabled}
              onClick={onToggleSound}
            >
              Sound {soundEnabled ? "on" : "off"}
            </button>
            <button className="utility-button palette-trigger" type="button" onClick={onOpenPalette}>
              <span>Find a section</span>
              <kbd>⌘ K</kbd>
            </button>
            <button className="button button-primary nav-cta" type="button" onClick={onOpenAccess}>
              Request access
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
