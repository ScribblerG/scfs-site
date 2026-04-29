"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { flameSrc } from "@/lib/images";
import {
  HERO,
  CREDIBILITY_LEDE,
  PHASES,
  ENGAGEMENT_TIERS,
  RELATED,
  BOOKING_URL,
} from "@/data/content";

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);

  // Scroll-reveal: each .reveal element fades up the first time it enters view.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reveals = root.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef}>
      <Nav />

      <main>
        {/* ─── 1. HERO ─── */}
        <section className="hero">
          <div className="flame-wrap">
            <Image
              src={flameSrc}
              alt="Sales Coach for Startups"
              width={120}
              height={156}
              priority
              className="flame-img"
            />
          </div>

          <h1 className="hero-headline">
            {HERO.headlineLine1}
            <br />
            <span className="flame-text">{HERO.headlineLine2}</span>
          </h1>

          <p className="hero-subhead-tier2">{HERO.subhead}</p>

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-primary-cta"
          >
            Book a free 30 <span aria-hidden>→</span>
          </a>
          <p className="hero-cta-note">
            Free. Thirty minutes. We'll see if there's a fit.
          </p>
        </section>

        <div className="divider" />

        {/* ─── 2. THE PROBLEM ─── */}
        <section className="problem">
          <div className="section-label reveal">Sound familiar</div>
          <div className="problem-statements">
            <div className="problem-line reveal reveal-delay-1">
              You shipped the product. It works. People who try it like it.
            </div>
            <div className="problem-line reveal reveal-delay-1">
              You may or may not have customers. Some real, some friendlies.
            </div>
            <div className="problem-line reveal reveal-delay-2">
              You've sent a hundred cold emails. Maybe a thousand.
            </div>
            <div className="problem-line reveal reveal-delay-2">
              You've tried LinkedIn, you've tried events, you've tried writing.
            </div>
            <div className="problem-line reveal reveal-delay-3">
              The pipeline is still empty.
            </div>
          </div>

          <div
            className="reveal"
            style={{
              maxWidth: 820,
              margin: "48px auto 0",
              fontSize: 17,
              lineHeight: 1.75,
              color: "var(--xs-text-secondary)",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            <p style={{ marginBottom: 18 }}>
              You weren't taught this part. You were taught how to build. The
              selling part was supposed to come naturally, or you were going to
              hire someone, or AI would handle it. None of those have worked.
            </p>
            <p>
              It's not that you're bad at sales. You haven't been shown what
              good looks like. And you can't learn this from an article or a
              Reddit post or a seminar. Just like building product, it takes
              hard-won experience.
            </p>
          </div>
        </section>

        <div className="divider" />

        {/* ─── 3. WHY I CAN HELP ─── */}
        <section className="credibility">
          <div className="section-label reveal">Who you're talking to</div>
          <h2 className="credibility-lede reveal">{CREDIBILITY_LEDE}</h2>
          <div className="credibility-body">
            <p className="reveal reveal-delay-1">
              I sold B2B technology for three decades — middleware, automation,
              complex apps, financial services platforms — to anchor enterprise
              customers and to early-stage startups looking for their first ten
              clients. I've been the first salesperson, the sales manager, the
              Director, the rebuild guy when the motion broke.
            </p>
            <p className="reveal reveal-delay-2">
              Eighteen months ago I decided I wanted to build my own product.
              So I taught myself to ship code with AI tools. Four versions
              didn't cut it. The fifth —{" "}
              <a href={RELATED.xscribe} target="_blank" rel="noopener noreferrer">
                XScribe AI
              </a>{" "}
              — is live. I now know what it takes to build a product and ship
              it.
            </p>
            <p className="reveal reveal-delay-3">
              That combination is rare. Most coaches who talk to technical
              founders are either career salespeople who've never built, or
              one-time founders who exited and now teach. I'm a career seller
              who learned your world.
            </p>
          </div>
        </section>

        <div className="divider" />

        {/* ─── 4. HOW I WORK — THE FIVE PHASES ─── */}
        <section className="features-section">
          <div className="features-header">
            <div className="section-label reveal">The method</div>
            <h2 className="reveal">How I work with you.</h2>
            <p className="method-tagline reveal">
              Five phases, in order. Real work — not workshops.
            </p>
          </div>

          <div className="features-grid">
            {PHASES.map((phase, i) => (
              <div
                key={phase.number}
                className={`feature-card reveal reveal-delay-${(i % 3) + 1}`}
              >
                <div className="feature-number">{phase.number}</div>
                <div className="feature-title">{phase.title}</div>
                <div className="feature-desc">{phase.short}</div>
              </div>
            ))}
          </div>

          <div className="method-link-row reveal">
            <Link href="/method" className="method-link">
              See the full method →
            </Link>
          </div>
        </section>

        <div className="divider" />

        {/* ─── 5. POWER POSITIONING TEASER ─── */}
        <section className="mechanism-outer">
          <div className="mechanism">
            <div className="mechanism-text reveal">
              <div className="section-label">The methodology</div>
              <h2 className="maxim">
                To Be Better,{" "}
                <span className="gradient">You Must First Be Different.</span>
              </h2>
              <p>
                That's the maxim of Power Positioning — a B2B sales positioning
                method I've built on an old GE marketing technique and refined
                over two decades of working real revenue problems.
              </p>
              <p>
                It's a narrative about the pain you address that, if accepted by
                the client, means they could never buy from another vendor. It
                puts competitors on defense by framing the problem you solve as
                best addressed by your product's strengths.
              </p>

              <div className="mechanism-quote">
                <p>
                  Most positioning exercises end in a Google Doc nobody reads.
                  Power Positioning ends in a sentence your sales team uses on
                  every call.
                </p>
              </div>

              <div style={{ marginTop: 32 }}>
                <Link href="/power-positioning" className="method-link">
                  How Power Positioning works →
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ─── 6. THREE WAYS IN ─── */}
        <section className="tiers-section">
          <div className="tiers-header">
            <div className="section-label reveal">Ways to start</div>
            <h2 className="reveal">Three ways in.</h2>
          </div>

          <div className="tiers-grid">
            <div className="tier-card reveal reveal-delay-1">
              <div className="tier-label">Free</div>
              <div className="tier-title">{ENGAGEMENT_TIERS.intro.label}</div>
              <p className="tier-desc">{ENGAGEMENT_TIERS.intro.description}</p>
              <a
                href={ENGAGEMENT_TIERS.intro.url}
                target="_blank"
                rel="noopener noreferrer"
                className="tier-cta"
              >
                {ENGAGEMENT_TIERS.intro.cta} →
              </a>
            </div>

            <div className="tier-card reveal reveal-delay-2">
              <div className="tier-label">Paid session</div>
              <div className="tier-title">
                {ENGAGEMENT_TIERS.workingSession.label}
              </div>
              <div className="tier-price">
                {ENGAGEMENT_TIERS.workingSession.price}
              </div>
              <p className="tier-desc">
                {ENGAGEMENT_TIERS.workingSession.description}
              </p>
              <a
                href={ENGAGEMENT_TIERS.workingSession.url}
                target="_blank"
                rel="noopener noreferrer"
                className="tier-cta"
              >
                {ENGAGEMENT_TIERS.workingSession.cta} →
              </a>
            </div>

            <div className="tier-card reveal reveal-delay-3">
              <div className="tier-label">Engagement</div>
              <div className="tier-title">
                {ENGAGEMENT_TIERS.engagement.label}
              </div>
              <p className="tier-desc">
                {ENGAGEMENT_TIERS.engagement.description}
              </p>
              <Link href={ENGAGEMENT_TIERS.engagement.url} className="tier-cta">
                {ENGAGEMENT_TIERS.engagement.cta} →
              </Link>
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ─── 7. WHO THIS IS FOR ─── */}
        <section className="who-section">
          <div className="section-label reveal">Good fits</div>
          <h2 className="reveal">Who this is for.</h2>
          <p className="reveal reveal-delay-1">
            You're a first-time founder. Probably technical. You've shipped the
            product or you're days from shipping. You've got{" "}
            <strong>early customers but no repeatable way to get more.</strong>{" "}
            You want a sales partner who's done this for a living, not a coach
            who read a book about it.
          </p>
          <p className="reveal reveal-delay-2">
            If you're a small SaaS company with traction, looking to move
            upmarket from SMB into enterprise — different motion, different
            deals, different process — that's also work I do. Reach out and
            we'll figure out if it's a fit.
          </p>
        </section>

        <div className="divider" />

        {/* ─── 8. FINAL CTA ─── */}
        <section className="final-cta">
          <div className="flame-wrap reveal" style={{ marginBottom: 36 }}>
            <Image
              src={flameSrc}
              alt=""
              width={96}
              height={124}
              className="flame-img"
              style={{ height: 124 }}
            />
          </div>
          <h2 className="reveal">
            One free 30-minute call.{" "}
            <span className="flame-text">We see if there's a fit.</span>
          </h2>
          <p className="sub reveal">
            If there isn't a fit, I'll tell you. If there is, we'll talk about
            the next step. No deck, no pitch.
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="final-cta-btn reveal"
          >
            Book your free 30 <span aria-hidden>→</span>
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
