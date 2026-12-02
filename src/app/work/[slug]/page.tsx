import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";
import { thumbs } from "@/components/ProjectThumbs";
import { shots as shotMap } from "@/components/CaseShots";
import Footer from "@/components/Footer";
import { Logo, IconCheck, IconArrow } from "@/components/icons";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return { title: "Case study not found" };
  return {
    title: `${cs.title} — ${cs.sector}`,
    description: cs.summary,
    openGraph: { title: cs.title, description: cs.summary },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const Thumb = thumbs[cs.thumb];

  return (
    <>
      <header className="detail-nav">
        <div className="container detail-nav-inner">
          <Link href="/" className="brand" aria-label="Neuronix Solutions home">
            <span className="brand-mark">
              <Logo size={20} />
            </span>
            Neuronix
          </Link>
          <Link href="/#work" className="detail-back">
            ← Back to work
          </Link>
        </div>
      </header>

      <main id="main" className="detail">
        <div className="container">
          <div className="detail-hero">
            <div className="detail-hero-copy">
              <span className="eyebrow">{cs.sector}</span>
              <h1>{cs.title}</h1>
              <p className="detail-summary">{cs.summary}</p>
            </div>
            <div className={`detail-visual ${cs.cls}`}>
              <Thumb className="project-thumb" />
            </div>
          </div>

          <div className="detail-results">
            {cs.results.map((r) => (
              <div className="detail-result" key={r.label}>
                <div className="detail-result-num gradient-text">{r.value}</div>
                <div className="detail-result-label">{r.label}</div>
              </div>
            ))}
          </div>

          <div className="detail-body">
            <section className="detail-block">
              <h2>Overview</h2>
              <p>{cs.overview}</p>
            </section>

            <section className="detail-block">
              <h2>The challenge</h2>
              <p>{cs.challenge}</p>
            </section>

            <section className="detail-block">
              <h2>What we built</h2>
              <ul className="detail-list">
                {cs.approach.map((a) => (
                  <li key={a}>
                    <span className="check">
                      <IconCheck size={14} />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </section>

            <section className="detail-block">
              <h2>Stack</h2>
              <div className="card-tags">
                {cs.stack.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </section>
          </div>

          <div className="detail-gallery">
            <span className="detail-more-label">A look at the work</span>
            <p className="detail-gallery-note">
              Illustrative UI mockups — representative of the delivered product,
              not actual client screenshots.
            </p>
            <div className="detail-shots">
              {cs.shots.map((s) => {
                const Shot = shotMap[s.key];
                return (
                  <figure className="detail-shot" key={s.key}>
                    <Shot />
                    <figcaption>{s.caption}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>

          <div className="detail-cta">
            <div>
              <h3>Have a product that could use AI like this?</h3>
              <p>Tell us what you&apos;re running — we&apos;ll show you what&apos;s possible.</p>
            </div>
            <Link href="/#contact" className="btn btn-primary">
              Book a free AI review <IconArrow size={17} />
            </Link>
          </div>

          <div className="detail-more">
            <span className="detail-more-label">More work</span>
            <div className="detail-more-grid">
              {caseStudies
                .filter((c) => c.slug !== cs.slug)
                .map((c) => (
                  <Link
                    href={`/work/${c.slug}`}
                    key={c.slug}
                    className="detail-more-card"
                  >
                    <span className="kicker">{c.sector}</span>
                    <span className="detail-more-title">{c.title}</span>
                    <span className="detail-more-metric gradient-text">
                      {c.metric} {c.metricLabel}
                    </span>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
