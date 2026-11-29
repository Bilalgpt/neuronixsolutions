// Realistic product-UI mockups for case-study detail pages.
// Rendered as real HTML/CSS "app screens" (not screenshots) in a browser frame,
// styled under the `.mk` namespace in globals.css. Represent the delivered
// product UI — intentionally generic SaaS, not Neuronix's own site.

type ShotProps = { className?: string };

function Win({
  url,
  accent = "cyan",
  children,
  className,
}: {
  url: string;
  accent?: "cyan" | "violet";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mk mk-${accent} ${className ?? ""}`}>
      <div className="mk-bar">
        <span className="mk-dot" />
        <span className="mk-dot" />
        <span className="mk-dot" />
        <span className="mk-url">{url}</span>
      </div>
      <div className="mk-app">
        <div className="mk-rail">
          <span className="mk-logo" />
          <span className="mk-ni on" />
          <span className="mk-ni" />
          <span className="mk-ni" />
          <span className="mk-ni" />
          <span className="mk-ni mk-ni-b" />
        </div>
        <div className="mk-main">{children}</div>
      </div>
    </div>
  );
}

function Head({ title, chip }: { title: string; chip?: string }) {
  return (
    <div className="mk-head">
      <span className="mk-title">{title}</span>
      <div className="mk-head-r">
        {chip && <span className="mk-chip mk-chip-accent">{chip}</span>}
        <span className="mk-avatar" />
      </div>
    </div>
  );
}

// 1. AI assistant / copilot
export const ShotAssistant = ({ className }: ShotProps) => (
  <Win url="app.lendflow.io/applications/4821" className={className}>
    <Head title="Application #4821 · Copilot" chip="AI" />
    <div className="mk-chat">
      <div className="mk-msg mk-msg-in">
        Does this application meet our approval policy?
      </div>
      <div className="mk-msg mk-msg-ai">
        <strong>Recommendation: Approve.</strong> DTI is 28% and credit score
        742 — both within policy 4.2. No outstanding flags.
        <div className="mk-cites">
          <span className="mk-cite">Policy 4.2</span>
          <span className="mk-cite v">Application data</span>
        </div>
      </div>
      <div className="mk-actions">
        <span className="mk-btn mk-btn-primary">Approve</span>
        <span className="mk-btn">Request info</span>
      </div>
    </div>
    <div className="mk-input">
      <span className="mk-input-ph">Ask about this application…</span>
      <span className="mk-send" />
    </div>
  </Win>
);

// 2. Review / underwriting queue table
export const ShotReview = ({ className }: ShotProps) => {
  const rows = [
    ["Maria Chen", "$320,000", "28%", "Approved", true],
    ["David Okoro", "$185,000", "34%", "Approved", true],
    ["Priya Nair", "$540,000", "41%", "Review", false],
    ["Liam Walsh", "$210,000", "31%", "Approved", true],
    ["Sara Kim", "$96,000", "47%", "Review", false],
  ];
  return (
    <Win url="app.lendflow.io/queue" className={className}>
      <Head title="Underwriting queue" chip="5 new" />
      <div className="mk-table">
        <div className="mk-tr mk-th">
          <span>Applicant</span>
          <span>Amount</span>
          <span>DTI</span>
          <span>Status</span>
        </div>
        {rows.map(([name, amt, dti, status, ok]) => (
          <div className="mk-tr" key={name as string}>
            <span className="mk-cell-name">
              <span className="mk-ava-sm" />
              {name}
            </span>
            <span>{amt}</span>
            <span>{dti}</span>
            <span>
              <span className={`mk-badge ${ok ? "ok" : "warn"}`}>{status}</span>
            </span>
          </div>
        ))}
      </div>
    </Win>
  );
};

// 3. Automation / workflow
export const ShotAutomation = ({ className }: ShotProps) => (
  <Win url="app.cargoops.co/workflows/billing" accent="violet" className={className}>
    <Head title="Invoice workflow" chip="Live" />
    <div className="mk-flow">
      <div className="mk-node">
        <span className="mk-node-dot c" />
        New shipment
      </div>
      <span className="mk-wire" />
      <div className="mk-node">
        <span className="mk-node-dot b" />
        Generate invoice
      </div>
      <span className="mk-wire" />
      <div className="mk-node mk-node-appr">
        <span className="mk-node-dot v" />
        Needs approval
      </div>
      <span className="mk-wire" />
      <div className="mk-node">
        <span className="mk-node-dot c" />
        Send &amp; log
      </div>
    </div>
    <div className="mk-log">
      <div className="mk-log-row">
        <span className="mk-log-ok" /> Invoice #10482 generated
      </div>
      <div className="mk-log-row">
        <span className="mk-log-ok" /> Approved by ops · sent
      </div>
      <div className="mk-log-row">
        <span className="mk-log-wait" /> Invoice #10483 awaiting approval
      </div>
    </div>
  </Win>
);

// 4. Dashboard / analytics
export const ShotDashboard = ({ className }: ShotProps) => {
  const bars = [42, 58, 50, 71, 64, 83, 77];
  return (
    <Win url="app.cargoops.co/insights" accent="violet" className={className}>
      <Head title="Operations insights" chip="7d" />
      <div className="mk-kpis">
        <div className="mk-kpi">
          <span className="mk-kpi-l">Automated</span>
          <span className="mk-kpi-n">1,284</span>
        </div>
        <div className="mk-kpi">
          <span className="mk-kpi-l">Hours saved</span>
          <span className="mk-kpi-n">96<small>/wk</small></span>
        </div>
        <div className="mk-kpi">
          <span className="mk-kpi-l">Error rate</span>
          <span className="mk-kpi-n">0.3%</span>
        </div>
      </div>
      <div className="mk-chart">
        <div className="mk-bars">
          {bars.map((h, i) => (
            <span key={i} className="mk-bar" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </Win>
  );
};

// 5. Product catalog / vision tagging
export const ShotCatalog = ({ className }: ShotProps) => {
  const items = [
    { t: "Linen Shirt", tags: ["white", "cotton"] },
    { t: "Running Shoe", tags: ["red", "mesh"] },
    { t: "Leather Bag", tags: ["tan", "leather"] },
    { t: "Denim Jacket", tags: ["blue", "denim"] },
    { t: "Wool Scarf", tags: ["grey", "wool"] },
    { t: "Sunglasses", tags: ["black", "acetate"] },
  ];
  return (
    <Win url="admin.shopgrid.com/catalog" className={className}>
      <Head title="Catalog · AI tagging" chip="98% tagged" />
      <div className="mk-grid">
        {items.map((it, i) => (
          <div className="mk-prod" key={it.t}>
            <span className={`mk-prod-img g${(i % 4) + 1}`} />
            <span className="mk-prod-t">{it.t}</span>
            <span className="mk-prod-tags">
              {it.tags.map((tg) => (
                <span className="mk-tag" key={tg}>
                  {tg}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
    </Win>
  );
};

export const shots = {
  assistant: ShotAssistant,
  review: ShotReview,
  automation: ShotAutomation,
  dashboard: ShotDashboard,
  catalog: ShotCatalog,
} as const;

export type ShotKey = keyof typeof shots;
