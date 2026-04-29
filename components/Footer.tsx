import Link from "next/link";
import { SITE, RELATED } from "@/data/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-brand">
          <strong>{SITE.name}</strong>
          <span className="footer-tagline">By Glenn Donovan</span>
        </div>

        <div className="footer-links">
          <Link href="/method">Method</Link>
          <Link href="/power-positioning">Power Positioning</Link>
          <Link href="/work-with-me">Work With Me</Link>
          <Link href="/about">About</Link>
          <Link href="/insights">Insights</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="footer-related">
          <Link href="/financial-services">Financial Services</Link>
          <a href={RELATED.xscribe} target="_blank" rel="noopener noreferrer">
            XScribe AI
          </a>
        </div>

        <div className="footer-copyright">
          © {year} Sales Coach for Startups. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
