import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { USER_PROFILE } from "@/data/portfolioData";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#06060a",
};

export const metadata: Metadata = {
  metadataBase: new URL(USER_PROFILE.portfolio),
  title: `${USER_PROFILE.name} | ${USER_PROFILE.title} — Generative AI & LLM Applications`,
  description: `${USER_PROFILE.name} — ${USER_PROFILE.tagline}. ${USER_PROFILE.summary[0]}`,
  icons: {
    icon: "/assets/suit-photo.jpg",
    shortcut: "/assets/suit-photo.jpg",
    apple: "/assets/suit-photo.jpg",
  },
  keywords: [
    "AI Developer",
    "Generative AI",
    "LLM Applications",
    "LangChain",
    "LangGraph",
    "FastAPI",
    "Python",
    "AWS EC2",
    "Accounting Automation",
    "Sales Forecasting",
    "TallyPrime Integration",
    "Omprakash Dwivedi",
  ],
  authors: [{ name: USER_PROFILE.name }],
  openGraph: {
    title: `${USER_PROFILE.name} | ${USER_PROFILE.title}`,
    description: USER_PROFILE.headline,
    url: USER_PROFILE.portfolio,
    type: "website",
    locale: "en_US",
    images: [{ url: "/assets/suit-photo.jpg" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${sans.variable} ${display.variable} ${mono.variable}`}>
      <body className="noise bg-ink-950 font-sans text-zinc-200 antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
