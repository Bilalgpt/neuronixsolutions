const reasons = [
  {
    num: "01",
    title: "AI expertise, not hype",
    desc: "We apply machine learning where it genuinely moves the needle — grounded in engineering, not buzzwords.",
  },
  {
    num: "02",
    title: "Ship fast, built right",
    desc: "Rapid iteration with production discipline: tested, documented, and ready to scale from day one.",
  },
  {
    num: "03",
    title: "True partnership",
    desc: "You get a dedicated team that understands your goals and communicates clearly at every step.",
  },
  {
    num: "04",
    title: "Long-term reliability",
    desc: "Secure, observable, and maintainable systems — plus ongoing support once you go live.",
  },
];

export default function WhyUs() {
  return (
    <section id="why">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Why Neuronix</span>
          <h2>
            The partner teams trust to{" "}
            <span className="gradient-text">build it right</span>
          </h2>
          <p>
            We combine the speed of a startup with the rigor of a seasoned
            engineering team.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((r) => (
            <div className="why-card" key={r.num}>
              <div className="num">{r.num}</div>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
