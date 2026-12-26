import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lemuel Oruma | Backend Developer & AI Automation",
  description: "Explore Lemuel Oruma's backend engineering, AI automation and software projects, including Auto Streak and Recipe API.",
  keywords: ["Lemuel Oruma", "Backend Developer", "AI Automation", "Node.js", "n8n", "TypeScript", "APIs"],
  openGraph: { title: "Lemuel Oruma — Backend Developer & AI Automation", description: "Dependable APIs, practical automations and AI-powered applications.", type: "website" },
  icons: { icon: "/portfolio-icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
