import { IconCheck, IconArrow } from "./icons";

type Plan = {
  name: string;
  phase: string;
  price: string;
  period: string;
  blurb: string;
  features: string[];
  featured?: boolean;
};

const plans: Plan[] = [
  {
    name: "Blueprint Sprint",
    phase: "Plan",
    price: "$3,000",
    period: "2 weeks",
    blurb: "Know exactly what to build before you spend on building it.",
    features: [
      "Discovery workshop & use-case mapping",
      "Technical feasibility & architecture plan",
      "Prioritized AI roadmap with scope & timeline",
      "Fixed-price proposal for the build",
    ],
  },
  {
    name: "Launch Sprint",
    phase: "Build",
    price: "$6,000",
    period: "3 weeks",
    blurb: "One production-ready AI capability, shipped into your product.",
    features: [
      "A working AI feature live in production",
      "Built into your existing product & workflows",
      "Deployed in your cloud, under your brand",
      "Testing, documentation & handover included",
    ],
    featured: true,
  },
  {
    name: "AI Audit",
    phase: "Assess",
    price: "$3,000",
    period: "2 weeks",
    blurb: "An honest health check of your current AI or ML systems.",
    features: [
      "Review of your existing AI/ML systems",
      "Tested against 50 real-world cases",
      "Risk, cost & performance report",
      "Clear, prioritized fix recommendations",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Pricing</span>
          <h2>
            Fixed-price ways to <span className="gradient-text">get started</span>
          </h2>
          <p>
            Clear scope, clear price, clear timeline — no open-ended contracts.
            Start small, see results, then scale.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`pricing-card ${p.featured ? "pricing-featured" : ""}`}
            >
              {p.featured && <span className="pricing-badge">Most popular</span>}
              <div className="pricing-phase">{p.phase}</div>
              <h3 className="pricing-name">{p.name}</h3>
              <div className="pricing-price">
                <span className="pricing-amount">{p.price}</span>
                <span className="pricing-period">· {p.period}</span>
              </div>
              <p className="pricing-blurb">{p.blurb}</p>
              <ul className="pricing-features">
                {p.features.map((f) => (
                  <li key={f}>
                    <span className="check">
                      <IconCheck size={13} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`btn ${p.featured ? "btn-primary" : "btn-ghost"} pricing-cta`}
              >
                Book a free call <IconArrow size={16} />
              </a>
            </div>
          ))}
        </div>

        <div className="pricing-care">
          <div className="pricing-care-text">
            <h4>AI Care — ongoing support</h4>
            <p>
              Once you&apos;re live, we keep your AI healthy — monitoring,
              improvements, and support for every capability we ship.
            </p>
          </div>
          <div className="pricing-care-price">
            <span className="pricing-amount">$900</span>
            <span className="pricing-period">/ month per capability</span>
          </div>
        </div>

        <p className="pricing-note">
          All prices in USD. Larger or custom projects are scoped individually —
          <a href="#contact"> talk to us</a> for a tailored quote.
        </p>
      </div>
    </section>
  );
}
