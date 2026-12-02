import Link from "next/link";
import { Logo, IconArrow } from "@/components/icons";

export default function NotFound() {
  return (
    <main id="main" className="notfound">
      <div className="container notfound-inner">
        <span className="brand-mark notfound-mark">
          <Logo size={26} />
        </span>
        <div className="notfound-code gradient-text">404</div>
        <h1>This page wandered off</h1>
        <p>
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s
          get you back on track.
        </p>
        <div className="notfound-actions">
          <Link href="/" className="btn btn-primary">
            Back to home <IconArrow size={17} />
          </Link>
          <Link href="/#work" className="btn btn-ghost">
            See our work
          </Link>
        </div>
      </div>
    </main>
  );
}
