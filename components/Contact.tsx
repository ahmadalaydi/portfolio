"use client";

import { FormEvent, useState } from "react";
import { useLang } from "./LanguageProvider";
import { IconCopy, IconLinkedIn, IconMail } from "./icons";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Sends through Netlify Forms (free tier). The form is registered by
 * public/__forms.html; field names here must match that file.
 * Only works on the deployed Netlify site, not on `npm run dev`.
 */
export function Contact() {
  const { c, t } = useLang();
  const profile = c.profile;
  const [copied, setCopied] = useState(false);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    // Bots fill the hidden field; humans never see it.
    if (String(data.get("bot-field") || "")) return;

    setStatus("sending");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": "contact",
          email: String(data.get("email") || "").trim(),
          message: note.trim(),
        }).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setNote("");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(t.mailSubject)}&body=${encodeURIComponent(note)}`;

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-banner">
          <div>
            <p className="eyebrow">{t.contactEyebrow}</p>
            <h2>{t.contactTitle}</h2>
            <p className="lede">{t.contactLede}</p>
            <div className="contact-alt">
              <p className="contact-alt-label">{t.orReach}</p>
              <div className="contact-actions">
                <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                  <IconLinkedIn /> <span>LinkedIn</span>
                </a>
                <button className="icon-btn" type="button" onClick={copyEmail} aria-live="polite">
                  <IconCopy /> <span>{copied ? t.copied : t.copyEmail}</span>
                </button>
              </div>
            </div>
          </div>
          <form className="contact-form" onSubmit={send} name="contact">
            <p hidden>
              <label>
                Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>
            <label className="field">
              <span className="sr-only">{t.yourEmail}</span>
              <IconMail />
              <input name="email" type="email" required placeholder={t.emailPlaceholder} autoComplete="email" />
            </label>
            <label className="field field-note">
              <span className="sr-only">{t.message}</span>
              <textarea
                name="message"
                rows={3}
                required
                placeholder={t.messagePlaceholder}
                value={note}
                onChange={(event) => {
                  setNote(event.target.value);
                  if (status !== "sending") setStatus("idle");
                }}
              />
            </label>
            <button className="btn btn-primary contact-submit" type="submit" disabled={status === "sending"}>
              {status === "sending" ? t.sending : t.send}
            </button>
            <p className={`form-status${status === "sent" ? " is-ok" : status === "error" ? " is-error" : ""}`} role="status" aria-live="polite">
              {status === "sent" && t.sent}
              {status === "error" && (
                <>
                  {t.errorBefore}
                  <a href={mailto}>{t.errorLink}</a>
                  {t.errorAfter}
                </>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
