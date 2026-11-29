const steps = [
  {
    num: "01",
    title: "Assess",
    desc: "We audit your product, data, and workflows to find the single highest-value AI capability worth shipping first — and prove it's feasible before you commit.",
  },
  {
    num: "02",
    title: "Integrate",
    desc: "We build the AI directly into your existing product — your stack, your cloud, your brand — with zero disruption to the users and revenue already running on it.",
  },
  {
    num: "03",
    title: "Scale",
    desc: "Once it's proven in production, we expand it across workflows and connect it to the tools your team already uses — no silos, no throwaway prototypes.",
  },
  {
    num: "04",
    title: "Care",
    desc: "We monitor, evaluate, and improve every capability we ship, so your AI stays accurate, safe, and getting better long after launch.",
  },
];

export default function Approach() {
  return (
    <section id="approach">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">How we work</span>
          <h2>
            From live product to{" "}
            <span className="gradient-text">production AI</span> — without the
            rebuild
          </h2>
          <p>
            Most AI projects stall as demos. Ours ship. Here&apos;s the path we
            take to get intelligent features into the software you already run.
          </p>
        </div>

        <div className="why-grid">
          {steps.map((s) => (
            <div className="why-card" key={s.num}>
              <div className="num">{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
