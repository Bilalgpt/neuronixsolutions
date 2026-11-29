export function Logo({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2 3 7v10l9 5 9-5V7l-9-5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        opacity="0.35"
      />
      <circle cx="12" cy="12" r="2.3" fill="currentColor" />
      <circle cx="7" cy="8.5" r="1.3" fill="currentColor" />
      <circle cx="17" cy="8.5" r="1.3" fill="currentColor" />
      <circle cx="7" cy="15.5" r="1.3" fill="currentColor" />
      <circle cx="17" cy="15.5" r="1.3" fill="currentColor" />
      <path
        d="M12 12 7 8.5M12 12l5-3.5M12 12l-5 3.5M12 12l5 3.5"
        stroke="currentColor"
        strokeWidth="1.1"
        opacity="0.8"
      />
    </svg>
  );
}

type IconProps = { size?: number };
const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export const IconBrain = ({ size = 24 }: IconProps) => (
  <svg {...base(size)} aria-hidden>
    <path d="M9.5 4a2.5 2.5 0 0 0-2.5 2.5A2.5 2.5 0 0 0 5 9a2.5 2.5 0 0 0 1 2 2.5 2.5 0 0 0-1 2 2.5 2.5 0 0 0 2 2.45A2.5 2.5 0 0 0 9.5 20a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Z" />
    <path d="M14.5 4A2.5 2.5 0 0 1 17 6.5 2.5 2.5 0 0 1 19 9a2.5 2.5 0 0 1-1 2 2.5 2.5 0 0 1 1 2 2.5 2.5 0 0 1-2 2.45A2.5 2.5 0 0 1 14.5 20a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
  </svg>
);

export const IconCode = ({ size = 24 }: IconProps) => (
  <svg {...base(size)} aria-hidden>
    <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
  </svg>
);

export const IconChart = ({ size = 24 }: IconProps) => (
  <svg {...base(size)} aria-hidden>
    <path d="M3 3v18h18" />
    <path d="m7 15 3-4 3 2 4-6" />
  </svg>
);

export const IconBolt = ({ size = 24 }: IconProps) => (
  <svg {...base(size)} aria-hidden>
    <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
  </svg>
);

export const IconCloud = ({ size = 24 }: IconProps) => (
  <svg {...base(size)} aria-hidden>
    <path d="M17.5 19a4.5 4.5 0 0 0 .5-8.97A6 6 0 0 0 6.34 9.4 4 4 0 0 0 7 17.3" />
    <path d="M8 16h9" />
  </svg>
);

export const IconSparkle = ({ size = 24 }: IconProps) => (
  <svg {...base(size)} aria-hidden>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
  </svg>
);

export const IconCheck = ({ size = 15 }: IconProps) => (
  <svg {...base(size)} aria-hidden>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const IconMail = ({ size = 20 }: IconProps) => (
  <svg {...base(size)} aria-hidden>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m2 7 10 6 10-6" />
  </svg>
);

export const IconPhone = ({ size = 20 }: IconProps) => (
  <svg {...base(size)} aria-hidden>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.5a16 16 0 0 0 6 6l1.1-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z" />
  </svg>
);

export const IconPin = ({ size = 20 }: IconProps) => (
  <svg {...base(size)} aria-hidden>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const IconArrow = ({ size = 18 }: IconProps) => (
  <svg {...base(size)} aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const IconMenu = ({ size = 22 }: IconProps) => (
  <svg {...base(size)} aria-hidden>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
);

export const IconClose = ({ size = 22 }: IconProps) => (
  <svg {...base(size)} aria-hidden>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
