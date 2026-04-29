import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { flameSrc } from "@/lib/images";
import { BOOKING_URL, SITE } from "@/data/content";

export const metadata: Metadata = {
  title: `Power Positioning — ${SITE.name}`,
  description:
    "Power Positioning is a B2B sales positioning method built on an old GE marketing technique, refined over twenty years. To Be Better, You Must First Be Different.",
};

export default function PowerPositioningPage() {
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
            To Be Better, <em>You Must First Be Different.</em>
          </h1>
          <p className="lede">
            The maxim of Power Positioning — a B2B sales positioning method
            built on an old GE marketing technique, refined over twenty years
            of real revenue work.
          </p>
        </section>

        <div className="divider" />

        <section className="page-section">
          <div className="section-label">What it is</div>
          <h2>A narrative your prospect can't escape.</h2>
          <p>
            Power Positioning is a narrative-building exercise about the
            problem(s) your product addresses for a customer. It frames the
            problem in your product's favor — in a way that's best addressed by
            your product's capabilities and strengths.
          </p>
          <p>
            If the prospect accepts your narrative, they can't comfortably buy
            from anyone else. <strong>That's the bar.</strong>
          </p>
        </section>

        <div className="divider" />

        <section className="page-section">
          <div className="section-label">Where it came from</div>
          <h2>Industrial roots, B2B SaaS application.</h2>
          <p>
            GE used it for industrial product marketing decades ago. The core
            insight has held up: positioning isn't about what you say about
            yourself. It's the position you occupy in the prospect's head
            relative to every alternative they're considering — including doing
            nothing.
          </p>
          <p>
            I picked it up early in my career, kept refining it, and it's the
            foundation under every engagement I run.
          </p>
        </section>

        <div className="divider" />

        <section className="page-section">
          <div className="section-label">Why it works</div>
          <h2>Buyer psychology, pre-loaded.</h2>
          <p>
            Buyers are always evaluating your product against their other
            choices. Power Positioning anticipates the psychology of choice and
            pre-loads your product to seem different and better from the outset.
          </p>
          <p>
            It's built for B2B sales, not B2B marketing. It outputs talk
            tracks, not positioning statements. It gets pressure-tested in
            actual deals, not workshops.{" "}
            <strong>
              And when it's working, it reframes the buyer's perception of the
              issues — and if you can reframe the issues, you drive the
              evaluation.
            </strong>
          </p>
        </section>

        <div className="divider" />

        <section className="page-section">
          <div className="section-label">The three pillars</div>
          <h2>How the work actually unfolds.</h2>

          <div className="long-block">
            <div className="long-block-number">01</div>
            <div className="long-block-content">
              <h3>The Customer Picture</h3>
              <p>
                Build the ideal customer in vivid detail through a brand ladder
                exercise. Who is your ideal customer? Why are they ideal? What
                is their world like? What other products do they use? What do
                they read? What pain do they feel related to the problem
                you're solving? What opportunity does your product present
                them? What kind of education do they have?
              </p>
              <p>
                The focusing question: <em>To whom, for what?</em> That's the
                question that must be answered.
              </p>
            </div>
          </div>

          <div className="long-block">
            <div className="long-block-number">02</div>
            <div className="long-block-content">
              <h3>The Competitive Field</h3>
              <p>
                An in-depth analysis of alternatives, substitutes, and direct
                competitors — and how they message to the market. Most products
                in a given space have similar or even identical messaging.
                Knowing exactly how the field sounds is the first step in
                creating positioning that's actually differentiated.
              </p>
              <p>
                The output is a mind-map and workshop to come up with
                differentiated messaging and tagline candidates.
              </p>
            </div>
          </div>

          <div className="long-block">
            <div className="long-block-number">03</div>
            <div className="long-block-content">
              <h3>The Differentiated Narrative</h3>
              <p>
                A core message that you don't have to rehearse. It fits so
                naturally and you believe it so completely that coming up with
                taglines, site and collateral content, prospecting scripts, and
                templates becomes an easy exercise — one you complete with
                confidence and ease.
              </p>
            </div>
          </div>
        </section>

        <div className="divider" />

        <section className="page-section">
          <div className="section-label">What you walk away with</div>
          <h2>Real artifacts your team can use on Monday.</h2>
          <p>
            A defensible position document. The talk track salespeople use.
            Objection-handling that flows from it. A messaging hierarchy from
            position down to outbound subject line.
          </p>
        </section>

        <div className="divider" />

        <section className="final-cta">
          <h2>
            Want to see Power Positioning{" "}
            <span className="flame-text">on your business?</span>
          </h2>
          <p className="sub">
            A free 30-minute call to see if there's a fit. Or book a paid working
            session and we'll do a small piece of it live, on your business.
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
