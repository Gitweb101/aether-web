import { useEffect, useMemo, useRef, useState } from "react";
import { demoApiKey } from "../data/telemetryAndSdk.js";

export default function CommandPalette({
  open,
  onClose,
  onOpenAccess,
  soundEnabled,
  onToggleSound,
  onStatus,
}) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const closeTimerRef = useRef(null);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const contactEmail = import.meta.env.VITE_ENTERPRISE_CONTACT_EMAIL?.trim() ?? "";

  const commands = useMemo(() => [
    { label: "Go to execution pipeline", section: "pipeline" },
    { label: "Go to technical proof", section: "proof" },
    { label: "Go to SDK examples", section: "sdk" },
    { label: "Go to ROI model", section: "roi" },
    { label: "Copy demo key string", run: () => copyValue(demoApiKey, "Demo key string") },
    {
      label: "Copy enterprise contact email",
      run: () => contactEmail
        ? copyValue(contactEmail, "Contact email")
        : onStatus("Contact email is not configured."),
    },
    { label: soundEnabled ? "Turn sound off" : "Turn sound on", run: onToggleSound },
    { label: "Request access", run: onOpenAccess },
  ], [contactEmail, onOpenAccess, onStatus, onToggleSound, soundEnabled]);

  const filtered = commands.filter((command) =>
    command.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  async function copyValue(value, label) {
    try {
      await navigator.clipboard.writeText(value);
      onStatus(`${label} copied${label === "Demo key string" ? "; it is not a credential." : "."}`);
    } catch {
      onStatus(`Could not copy ${label.toLowerCase()}. Check clipboard permissions.`);
    }
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      window.clearTimeout(closeTimerRef.current);
      dialog.classList.remove("is-closing", "is-visible");
      if (!dialog.open) dialog.showModal();
      inputRef.current?.focus();
      void dialog.offsetHeight;
      dialog.classList.add("is-visible");
    } else if (dialog.open) {
      dialog.classList.remove("is-visible");
      dialog.classList.add("is-closing");
      const closeDialog = () => {
        dialog.close();
        dialog.classList.remove("is-closing");
      };
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        closeDialog();
      } else {
        closeTimerRef.current = window.setTimeout(closeDialog, 320);
      }
    }
    if (!open) {
      setQuery("");
      setSelectedIndex(0);
    }

    return () => {
      window.clearTimeout(closeTimerRef.current);
    };
  }, [open]);

  useEffect(() => {
    setSelectedIndex((current) => Math.min(current, Math.max(0, filtered.length - 1)));
  }, [filtered.length]);

  function execute(command) {
    onClose();
    if (command.section) {
      document.getElementById(command.section)?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    command.run?.();
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const offset = event.key === "ArrowDown" ? 1 : -1;
      setSelectedIndex((current) => filtered.length
        ? (current + offset + filtered.length) % filtered.length
        : 0);
    } else if (event.key === "Enter" && filtered[selectedIndex]) {
      event.preventDefault();
      execute(filtered[selectedIndex]);
    }
  }

  return (
    <dialog
      className="palette-dialog"
      ref={dialogRef}
      aria-labelledby="palette-title"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="palette-inner">
        <h2 id="palette-title" className="visually-hidden">Command palette</h2>
        <label className="palette-search">
          <span className="visually-hidden">Search commands</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search sections and actions"
            autoComplete="off"
          />
          <kbd>Esc</kbd>
        </label>
        <ul className="command-list" aria-label="Available commands">
          {filtered.length ? filtered.map((command, index) => (
            <li key={command.label}>
              <button
                className={index === selectedIndex ? "command-item is-selected" : "command-item"}
                type="button"
                onMouseEnter={() => setSelectedIndex(index)}
                onClick={() => execute(command)}
              >
                <span>{command.label}</span>
                {command.section && <span className="command-kind">Section</span>}
              </button>
            </li>
          )) : (
            <li className="command-empty">
              <p>No matching commands found for “{query}”.</p>
              <button className="text-button" type="button" onClick={() => setQuery("")}>Reset search</button>
            </li>
          )}
        </ul>
        <p className="palette-hint">Use the arrow keys to move and Enter to choose.</p>
      </div>
    </dialog>
  );
}
