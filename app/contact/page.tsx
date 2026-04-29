import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { flameSrc } from "@/lib/images";
import {
  BOOKING_DIRECT_URL,
  CONTACT_EMAIL,
  ENGAGEMENT_TIERS,
  SITE,
} from "@/data/content";

export const metadata: Metadata = {
  title: `Contact — ${SITE.name}`,
  description:
    "Get in touch with Glenn Donovan. Book a free 30-minute intro call, a paid 60-minute working session, or send a quick question.",
};

export default function ContactPage() {
  return (
    <>
      <Nav />

      <main>
        <section className="page-hero">
          <div className="flame-wrap">
            <Image
              src={flameSrc}
              alt=""
              width={80}
              height={104}
              priority
              className="flame-img"
            />
          </div>
          <h1>
            Let's <em>talk.</em>
          </h1>
          <p className="lede">
            The fastest way to reach me is to book a call. I read every
            request, no qualifying-call gauntlet on the other side.
          </p>
        </section>

        <div className="divider" />

        <section className="page-section">
          <div className="section-label">Free 30-minute intro call</div>
          <h2>The right starting point for almost everyone.</h2>
          <p>
            We talk about your business, where you're stuck, and whether I'm
            the right person to help. No deck, no pitch, no qualifying-call
            vibes.
          </p>
          <div className="inline-cta">
            <div className="inline-cta-text">
              Bring your stuck-ness, leave with a sharper read on the problem.
            </div>
            <a
              href={BOOKING_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-primary-cta"
              style={{ marginTop: 0 }}
            >
              Book a free 30 <span aria-hidden>→</span>
            </a>
          </div>
        </section>

        <div className="divider" />

        <section className="page-section">
          <div className="section-label">Got a specific problem already?</div>
          <h2>Book a paid working session instead.</h2>
          <p>
            For founders with a specific problem who want focused working time
            on it without a bigger commitment.{" "}
            <strong>{ENGAGEMENT_TIERS.workingSession.price}</strong>, sixty
            minutes, all of it on your problem.
          </p>
          <div className="inline-cta">
            <div className="inline-cta-text">
              Pressure-test positioning. Prep for a deal. Debrief one that
              died. Anything specific.
            </div>
            <a
              href={BOOKING_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-primary-cta"
              style={{ marginTop: 0 }}
            >
              Book a working session <span aria-hidden>→</span>
            </a>
          </div>
        </section>

        <div className="divider" />

        <section className="page-section">
          <div className="section-label">Engagement inquiry</div>
          <h2>Looking at a longer engagement?</h2>
          <p>
            Project work, weekly coaching, or both — start with a free 30. We
            scope the work in that conversation rather than over email.
          </p>
          <p>
            <Link href="/work-with-me">
              See how engagements work →
            </Link>
          </p>
        </section>

        <div className="divider" />

        <section className="page-section">
          <div className="section-label">Or just send me a note</div>
          <h2>Email works too.</h2>
          <p>
            If a calendar feels heavy for what you want to ask, just write me
            directly at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. I read
            every email myself and reply within a day or two.
          </p>
        </section>

        <div className="divider" />

        <section className="final-cta">
          <h2>
            One free 30. <span className="flame-text">No pressure.</span>
          </h2>
          <p className="sub">
            If there's a fit, we'll find it. If there isn't, I'll tell you who
            else might help.
          </p>
          <a
            href={BOOKING_DIRECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="final-cta-btn"
          >
            Book your free 30 <span aria-hidden>→</span>
          </a>
        </section>
      </main>

      <Footer />
    </>
  );
}
