import { useEffect, useRef, useState } from "react";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const publicEmailHosts = new Set([
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "icloud.com",
  "proton.me",
  "protonmail.com",
]);

function isBusinessEmail(value) {
  if (!emailPattern.test(value)) return false;
  return !publicEmailHosts.has(value.split("@")[1].toLowerCase());
}

function createReferenceId(isDemo) {
  const token = globalThis.crypto?.randomUUID?.().slice(0, 8).toUpperCase()
    ?? Math.random().toString(36).slice(2, 10).toUpperCase();
  return `${isDemo ? "DEMO-" : "AET-"}${token}`;
}

export default function AccessDrawer({
  open,
  roiContext,
  onClose,
  onStatus,
}) {
  const dialogRef = useRef(null);
  const formRef = useRef(null);
  const closeTimerRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [phase, setPhase] = useState("idle");
  const [receipt, setReceipt] = useState(null);
  const [touched, setTouched] = useState({});
  const webhookUrl = import.meta.env.VITE_LEAD_WEBHOOK_URL?.trim() ?? "";
  const calendarUrl = import.meta.env.VITE_CALENDAR_URL?.trim() ?? "";
  const contactEmail = import.meta.env.VITE_ENTERPRISE_CONTACT_EMAIL?.trim() ?? "";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      window.clearTimeout(closeTimerRef.current);
      dialog.classList.remove("is-closing", "is-visible");
      if (!dialog.open) {
        dialog.showModal();
        dialog.querySelector("input")?.focus();
      }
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
        closeTimerRef.current = window.setTimeout(closeDialog, 360);
      }
    }

    return () => {
      window.clearTimeout(closeTimerRef.current);
    };
  }, [open]);

  function readValues() {
    return Object.fromEntries(new FormData(formRef.current).entries());
  }

  function validate(values) {
    const nextErrors = {};
    if (!String(values.fullName ?? "").trim()) nextErrors.fullName = "Enter your full name.";
    if (!isBusinessEmail(String(values.workEmail ?? "").trim())) {
      nextErrors.workEmail = "Enter a valid work email address.";
    }
    if (!String(values.company ?? "").trim()) nextErrors.company = "Enter your company name.";
    if (!String(values.useCase ?? "").trim()) nextErrors.useCase = "Describe your infrastructure need.";
    return nextErrors;
  }

  function validateField(fieldName) {
    const values = readValues();
    const fieldErrors = validate(values);
    setErrors((current) => {
      const next = { ...current };
      if (fieldErrors[fieldName]) next[fieldName] = fieldErrors[fieldName];
      else delete next[fieldName];
      return next;
    });
    setTouched((current) => ({ ...current, [fieldName]: true }));
  }

  function handleFieldChange(fieldName) {
    if (!touched[fieldName]) return;
    validateField(fieldName);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (phase === "submitting") return;

    const values = readValues();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched({ fullName: true, workEmail: true, company: true, useCase: true });

    if (Object.keys(nextErrors).length) {
      formRef.current.querySelector(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus();
      return;
    }

    setPhase("submitting");
    const submittedAt = new Date().toISOString();
    let isDemo = !webhookUrl;

    try {
      if (webhookUrl) {
        let endpoint;
        try {
          endpoint = new URL(webhookUrl);
        } catch {
          throw new Error("The configured webhook URL is not valid.");
        }
        if (endpoint.protocol !== "https:") {
          throw new Error("The configured webhook must use HTTPS.");
        }

        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 10000);
        let response;
        try {
          response = await fetch(endpoint.toString(), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              fullName: String(values.fullName).trim(),
              workEmail: String(values.workEmail).trim(),
              company: String(values.company).trim(),
              useCase: String(values.useCase).trim(),
              roiContext: roiContext
                ? {
                    monthlyRequests: roiContext.monthlyRequests,
                    teamSize: roiContext.teamSize,
                    baselineLatencyMs: roiContext.baselineLatencyMs,
                    projectedAnnualSavingsUsd: roiContext.estimatedAnnualComputeUsd,
                    recommendedTier: roiContext.recommendedTier,
                  }
                : null,
              submittedAt,
            }),
            signal: controller.signal,
          });
        } finally {
          window.clearTimeout(timeout);
        }
        if (!response.ok) throw new Error(`The webhook returned ${response.status}.`);
        isDemo = false;
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 600));
      }

      setReceipt({
        referenceId: createReferenceId(isDemo),
        isDemo,
        submittedAt,
        details: values,
      });
      setPhase("success");
      onStatus(isDemo
        ? "Demo completed. No access request was sent."
        : "Access request submitted.");
    } catch (error) {
      setPhase("error");
      const message = error.name === "AbortError"
        ? "The request timed out. Your details are still here; try again."
        : `${error.message || "The request failed."} Your details are still here; try again.`;
      setErrors((current) => ({ ...current, form: message }));
      onStatus(message);
    }
  }

  async function copyContact() {
    if (!contactEmail) {
      onStatus("Contact email is not configured.");
      return;
    }
    try {
      await navigator.clipboard.writeText(contactEmail);
      onStatus("Contact email copied.");
    } catch {
      onStatus("Could not copy the contact email. Check clipboard permissions.");
    }
  }

  function closeDialog() {
    setPhase("idle");
    setReceipt(null);
    setErrors({});
    setTouched({});
    onClose();
  }

  function handleNativeClose() {
    setPhase("idle");
    setReceipt(null);
    setErrors({});
    setTouched({});
    onClose();
  }

  const calendarLink = (() => {
    if (!calendarUrl) return "";
    try {
      const parsed = new URL(calendarUrl);
      return parsed.protocol === "https:" ? parsed.toString() : "";
    } catch {
      return "";
    }
  })();

  return (
    <dialog
      className="access-dialog"
      ref={dialogRef}
      aria-labelledby="access-title"
      onClose={handleNativeClose}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          closeDialog();
        }
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) closeDialog();
      }}
    >
      <div className="dialog-inner">
        <button className="dialog-close utility-button" type="button" onClick={closeDialog} aria-label="Close access request">
          Close
        </button>
        {phase === "success" && receipt ? (
          <div className="receipt-view">
            <h2 id="access-title">{receipt.isDemo ? "Demo request complete" : "Request received"}</h2>
            <p>
              {receipt.isDemo
                ? "This was a local demo. No information was sent to AETHER."
                : "Your request was sent to the configured webhook."}
            </p>
            <dl className="receipt-details">
              <div><dt>Reference</dt><dd>{receipt.referenceId}</dd></div>
              <div><dt>Company</dt><dd>{receipt.details.company}</dd></div>
              <div><dt>Email</dt><dd>{receipt.details.workEmail}</dd></div>
            </dl>
            {calendarLink && <a className="button button-secondary" href={calendarLink} target="_blank" rel="noreferrer">Open scheduling link</a>}
            <button className="button button-primary" type="button" onClick={closeDialog}>Close</button>
          </div>
        ) : (
          <>
            <h2 id="access-title">Request access</h2>
            <p className="dialog-intro">
              {webhookUrl
                ? "Share a few details so the team can understand your request."
                : "Demo mode is active. The form will not send or store your information."}
            </p>
            {roiContext && (
              <div className="roi-summary">
                <span>Attached estimate</span>
                <strong>{roiContext.recommendedTier} tier</strong>
                <span>{currency(roiContext.estimatedAnnualComputeUsd)} illustrative annual compute optimization</span>
              </div>
            )}
            <form ref={formRef} className="access-form" onSubmit={handleSubmit} noValidate>
              <Field
                id="full-name"
                name="fullName"
                label="Full name"
                autoComplete="name"
                error={errors.fullName}
                onBlur={() => validateField("fullName")}
                onChange={() => handleFieldChange("fullName")}
              />
              <Field
                id="work-email"
                name="workEmail"
                label="Work email"
                type="email"
                autoComplete="email"
                error={errors.workEmail}
                onBlur={() => validateField("workEmail")}
                onChange={() => handleFieldChange("workEmail")}
              />
              <Field
                id="company"
                name="company"
                label="Company name"
                autoComplete="organization"
                error={errors.company}
                onBlur={() => validateField("company")}
                onChange={() => handleFieldChange("company")}
              />
              <label className="form-field" htmlFor="use-case">
                <span>Primary infrastructure need</span>
                <textarea
                  id="use-case"
                  name="useCase"
                  rows="3"
                  aria-required="true"
                  aria-invalid={Boolean(errors.useCase)}
                  aria-describedby={errors.useCase ? "use-case-error" : undefined}
                  onBlur={() => validateField("useCase")}
                  onChange={() => handleFieldChange("useCase")}
                />
                <span className="field-message" id="use-case-error" aria-live="polite">
                  {errors.useCase || " "}
                </span>
              </label>
              {errors.form && <p className="form-error" role="alert">{errors.form}</p>}
              <button
                className="button button-primary form-submit"
                type="submit"
                disabled={phase === "submitting"}
                aria-busy={phase === "submitting"}
              >
                {phase === "submitting" ? "Sending request…" : phase === "error" ? "Retry submission" : "Send access request"}
              </button>
              {phase === "error" && (
                <button className="text-button" type="button" onClick={copyContact}>
                  Copy contact email
                </button>
              )}
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  error,
  onBlur,
  onChange,
}) {
  const errorId = `${id}-error`;
  return (
    <label className="form-field" htmlFor={id}>
      <span>{label} <span className="required-word">Required</span></span>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required
        aria-required="true"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onBlur={onBlur}
        onChange={onChange}
      />
      <span className="field-message" id={errorId} aria-live="polite">{error || " "}</span>
    </label>
  );
}

function currency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
