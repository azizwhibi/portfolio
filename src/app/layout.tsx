import type { Metadata } from "next";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { ThemeScript } from "@/components/ui/ThemeScript";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aziz Ouhibi | Agentic AI & Software Quality Engineer",
  description:
    "Portfolio of Aziz Ouhibi, a software engineering student at ESPRIT specializing in Agentic AI, LLM & RAG workflows, AIOps, automated code validation, and AI-powered full-stack & mobile engineering.",
  openGraph: {
    title: "Aziz Ouhibi — Agentic AI & Software Engineering Portfolio",
    description:
      "Discover Aziz Ouhibi's work in Agentic AI automation, AIOps, LLM integrations, automated code validation, and AI-powered software systems.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aziz Ouhibi — Agentic AI & Software Engineering Portfolio",
    description:
      "Discover Aziz Ouhibi's work in Agentic AI automation, AIOps, LLM integrations, automated code validation, and AI-powered software systems.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${interTight.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
