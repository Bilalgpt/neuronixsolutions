const faqs = [
  {
    q: "Do you rebuild our software, or work with what we already have?",
    a: "We work inside your existing product. We add AI into the screens, workflows, and data you already run — no rip-and-replace, and no disruption to live users.",
  },
  {
    q: "Where does the AI run — and who holds our data?",
    a: "In your cloud, under your brand. We deploy inside your own cloud account so your data never leaves your environment, and we build security, permissions, and audit logging in from day one.",
  },
  {
    q: "How fast can we see something working?",
    a: "Our Blueprint Sprint (2 weeks) gives you a clear plan, and the Launch Sprint (3 weeks) ships one production-ready AI capability. We start small, prove value, then scale.",
  },
  {
    q: "What does it cost?",
    a: "Fixed-price sprints: Blueprint $3,000, Launch $6,000, AI Audit $3,000, and ongoing AI Care from $900/month per capability. Larger or custom projects are scoped individually.",
  },
  {
    q: "What kind of AI do you build?",
    a: "In-product AI assistants and copilots, autonomous agents with human approval, RAG assistants over your private data, ChatGPT/Claude connectors, and legacy modernization to make your product AI-ready.",
  },
  {
    q: "Will adding AI disrupt our current users?",
    a: "No. Our whole approach is built around products that already have real users and revenue. We ship behind feature flags, test against real cases, and keep you in control at every step.",
  },
];

export default function FAQ() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">FAQ</span>
          <h2>
            Questions, <span className="gradient-text">answered</span>
          </h2>
          <p>
            The things teams usually ask before adding AI to a product that&apos;s
            already live.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((f) => (
            <details className="faq-item" key={f.q}>
              <summary>
                <span>{f.q}</span>
                <span className="faq-plus" aria-hidden>
                  +
                </span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
