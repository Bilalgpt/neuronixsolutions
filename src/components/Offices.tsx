import { IconPin } from "./icons";

type Office = {
  flag: string;
  country: string;
  lines: string[];
  highlight?: boolean;
};

const offices: Office[] = [
  {
    flag: "🇵🇰",
    country: "Pakistan",
    lines: ["25-26 Iqbal Block Commercial,", "Bahria Town, Lahore, Pakistan"],
    highlight: true,
  },
  {
    flag: "🇦🇪",
    country: "United Arab Emirates",
    lines: ["202 Kazam Building, Hor Al Anz East,", "Dubai, PO Box 444695, UAE"],
    highlight: true,
  },
];

export default function Offices() {
  return (
    <section id="offices">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Global presence</span>
          <h2>
            One team, <span className="gradient-text">two hubs</span>
          </h2>
          <p>
            Based in Lahore and Dubai, working with clients worldwide — so we can
            partner with you wherever you are.
          </p>
        </div>

        <div className="offices-grid">
          {offices.map((o) => (
            <div
              className={`office-card ${o.highlight ? "office-hq" : ""}`}
              key={o.country}
            >
              <div className="office-top">
                <span className="office-flag" aria-hidden>
                  {o.flag}
                </span>
              </div>
              <h3>{o.country}</h3>
              <div className="office-address">
                <span className="office-pin">
                  <IconPin size={16} />
                </span>
                <address>
                  {o.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
