"use client";

import Image from "next/image";
import Link from "next/link";
import { flameSrc } from "@/lib/images";
import { SITE } from "@/data/content";

const NAV_LINKS = [
  { href: "/method", label: "Method" },
  { href: "/power-positioning", label: "Power Positioning" },
  { href: "/work-with-me", label: "Work With Me" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
];

export default function Nav() {
  return (
    <nav>
      <Link href="/" className="nav-brand-link" aria-label={`${SITE.name} home`}>
        <Image
          src={flameSrc}
          alt=""
          width={28}
          height={36}
          className="nav-flame"
          priority
        />
        <span className="nav-wordmark">Sales Coach for Startups</span>
      </Link>

      <ul className="nav-links">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>

      <Link href="/contact" className="nav-cta">
        Book a free 30
      </Link>
    </nav>
  );
}
