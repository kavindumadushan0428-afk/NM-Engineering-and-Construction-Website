"use client";
import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { services } from "@/lib/data";
import { company } from "@/lib/site";
import {
  contactMethods,
  inquiryText,
  validateInquiry,
  type InquiryKind,
} from "@/lib/inquiry";
import Arrow from "@/components/ui/Arrow";
export default function InquiryForm({
  kind = "contact",
  emailEnabled = false,
  initialService = "",
  heading,
}: {
  kind?: InquiryKind;
  emailEnabled?: boolean;
  initialService?: string;
  heading?: string;
}) {
  const [state, setState] = useState<
    "idle" | "sending" | "sent" | "draft" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyFallback, setCopyFallback] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);
  const keyRef = useRef("");
  const matchedService =
    initialService === "undecided"
      ? "Not sure yet"
      : services.find(
          (s) =>
            s.title.toLowerCase() === initialService.toLowerCase() ||
            s.slug.toLowerCase() === initialService.toLowerCase(),
        )?.title || "";
  const title =
    kind === "consultation"
      ? "Tell us about your project."
      : kind === "vr"
        ? "Stay in the picture."
        : "Start a conversation.";
  const contactFields = (
    <>
      <div className="field">
        <label htmlFor="phone">
          Phone number{kind === "consultation" ? " *" : ""}
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required={kind === "consultation"}
          maxLength={30}
          autoComplete="tel"
          placeholder="+94"
        />
      </div>
      <div className="field">
        <label htmlFor="service">
          Service{kind === "consultation" ? " *" : ""}
        </label>
        <select
          id="service"
          name="service"
          required={kind === "consultation"}
          defaultValue={matchedService}
        >
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option>Not sure yet</option>
        </select>
      </div>
    </>
  );
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const result = validateInquiry({
      kind,
      name: "",
      email: "",
      phone: "",
      service: "",
      location: "",
      message: "",
      budget: "",
      method: "",
      date: "",
      time: "",
      website: "",
      ...raw,
      consent: raw.consent === "on",
    });
    if (!result.data) {
      const optional = e.currentTarget.querySelector("details");
      if (optional) optional.open = true;
      setState("error");
      setMessage(result.error!);
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }
    const text = inquiryText(result.data);
    setDraft(text);
    if (!emailEnabled) {
      setState("draft");
      setMessage(
        "Your draft is ready. Choose an app to review and send it. Nothing has been sent yet.",
      );
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }
    setState("sending");
    setMessage("");
    keyRef.current ||= crypto.randomUUID();
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": keyRef.current,
        },
        body: JSON.stringify(result.data),
        signal: AbortSignal.timeout(15000),
      });
      const body: { error?: string } = await res.json();
      if (!res.ok)
        throw new Error(
          body.error ||
            "We could not send your inquiry. Please try again or contact us directly.",
        );
      setState("sent");
      setMessage(
        "Your inquiry has been accepted for sending to N&M. Our team will contact you to discuss the next step. Any meeting date is a preference until confirmed.",
      );
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Please try again, or contact us directly.",
      );
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }
  return (
    <div className="form-panel">
      <h2>{heading ?? title}</h2>
      <p className="form-note">
        {emailEnabled
          ? "Share a few details and our team will be in touch."
          : "Prepare a message here, then send it from WhatsApp or your email app."}{" "}
        Required fields are marked *.
      </p>
      <form
        method="post"
        onSubmit={submit}
        onChange={() => {
          setDraft("");
          setCopied(false);
          setCopyFallback(false);
          keyRef.current = "";
          if (state === "draft" || state === "error") {
            setState("idle");
            setMessage("");
          }
        }}
        aria-busy={state === "sending"}
      >
        <fieldset disabled={state === "sending" || state === "sent"}>
          <legend className="sr-only">Your {kind} inquiry</legend>
          <div className="honeypot" aria-hidden="true">
            <label htmlFor="website">Leave this field empty</label>
            <input
              id="website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="name">Full name *</label>
              <input
                id="name"
                name="name"
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                placeholder="Your name"
              />
            </div>
            <div className="field">
              <label htmlFor="email">Email address *</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                placeholder="you@example.com"
              />
            </div>
            {kind === "consultation" && (
              <>
                {contactFields}
                <div className="field wide">
                  <label htmlFor="method">Preferred contact method *</label>
                  <select
                    id="method"
                    name="method"
                    required
                    defaultValue="Phone call"
                  >
                    <option value="">Choose a method</option>
                    {contactMethods.map((method) => (
                      <option key={method}>{method}</option>
                    ))}
                  </select>
                </div>
              </>
            )}
            <div className="field wide">
              <label htmlFor="message">
                {kind === "vr"
                  ? "What would you like to explore?"
                  : "Project brief *"}
              </label>
              <textarea
                id="message"
                name="message"
                required={kind !== "vr"}
                minLength={kind !== "vr" ? 15 : undefined}
                maxLength={4000}
                placeholder={
                  kind === "vr"
                    ? "Your questions"
                    : "What do you need help with? (15 characters or more)"
                }
              />
            </div>
          </div>
          <details className="form-options">
            <summary>
              {kind === "consultation"
                ? "Location, budget & meeting time"
                : kind === "vr"
                  ? "Phone & service"
                  : "Phone, service, location & budget"}{" "}
              (optional)
            </summary>
            <div className="form-grid">
              {kind !== "consultation" && contactFields}
              {kind !== "vr" && (
                <div className="field">
                  <label htmlFor="location">Project location</label>
                  <input
                    id="location"
                    name="location"
                    maxLength={150}
                    placeholder="Town or area"
                  />
                </div>
              )}
              {kind !== "vr" && (
                <div className="field">
                  <label htmlFor="budget">Indicative budget (LKR)</label>
                  <input
                    id="budget"
                    name="budget"
                    maxLength={100}
                    placeholder="Optional / to discuss"
                  />
                </div>
              )}
              {kind === "consultation" && (
                <>
                  {" "}
                  <div className="field">
                    <label htmlFor="date">Preferred date</label>
                    <input id="date" name="date" type="date" />
                  </div>
                  <div className="field">
                    <label htmlFor="time">Preferred time (Sri Lanka)</label>
                    <input id="time" name="time" type="time" />
                  </div>
                </>
              )}
            </div>
          </details>
          <label className="consent">
            <input name="consent" type="checkbox" required />
            <span>
              I agree to N&M contacting me about this inquiry. See our{" "}
              <Link href="/privacy">privacy notice</Link>.
            </span>
          </label>
          <button className="button primary" type="submit">
            {state === "sending"
              ? "Sending your inquiry…"
              : emailEnabled
                ? "Send inquiry"
                : "Continue to WhatsApp or email"}
            <Arrow size={16} />
          </button>
        </fieldset>
        {message && (
          <div
            ref={statusRef}
            tabIndex={-1}
            role={state === "error" ? "alert" : "status"}
            className={"form-message " + (state === "error" ? "error" : "")}
          >
            {message}
            {(state === "draft" || state === "error") && draft && (
              <div className="draft-actions">
                <a
                  className="button primary"
                  href={
                    "mailto:" +
                    company.email +
                    "?subject=" +
                    encodeURIComponent("N&M — " + kind + " inquiry") +
                    "&body=" +
                    encodeURIComponent(draft)
                  }
                >
                  Open email draft <Arrow size={14} />
                </a>
                <a
                  className="button outline"
                  href={company.whatsapp + "?text=" + encodeURIComponent(draft)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open WhatsApp <Arrow diagonal size={14} />
                </a>
                <button
                  className="text-link"
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(draft);
                      setCopied(true);
                    } catch {
                      setCopyFallback(true);
                    }
                  }}
                >
                  {copied ? "Copied" : "Copy message"}
                </button>
                {copyFallback && (
                  <textarea
                    className="copy-fallback"
                    aria-label="Copy this message"
                    readOnly
                    rows={5}
                    value={draft}
                    onFocus={(event) => event.currentTarget.select()}
                  />
                )}
                <a className="text-link" href={company.phoneHref}>
                  Call N&M <Arrow size={14} />
                </a>
              </div>
            )}
          </div>
        )}
        <noscript>
          <style>
            {".form-panel fieldset,.form-panel .form-note{display:none}"}
          </style>
          <p>
            Use <a href={"mailto:" + company.email}>{company.email}</a> or call{" "}
            {company.phone} to make your inquiry.
          </p>
        </noscript>
        <p className="form-note mt-5 mb-0">
          Prefer to talk?{" "}
          <a className="underline" href={company.phoneHref}>
            {company.phone}
          </a>
        </p>
      </form>
    </div>
  );
}
