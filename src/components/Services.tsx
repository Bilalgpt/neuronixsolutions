import {
  IconBrain,
  IconCode,
  IconChart,
  IconBolt,
  IconCloud,
  IconSparkle,
} from "./icons";

const services = [
  {
    icon: <IconBrain />,
    title: "AI Integration into Existing Products",
    desc: "We embed AI features directly into the screens and workflows your users already know — no separate app, no migration, no disruption.",
    tags: ["In-product AI", "Live systems", "No rebuild"],
  },
  {
    icon: <IconBolt />,
    title: "AI Agents & Workflow Automation",
    desc: "Agents that don't just answer but act — connected to your APIs and business rules, with human approval where it matters.",
    tags: ["Agents", "Automation", "Approvals"],
  },
  {
    icon: <IconSparkle />,
    title: "RAG & Private Knowledge Assistants",
    desc: "Assistants that answer from your proprietary data — documents, tickets, databases — grounded, accurate, and permission-aware.",
    tags: ["RAG", "Vector DBs", "Private data"],
  },
  {
    icon: <IconCode />,
    title: "ChatGPT & Claude Connectors",
    desc: "Securely connect your product and data to leading LLMs — with guardrails, evaluation, and cost controls built in.",
    tags: ["OpenAI", "Claude", "Guardrails"],
  },
  {
    icon: <IconCloud />,
    title: "Modernization & Cloud",
    desc: "We make legacy software AI-ready — exposing the context and tools models need, deployed securely in your own cloud.",
    tags: ["Your cloud", "APIs", "Security"],
  },
  {
    icon: <IconChart />,
    title: "AI Strategy & Audit",
    desc: "A clear, honest assessment of where AI will actually move the needle — scoped, prioritized, and ready to ship.",
    tags: ["Strategy", "Audit", "Roadmap"],
  },
];

export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">What we do</span>
          <h2>
            Everything needed to put AI{" "}
            <span className="gradient-text">inside your product</span>
          </h2>
          <p>
            We combine AI and product engineering under one roof — so the
            intelligence we add actually fits the software you already run, and
            reaches real users in production.
          </p>
        </div>

        <div className="grid grid-3">
          {services.map((s) => (
            <article className="card" key={s.title}>
              <div className="card-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="card-tags">
                {s.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
