import Image from "next/image";
import { IconCheck } from "./icons";

const points = [
  "AI and product engineering under one roof",
  "We ship to production — not stuck in pilots",
  "Runs in your cloud, on your data, under your brand",
  "Transparent process, clear timelines, measurable results",
];

export default function About() {
  return (
    <section id="about">
      <div className="container about-grid">
        <div className="about-copy">
          <span className="eyebrow">About Neuronix</span>
          <h2>
            Engineers who make AI work{" "}
            <span className="gradient-text">inside real products</span>
          </h2>
          <p>
            Neuronix Solutions is an AI integration studio. We specialize in one
            hard thing most teams get wrong: adding production-grade AI to
            software that already has real users, real data, and real revenue
            riding on it.
          </p>
          <p>
            Because we own both the AI and the product engineering, we don&apos;t
            just bolt a chatbot on top — we build intelligence into your existing
            workflows, deploy it in your own cloud, and make sure it actually
            ships and keeps working.
          </p>
          <ul className="about-points">
            {points.map((p) => (
              <li key={p}>
                <span className="check">
                  <IconCheck size={14} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="founder-card">
          <Image
            src="/founder.jpg"
            alt="Muhammad Bilal, Founder of Neuronix Solutions"
            width={520}
            height={650}
            className="founder-photo"
            priority
          />
          <div className="founder-meta">
            <div className="name">Muhammad Bilal</div>
            <div className="role">Founder &amp; Lead AI Engineer</div>
            <p className="bio">
              Full-stack AI engineer with 4+ years shipping production RAG
              systems, agentic pipelines, and data-driven applications
              end-to-end — from backend inference to frontend UI.
            </p>
            <ul className="founder-points">
              {[
                "4+ years shipping production RAG & agentic AI systems",
                "Full-stack — from backend inference to frontend UI",
                "Top-Rated on Upwork — clients across US, EU & MENA",
              ].map((h) => (
                <li key={h}>
                  <span className="check">
                    <IconCheck size={13} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
            <div className="team-edu">
              <span className="team-edu-label">Education</span>
              <div className="team-edu-item">
                <span className="team-edu-degree">MSc Computer Simulation</span>
                <span className="team-edu-school">
                  Bergische Universität Wuppertal, Germany
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
