import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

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
  },
  twitter: {
    card: "summary_large_image",
    title: "Neuronix Solutions — AI Integration for Production Software",
    description:
      "Add production-grade AI to the software you already run — in your cloud, under your brand, without disrupting live users.",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
