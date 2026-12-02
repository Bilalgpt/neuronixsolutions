"use client";

import { useState } from "react";
import { IconMail, IconPin, IconArrow } from "./icons";

const CONTACT_EMAIL = "bilalafzal@neuronixsolutions.com";

// ── Lead capture ──────────────────────────────────────────────────────────
// Paste your free Web3Forms access key here to receive submissions directly in
// your inbox (get one at https://web3forms.com — it's a public, rate-limited key,
// safe to ship in the browser). While it's empty, the form falls back to opening
// the visitor's email app, so no lead is ever lost.
const WEB3FORMS_ACCESS_KEY = "";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [hp, setHp] = useState(""); // honeypot — real users never fill this
  const [status, setStatus] = useState<Status>("idle");

  const update = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const mailtoFallback = () => {
    const subject = encodeURIComponent(
      `New project inquiry from ${form.name || "website"}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\n\n${form.message}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Bot filled the hidden field — silently drop, show success.
    if (hp) {
      setStatus("sent");
      return;
    }

    if (!WEB3FORMS_ACCESS_KEY) {
      mailtoFallback();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New project inquiry from ${form.name || "website"}`,
          from_name: "Neuronix website",
          name: form.name,
          email: form.email,
          company: form.company,
          message: form.message,
        }),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", company: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact">
      <div className="container contact-wrap">
        <div className="contact-info">
          <span className="eyebrow">Get in touch</span>
          <h2>
            Let&apos;s build something{" "}
            <span className="gradient-text">intelligent</span>
          </h2>
          <p>
            Tell us about your project and we&apos;ll get back to you within one
            business day. No obligation — just a conversation about what&apos;s
            possible.
          </p>
          <ul className="contact-list">
            <li>
              <span className="ci">
                <IconMail />
              </span>
              <div>
                <div className="k">Email</div>
                <a className="v" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </div>
            </li>
            <li>
              <span className="ci">
                <IconPin />
              </span>
              <div>
                <div className="k">Office</div>
                <div className="v">Bahria Town, Lahore, Pakistan</div>
              </div>
            </li>
          </ul>
        </div>

        {status === "sent" ? (
          <div className="form form-sent" role="status">
            <div className="form-sent-icon">
              <IconArrow size={22} />
            </div>
            <h3>Message sent — thank you!</h3>
            <p>We&apos;ve got your inquiry and will reply within one business day.</p>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setStatus("idle")}
            >
              Send another
            </button>
          </div>
        ) : (
          <form className="form" onSubmit={onSubmit}>
            <input
              type="text"
              name="website"
              className="hp-field"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={hp}
              onChange={(e) => setHp(e.target.value)}
            />
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" required value={form.name} onChange={update("name")} placeholder="Your name" />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" required value={form.email} onChange={update("email")} placeholder="you@company.com" />
            </div>
            <div className="field">
              <label htmlFor="company">Company (optional)</label>
              <input id="company" value={form.company} onChange={update("company")} placeholder="Company name" />
            </div>
            <div className="field">
              <label htmlFor="message">Project details</label>
              <textarea id="message" required value={form.message} onChange={update("message")} placeholder="Tell us what you're building..." />
            </div>
            {status === "error" && (
              <p className="form-error" role="alert">
                Something went wrong. Please email us directly at {CONTACT_EMAIL}.
              </p>
            )}
            <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"} <IconArrow size={17} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
