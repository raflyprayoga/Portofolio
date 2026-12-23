import type { Metadata } from "next";
import "./globals.css";
import "./portrait-motion.css";
import "./home-actions.css";
import "./watermark.css";
import "./profile.css";
import "./glass.css";
import "./skills.css";
import "./skills-marquee.css";
import "./projects.css";
import "./achievements.css";
import "./contact.css";
import "./intro.css";
import "./section-reveal.css";

export const metadata: Metadata = {
  title: "Rafly — Portfolio",
  description: "Portfolio Rafly, creative developer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=stardom@400&display=swap" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
