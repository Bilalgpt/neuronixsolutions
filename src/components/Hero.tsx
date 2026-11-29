import { IconArrow, IconSparkle } from "./icons";

const stats = [
  { num: "50+", label: "Projects delivered" },
  { num: "100%", label: "In your cloud & brand" },
  { num: "4", label: "Regions · US · UK · CA · PK" },
  { num: "24/7", label: "Monitoring & support" },
];

export default function Hero() {
  return (
    <header className="hero container" id="top">
      <span className="eyebrow hero-badge">
        <IconSparkle size={14} /> AI integration for production software
      </span>
      <h1>
        Add AI to the software you{" "}
        <span className="gradient-text">already run</span>
      </h1>
      <p className="lead">
        Neuronix embeds production-grade AI into your existing product — in your
        cloud, under your brand — without disrupting the workflows your users and
        revenue depend on. No rip-and-replace. No endless pilots.
      </p>
      <div className="hero-actions">
        <a href="#contact" className="btn btn-primary">
          Book a free AI review <IconArrow size={17} />
        </a>
        <a href="#work" className="btn btn-ghost">
          See our work
        </a>
      </div>

      <div className="hero-stats">
        {stats.map((s) => (
          <div className="hero-stat" key={s.label}>
            <div className="num gradient-text">{s.num}</div>
            <div className="label">{s.label}</div>
          </div>
        ))}
      </div>
    </header>
  );
}
