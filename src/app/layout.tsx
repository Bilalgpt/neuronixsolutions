import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import RevealRoot from "@/components/RevealRoot";
import StickyCTA from "@/components/StickyCTA";
import ChatWidget from "@/components/ChatWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const siteUrl = "https://neuronixsolutions.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Neuronix Solutions — AI Integration for Production Software",
    template: "%s | Neuronix Solutions",
  },
  description:
    "Neuronix Solutions adds production-grade AI to the software you already run — in your cloud, under your brand, without disrupting live users. AI integration, agents, RAG assistants, and LLM connectors.",
  keywords: [
    "AI development",
    "machine learning",
    "software development",
    "LLM integration",
    "automation",
    "data engineering",
    "Neuronix Solutions",
  ],
  openGraph: {
    title: "Neuronix Solutions — AI Integration for Production Software",
    description:
      "Add production-grade AI to the software you already run — in your cloud, under your brand, without disrupting live users.",
    url: siteUrl,
    siteName: "Neuronix Solutions",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Neuronix Solutions — Add AI to the software you already run" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Neuronix Solutions — AI Integration for Production Software",
    description:
      "Add production-grade AI to the software you already run — in your cloud, under your brand, without disrupting live users.",
    images: ["/og.png"],
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#05060f",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Neuronix Solutions",
  url: siteUrl,
  logo: `${siteUrl}/icon-512.png`,
  image: `${siteUrl}/og.png`,
  description:
    "AI integration studio. We add production-grade AI to the software you already run — in your cloud, under your brand.",
  email: "bilalafzal@neuronixsolutions.com",
  founder: { "@type": "Person", name: "Muhammad Bilal" },
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "25-26 Iqbal Block Commercial, Bahria Town",
      addressLocality: "Lahore",
      addressCountry: "PK",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "202 Kazam Building, Hor Al Anz East",
      addressLocality: "Dubai",
      postalCode: "444695",
      addressCountry: "AE",
    },
  ],
  areaServed: "Worldwide",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <StickyCTA />
        <ChatWidget />
        <RevealRoot />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
