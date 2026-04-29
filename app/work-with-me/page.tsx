import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { flameSrc } from "@/lib/images";
import { BOOKING_URL, ENGAGEMENT_TIERS, SITE } from "@/data/content";

export const metadata: Metadata = {
  title: `Work With Me — ${SITE.name}`,
  description:
    "Three ways in. A free 30-minute intro call, a paid 60-minute working session, or a longer engagement combining project work and weekly sales coaching.",
};

export default function WorkWithMePage() {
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
            Three ways in. <em>Pick the one that fits your moment.</em>
          </h1>
          <p className="lede">
            Most founders start with the free 30. Some go straight to a working
            session. A few jump into an engagement. All three lead to the same
            place — figuring out if there's a fit, and what's worth doing first.
          </p>
        </section>

        <div className="divider" />

        <section className="page-section">
          <div className="section-label">Free</div>
          <h2>30-minute intro call.</h2>
          <p>
            A first conversation. We talk about your business, where you're
            stuck, and whether I'm the right person to help. No deck, no pitch,
            no qualifying-call vibes. This is the right starting point for
            almost everyone.
          </p>
          <div className="inline-cta">
            <div className="inline-cta-text">
              Bring your stuck-ness, leave with a sharper read on the problem.
            </div>
            <a
              href={BOOKING_URL}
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
          <div className="section-label">Paid session — $300</div>
          <h2>60-minute working session.</h2>
          <p>
            For founders with a specific problem who want focused working time
            on it without a bigger commitment.
          </p>
          <p>
            <strong>Examples:</strong> pressure-test a positioning hypothesis,
            work the messaging on a critical outbound campaign, prep for a key
            prospect meeting, debrief a deal that just died.
          </p>
          <p>
            Pay on the site, book on the calendar. Stripe checkout, immediate
            confirmation.
          </p>
          <div className="inline-cta">
            <div className="inline-cta-text">
              All sixty minutes on your problem. Same approach, no overhead.
            </div>
            <a
              href={ENGAGEMENT_TIERS.workingSession.url}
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
          <div className="section-label">Engagements</div>
          <h2>Project work, weekly coaching, or both.</h2>
          <p>
            Two modes, often combined:
          </p>

          <div className="long-block">
            <div className="long-block-number">A</div>
            <div className="long-block-content">
              <h3>Project work</h3>
              <p>
                Validation, Power Positioning, ICP &amp; Signals, Demand Gen
                design, AI-augmented outreach. Scoped deliverables, fixed
                timeline (typically 4–12 weeks per phase).
              </p>
              <p>
                <strong>Pricing depends on scope</strong> — let's talk.
              </p>
            </div>
          </div>

          <div className="long-block">
            <div className="long-block-number">B</div>
            <div className="long-block-content">
              <h3>Weekly sales coaching</h3>
              <p>
                I act as your fractional sales manager. Weekly pipeline review,
                forecast, activities, deal coaching.
              </p>
              <p>
                <strong>$1,200/month, month-to-month.</strong> No long-term
                contract. Cancel anytime.
              </p>
            </div>
          </div>

          <p style={{ marginTop: 28 }}>
            Most engagements start with project work to build the foundation,
            then transition to weekly coaching as the team starts running the
            motion themselves.
          </p>

          <div className="inline-cta">
            <div className="inline-cta-text">
              Engagements always start with a free 30 to scope the work.
            </div>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-primary-cta"
              style={{ marginTop: 0 }}
            >
              Start the conversation <span aria-hidden>→</span>
            </a>
          </div>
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
            href={BOOKING_URL}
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
