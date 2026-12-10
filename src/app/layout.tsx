import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aziz Ouhibi | Agentic AI & Software Quality Engineer",
  description: "Portfolio of Aziz Ouhibi, a software engineering student at ESPRIT specializing in Agentic AI, LLM & RAG workflows, AIOps, automated code validation, and AI-powered full-stack & mobile engineering.",
  openGraph: {
    title: "Aziz Ouhibi — Agentic AI & Software Engineering Portfolio",
    description: "Discover Aziz Ouhibi's work in Agentic AI automation, AIOps, LLM integrations, automated code validation, and AI-powered software systems.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aziz Ouhibi — Agentic AI & Software Engineering Portfolio",
    description: "Discover Aziz Ouhibi's work in Agentic AI automation, AIOps, LLM integrations, automated code validation, and AI-powered software systems.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
