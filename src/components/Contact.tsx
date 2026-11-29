"use client";

import { useState } from "react";
import { IconMail, IconPin, IconArrow } from "./icons";

const CONTACT_EMAIL = "bilalafzal@neuronixsolutions.com";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  const update = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `New project inquiry from ${form.name || "website"}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\n\n${form.message}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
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

        <form className="form" onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              required
              value={form.name}
              onChange={update("name")}
              placeholder="Your name"
            />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              required
              value={form.email}
              onChange={update("email")}
              placeholder="you@company.com"
            />
          </div>
          <div className="field">
            <label htmlFor="company">Company (optional)</label>
            <input
              id="company"
              value={form.company}
              onChange={update("company")}
              placeholder="Company name"
            />
          </div>
          <div className="field">
            <label htmlFor="message">Project details</label>
            <textarea
              id="message"
              required
              value={form.message}
              onChange={update("message")}
              placeholder="Tell us what you're building..."
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Send message <IconArrow size={17} />
          </button>
        </form>
      </div>
    </section>
  );
}
