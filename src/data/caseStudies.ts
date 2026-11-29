import type { ThumbKey } from "@/components/ProjectThumbs";
import type { ShotKey } from "@/components/CaseShots";

export type CaseStudy = {
  slug: string;
  cls: string;
  thumb: ThumbKey;
  sector: string;
  title: string;
  summary: string;
  metric: string;
  metricLabel: string;
  overview: string;
  challenge: string;
  approach: string[];
  results: { value: string; label: string }[];
  stack: string[];
  shots: { key: ShotKey; caption: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "ai-copilot-lending-platform",
    cls: "pv-1",
    thumb: "chat",
    sector: "Fintech SaaS",
    title: "AI copilot inside a lending platform",
    summary:
      "Added an in-product assistant that reads live application data and company policy to draft decisions — right inside the screens underwriters already use.",
    metric: "3×",
    metricLabel: "faster loan reviews",
    overview:
      "A lending SaaS wanted AI to speed up underwriting — but its product was already live with hundreds of daily users and strict compliance rules. Earlier AI experiments never made it past a demo. We embedded a copilot directly into the existing underwriting screens, with no change to the workflow the team relied on.",
    challenge:
      "Underwriters spent hours manually cross-referencing each application against lengthy policy documents. Previous AI pilots lived in separate tools, were never trusted, and never shipped to production.",
    approach: [
      "Embedded the assistant into the existing underwriting UI — no separate app to learn",
      "Grounded answers with RAG over the client's own policy documents and live application data",
      "Kept a human in the loop: the copilot drafts, the underwriter approves",
      "Deployed inside the client's own AWS account, under their brand",
    ],
    results: [
      { value: "3×", label: "Faster loan reviews" },
      { value: "40%", label: "Fewer manual policy lookups" },
      { value: "0", label: "Downtime at launch" },
    ],
    stack: ["Claude", "RAG", "AWS", "PostgreSQL", "React", "Human-in-the-loop"],
    shots: [
      { key: "assistant", caption: "The copilot drafts a decision, grounded in policy, inside the existing screen." },
      { key: "review", caption: "Underwriters review and approve — the human stays in control." },
    ],
  },
  {
    slug: "agentic-ops-automation",
    cls: "pv-2",
    thumb: "flow",
    sector: "Logistics software",
    title: "Agentic automation for ops & billing",
    summary:
      "Embedded an agent into an existing operations tool to automate invoicing and reporting — connected to their APIs, with approvals kept in human hands.",
    metric: "80%",
    metricLabel: "less manual ops work",
    overview:
      "A logistics platform's operations team was drowning in repetitive invoicing and reporting work spread across several internal tools. We added an AI agent inside their existing system that does the busywork and routes anything important to a human.",
    challenge:
      "Generating invoices and operational reports meant copying data between tools by hand — slow, error-prone, and impossible to scale as volume grew.",
    approach: [
      "Built an agent connected directly to the client's existing APIs and business rules",
      "Automated invoice and report generation end to end",
      "Required human approval on every money-moving action",
      "Added a full audit log so every automated step is traceable",
    ],
    results: [
      { value: "80%", label: "Less manual ops work" },
      { value: "Hours", label: "Saved every week" },
      { value: "100%", label: "Actions audit-logged" },
    ],
    stack: ["LangGraph", "AI Agents", "Node.js", "REST APIs", "Approvals"],
    shots: [
      { key: "automation", caption: "A visual workflow runs the invoicing and reporting steps automatically." },
      { key: "dashboard", caption: "Ops leaders track throughput and time saved at a glance." },
    ],
  },
  {
    slug: "clinical-document-assistant",
    cls: "pv-3",
    thumb: "dash",
    sector: "Healthcare platform",
    title: "Clinical document assistant",
    summary:
      "A RAG assistant that reads terms from any patient or contract document — running entirely inside the client's own HIPAA-aligned cloud account.",
    metric: "60%",
    metricLabel: "faster chart review",
    overview:
      "A healthcare software company needed to help clinicians pull key terms out of long documents — without any patient data ever leaving their environment. We built a retrieval assistant that runs entirely inside their own HIPAA-aligned AWS account.",
    challenge:
      "Clinicians spent too long reading dense patient and contract documents, and data-privacy rules meant no data could be sent to an external AI service.",
    approach: [
      "Deployed the full assistant inside the client's own HIPAA-aligned AWS account",
      "Permission-aware retrieval so users only see what they're allowed to",
      "Every answer grounded in the source document with citations",
      "Evaluated against real cases before going live",
    ],
    results: [
      { value: "60%", label: "Faster chart review" },
      { value: "0", label: "Data left their cloud" },
      { value: "100%", label: "Answers cite their source" },
    ],
    stack: ["RAG", "Vector DB", "AWS (HIPAA)", "Python", "Evaluations"],
    shots: [
      { key: "assistant", caption: "Clinicians ask in plain language; every answer cites its source document." },
      { key: "dashboard", caption: "Usage and review-time savings, all within their own cloud." },
    ],
  },
  {
    slug: "vision-product-tagging",
    cls: "pv-4",
    thumb: "vision",
    sector: "E-commerce platform",
    title: "Vision tagging in an existing catalog",
    summary:
      "Integrated a computer-vision service into a live product catalog to auto-tag and search images — processing millions of items without changing the UI.",
    metric: "98%",
    metricLabel: "tagging accuracy",
    overview:
      "An e-commerce platform had millions of product images that needed consistent tagging and better visual search. We added a computer-vision service to their existing catalog — invisibly, with zero change to the interface their merchants use.",
    challenge:
      "Manual product tagging couldn't keep up with catalog growth, and image search returned poor results, hurting discovery and sales.",
    approach: [
      "Integrated a vision tagging + image-search service into the live catalog",
      "Processed the existing backlog in batch, then tagged new items in real time",
      "Exposed results through the catalog's existing APIs — no UI rebuild",
      "Tuned and validated accuracy against the client's own taxonomy",
    ],
    results: [
      { value: "98%", label: "Tagging accuracy" },
      { value: "Millions", label: "Of images processed" },
      { value: "0", label: "UI changes required" },
    ],
    stack: ["Computer Vision", "Python", "Vector Search", "Batch + Realtime"],
    shots: [
      { key: "catalog", caption: "Every product auto-tagged by the vision model, inside the existing catalog." },
      { key: "dashboard", caption: "Coverage and accuracy tracked across millions of items." },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
