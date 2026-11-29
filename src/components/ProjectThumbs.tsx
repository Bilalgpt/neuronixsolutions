// On-brand SVG mockup thumbnails for the portfolio projects.
// Brand colors: cyan #22d3ee, violet #a855f7, blue #3b82f6, text #eef0ff.

type ThumbProps = { className?: string };

const svgBase = {
  viewBox: "0 0 400 190",
  preserveAspectRatio: "xMidYMid slice" as const,
  role: "img",
  "aria-hidden": true,
};

// 1. AI Assistant — chat window with message bubbles
export const ThumbChat = ({ className }: ThumbProps) => (
  <svg {...svgBase} className={className}>
    <rect x="70" y="26" width="260" height="138" rx="12" fill="#0e1122" stroke="rgba(255,255,255,0.12)" />
    <circle cx="86" cy="42" r="3.5" fill="#22d3ee" />
    <circle cx="98" cy="42" r="3.5" fill="#a855f7" />
    <circle cx="110" cy="42" r="3.5" fill="rgba(255,255,255,0.25)" />
    <line x1="70" y1="54" x2="330" y2="54" stroke="rgba(255,255,255,0.1)" />
    {/* incoming bubble */}
    <rect x="86" y="66" width="130" height="18" rx="9" fill="rgba(255,255,255,0.08)" />
    <rect x="86" y="90" width="92" height="14" rx="7" fill="rgba(255,255,255,0.06)" />
    {/* outgoing bubble (gradient) */}
    <rect x="206" y="116" width="108" height="30" rx="10" fill="url(#chatGrad)" />
    <rect x="218" y="124" width="84" height="6" rx="3" fill="rgba(4,6,15,0.55)" />
    <rect x="218" y="134" width="60" height="6" rx="3" fill="rgba(4,6,15,0.4)" />
    <defs>
      <linearGradient id="chatGrad" x1="206" y1="116" x2="314" y2="146" gradientUnits="userSpaceOnUse">
        <stop stopColor="#22d3ee" />
        <stop offset="1" stopColor="#a855f7" />
      </linearGradient>
    </defs>
  </svg>
);

// 2. Automation — connected workflow nodes
export const ThumbFlow = ({ className }: ThumbProps) => (
  <svg {...svgBase} className={className}>
    {/* connectors */}
    <path d="M118 95 H176" stroke="#3b82f6" strokeWidth="2" fill="none" />
    <path d="M224 95 H282" stroke="#a855f7" strokeWidth="2" fill="none" />
    <path d="M200 76 V54 H118 V78" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" fill="none" />
    {/* nodes */}
    <g>
      <rect x="78" y="76" width="40" height="38" rx="9" fill="#0e1122" stroke="#22d3ee" strokeWidth="1.5" />
      <rect x="86" y="88" width="24" height="4" rx="2" fill="#22d3ee" />
      <rect x="86" y="97" width="16" height="4" rx="2" fill="rgba(255,255,255,0.3)" />
    </g>
    <g>
      <rect x="176" y="72" width="48" height="46" rx="10" fill="#12152b" stroke="#a855f7" strokeWidth="1.5" />
      <circle cx="200" cy="95" r="11" fill="none" stroke="#a855f7" strokeWidth="2" />
      <path d="M196 95 l3 3 l6 -7" stroke="#22d3ee" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <g>
      <rect x="282" y="76" width="40" height="38" rx="9" fill="#0e1122" stroke="#3b82f6" strokeWidth="1.5" />
      <rect x="290" y="88" width="24" height="4" rx="2" fill="#3b82f6" />
      <rect x="290" y="97" width="16" height="4" rx="2" fill="rgba(255,255,255,0.3)" />
    </g>
    <circle cx="118" cy="54" r="4" fill="#22d3ee" />
  </svg>
);

// 3. Data & Analytics — dashboard with bars and a trend line
export const ThumbDash = ({ className }: ThumbProps) => (
  <svg {...svgBase} className={className}>
    <rect x="58" y="34" width="284" height="122" rx="12" fill="#0e1122" stroke="rgba(255,255,255,0.12)" />
    {/* bars */}
    <rect x="76" y="104" width="16" height="34" rx="3" fill="rgba(34,211,238,0.5)" />
    <rect x="100" y="86" width="16" height="52" rx="3" fill="rgba(34,211,238,0.7)" />
    <rect x="124" y="96" width="16" height="42" rx="3" fill="rgba(168,85,247,0.6)" />
    <rect x="148" y="72" width="16" height="66" rx="3" fill="#a855f7" />
    {/* trend line panel */}
    <polyline points="196,120 220,104 244,112 268,86 292,96 318,70" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="318" cy="70" r="3.5" fill="#22d3ee" />
    {/* kpi row */}
    <rect x="76" y="48" width="40" height="8" rx="4" fill="rgba(255,255,255,0.18)" />
    <rect x="196" y="48" width="56" height="8" rx="4" fill="rgba(255,255,255,0.12)" />
    <line x1="182" y1="44" x2="182" y2="146" stroke="rgba(255,255,255,0.08)" />
  </svg>
);

// 4. Vision — image grid with detection boxes + tags
export const ThumbVision = ({ className }: ThumbProps) => (
  <svg {...svgBase} className={className}>
    {[0, 1, 2].map((c) =>
      [0, 1].map((r) => (
        <rect
          key={`${c}-${r}`}
          x={92 + c * 76}
          y={46 + r * 54}
          width="64"
          height="42"
          rx="7"
          fill="#12152b"
          stroke="rgba(255,255,255,0.1)"
        />
      ))
    )}
    {/* detection boxes */}
    <rect x="98" y="52" width="34" height="30" rx="4" fill="none" stroke="#22d3ee" strokeWidth="2" />
    <rect x="98" y="46" width="22" height="9" rx="2" fill="#22d3ee" />
    <rect x="250" y="56" width="40" height="24" rx="4" fill="none" stroke="#a855f7" strokeWidth="2" />
    <rect x="250" y="50" width="22" height="9" rx="2" fill="#a855f7" />
    <rect x="178" y="108" width="30" height="28" rx="4" fill="none" stroke="#3b82f6" strokeWidth="2" />
    <rect x="178" y="102" width="22" height="9" rx="2" fill="#3b82f6" />
  </svg>
);

export const thumbs = {
  chat: ThumbChat,
  flow: ThumbFlow,
  dash: ThumbDash,
  vision: ThumbVision,
} as const;

export type ThumbKey = keyof typeof thumbs;
