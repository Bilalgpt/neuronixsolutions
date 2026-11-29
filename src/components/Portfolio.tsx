import Link from "next/link";
import { thumbs } from "./ProjectThumbs";
import { caseStudies } from "@/data/caseStudies";
import { IconArrow } from "./icons";

export default function Portfolio() {
  return (
    <section id="work">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Selected work</span>
          <h2>
            AI, shipped into{" "}
            <span className="gradient-text">real products</span>
          </h2>
          <p>
            Representative examples of AI we&apos;ve added to software already in
            production. Client names withheld under NDA — happy to share detailed
            references on a call.
          </p>
        </div>

        <div className="grid grid-2">
          {caseStudies.map((p) => {
            const Thumb = thumbs[p.thumb];
            return (
              <Link
                href={`/work/${p.slug}`}
                className="card project project-link"
                key={p.slug}
              >
                <div className={`project-visual ${p.cls}`}>
                  <Thumb className="project-thumb" />
                </div>
                <div className="project-body">
                  <div className="project-head">
                    <div className="kicker">{p.sector}</div>
                    <div className="project-metric">
                      <span className="project-metric-num gradient-text">
                        {p.metric}
                      </span>
                      <span className="project-metric-label">
                        {p.metricLabel}
                      </span>
                    </div>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <span className="project-more">
                    View case study <IconArrow size={15} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
