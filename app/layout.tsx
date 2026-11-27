import type { Metadata } from "next";
import Link from "next/link";
import { Geist } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SkipLink } from "@/components/skip-link";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "GRAY MÜN — Stay on your terms.", template: "%s | GRAY MÜN" },
  description: "A fictional premium hotel concept. Thoughtful rooms, considered spaces and effortless hospitality. No real bookings or payments.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.variable}>
      <body>
        <SkipLink />
        <SiteHeader />
        {children}
        <footer className="site-footer page-width">
          <Link className="wordmark" href="/" aria-label="GRAY MÜN home">GRAY MÜN</Link>
          <nav className="footer-nav" aria-label="Information pages">
            {["About", "Contact", "FAQ", "Privacy", "Terms"].map((label) => (
              <Link key={label} href={`/${label.toLowerCase()}`}>{label}</Link>
            ))}
          </nav>
          <p>Fictional hotel. Portfolio concept.<br />No real bookings or payments.</p>
        </footer>
      </body>
    </html>
  );
}
