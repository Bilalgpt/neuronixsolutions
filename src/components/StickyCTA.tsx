import { IconArrow } from "./icons";

// Mobile-only bar pinned to the bottom (hidden on desktop via CSS).
export default function StickyCTA() {
  return (
    <div className="sticky-cta">
      <div className="sticky-cta-text">
        <strong>Ready to add AI?</strong>
        <span>Free review, no obligation.</span>
      </div>
      <a href="#contact" className="btn btn-primary sticky-cta-btn">
        Book a call <IconArrow size={16} />
      </a>
    </div>
  );
}
