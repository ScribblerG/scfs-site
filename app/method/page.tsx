import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { flameSrc } from "@/lib/images";
import { BOOKING_URL, SITE } from "@/data/content";

export const metadata: Metadata = {
  title: `The Method — ${SITE.name}`,
  description:
    "Five phases, in order. From validation and Power Positioning through ICP and signals, demand generation, AI-augmented outreach, and weekly sales coaching.",
};

export default function MethodPage() {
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
            The five phases. <em>In order.</em>
          </h1>
          <p className="lede">
            GTM is one continuous arc. Validation feeds positioning.
            Positioning feeds ICP. ICP feeds messaging. Messaging feeds demand
            gen. Demand gen feeds pipeline. Pipeline feeds the weekly review.
            Most consultants own one piece. I work the whole arc.
          </p>
        </section>

        <div className="divider" />

        <section className="page-section">
          <div className="section-label">The five phases</div>

          <div className="long-block">
            <div className="long-block-number">01</div>
            <div className="long-block-content">
              <h3>Validation &amp; Power Positioning</h3>
              <p>
                Market validation done with real prospect conversations, not
                surveys. Competitive analysis the way it should be done —
                including the status quo as the #1 alternative. Power
                Positioning applied to your business. Output: a position you
                can defend in any room, plus the messaging that flows from it.
              </p>
              <p>
                <Link href="/power-positioning">
                  Deep dive on Power Positioning →
                </Link>
              </p>
              <div className="long-block-meta">
                <span>
                  <strong>Output:</strong>defensible position + message hierarchy
                </span>
                <span>
                  <strong>Time:</strong>2–4 weeks
                </span>
              </div>
            </div>
          </div>

          <div className="long-block">
            <div className="long-block-number">02</div>
            <div className="long-block-content">
              <h3>ICP &amp; Signals</h3>
              <p>
                ICP comes from positioning, not the other way around. We
                define the firmographics of the company. Which industries, and
                why for each. The triggers in their business that move them
                into a buy cycle for your product. The external signals —
                about the company and the people — that we can observe and
                harvest to know they're a higher-than-average probability
                target.
              </p>
              <div className="long-block-meta">
                <span>
                  <strong>Output:</strong>defined TAM and SOM
                </span>
                <span>
                  <strong>Time:</strong>2–3 weeks
                </span>
              </div>
            </div>
          </div>

          <div className="long-block">
            <div className="long-block-number">03</div>
            <div className="long-block-content">
              <h3>Demand generation</h3>
              <p>
                Channel-fit thinking — you don't need every channel. Outbound
                email and phone, done well. Live prospecting: shows, meetups,
                and a few channels I'll cover when we talk. In today's
                email-and-dialing-saturated environment, you have to scale
                these efforts and get creative.
              </p>
              <div className="long-block-meta">
                <span>
                  <strong>Output:</strong>demand gen plan that fits your team
                </span>
                <span>
                  <strong>Time:</strong>3–4 weeks
                </span>
              </div>
            </div>
          </div>

          <div className="long-block">
            <div className="long-block-number">04</div>
            <div className="long-block-content">
              <h3>AI-augmented outreach</h3>
              <p>
                Why personalization at scale used to mean spam, and what
                changed. Claude Cowork as the production engine — an agentic
                platform to operationalize everything we've learned about the
                ICP, the SOM, the signals, and the value proposition. We
                generate highly relevant target prospects and superbly
                customized outreach.
              </p>
              <div className="long-block-meta">
                <span>
                  <strong>Output:</strong>AI-augmented outreach motion your team can run
                </span>
                <span>
                  <strong>Time:</strong>built into Phase 3 or standalone
                </span>
              </div>
            </div>
          </div>

          <div className="long-block">
            <div className="long-block-number">05</div>
            <div className="long-block-content">
              <h3>Weekly sales coaching</h3>
              <p>
                The planning session that turns the plan into a 90-day
                operating cadence. The weekly review: pipeline, activities,
                forecast, deal coaching. What I'm doing: acting as fractional
                sales manager until you hire one.
              </p>
              <div className="long-block-meta">
                <span>
                  <strong>Format:</strong>ongoing, month-to-month
                </span>
                <span>
                  <strong>Price:</strong>$1,200/month
                </span>
              </div>
            </div>
          </div>
        </section>

        <div className="divider" />

        <section className="final-cta">
          <h2>
            Want to talk about{" "}
            <span className="flame-text">where you'd start?</span>
          </h2>
          <p className="sub">
            A free 30-minute call. No deck, no pitch. We see if there's a fit.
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
