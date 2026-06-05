import type { Metadata } from "next";
import { DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", weight: ["300","400","500","600","700"] });
const dmMono = DM_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["300","400","500"] });

export const metadata: Metadata = {
  title: "NEXUS — AI Business Process Automation",
  description: "AI-powered document processing, extraction, and workflow automation platform.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmMono.variable} h-full`}>
      <body className="h-full antialiased">{children}</body>
    </html>
  );
}
