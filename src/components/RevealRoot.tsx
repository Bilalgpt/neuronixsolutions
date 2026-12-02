"use client";

import { useEffect } from "react";

// Progressive enhancement: adds a quiet fade-up as sections scroll into view.
// Classes are applied via JS, so users without JS (or with reduced-motion) just
// see everything normally — no content is ever hidden by default.
const SELECTOR = [
  ".section-head",
  ".card",
  ".why-card",
  ".pricing-card",
  ".office-card",
  ".team-card",
  ".detail-block",
  ".statement-inner",
  ".faq-item",
  ".pricing-care",
].join(",");

export default function RevealRoot() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    if (!els.length) return;

    els.forEach((el) => el.classList.add("reveal"));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
