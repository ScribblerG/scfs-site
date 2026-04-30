"use client";

import { useState, useEffect } from "react";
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
  const [open, setOpen] = useState(false);

  // Close drawer if user resizes from mobile to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900 && open) setOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [open]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav>
        <Link
          href="/"
          className="nav-brand-link"
          aria-label={`${SITE.name} home`}
          onClick={() => setOpen(false)}
        >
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

        <Link href="/contact" className="nav-cta nav-cta-desktop">
          Book a free 30
        </Link>

        <button
          type="button"
          className="nav-hamburger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className={`hamburger-bar ${open ? "open" : ""}`} />
          <span className={`hamburger-bar ${open ? "open" : ""}`} />
          <span className={`hamburger-bar ${open ? "open" : ""}`} />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`mobile-drawer ${open ? "open" : ""}`}
        role="dialog"
        aria-hidden={!open}
      >
        <ul className="mobile-drawer-links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/contact"
          className="mobile-drawer-cta"
          onClick={() => setOpen(false)}
        >
          Book a free 30 →
        </Link>
      </div>
    </>
  );
}
