"use client";

import { FormEvent, useState } from "react";
import { profile } from "@/lib/content";
import { IconCopy, IconLinkedIn, IconMail } from "./icons";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [note, setNote] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const from = String(data.get("email") || "").trim();
    const message = note.trim() || "I would like to talk about a system architecture.";
    const body = `Hello Ahmad,\n\n${message}\n\nFrom: ${from}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Architecture consult")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-banner">
          <div>
            <p className="eyebrow">Next system</p>
            <h2>Let&apos;s architect your next scalable system</h2>
            <p className="lede">
              Share a workload, a latency target, or a migration you are planning. The note opens in your email app.
            </p>
          </div>
          <form className="contact-form" onSubmit={send}>
            <label className="field">
              <span className="sr-only">Your email</span>
              <IconMail />
              <input name="email" type="email" required placeholder="Enter your email" autoComplete="email" />
            </label>
            <label className="field field-note">
              <span className="sr-only">Message</span>
              <textarea
                name="message"
                rows={3}
                placeholder="What system are you scaling?"
                value={note}
                onChange={(event) => setNote(event.target.value)}
              />
            </label>
            <div className="contact-actions">
              <button className="btn btn-primary" type="submit">Send</button>
              <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                <IconLinkedIn /> <span>LinkedIn</span>
              </a>
              <button className="icon-btn" type="button" onClick={copyEmail}>
                <IconCopy /> <span>{copied ? "Copied" : "Copy email"}</span>
              </button>
            </div>
            <p className="fine-print">{profile.email}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
