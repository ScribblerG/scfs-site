import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { flameSrc } from "@/lib/images";
import { BOOKING_URL, RELATED, SITE } from "@/data/content";

export const metadata: Metadata = {
  title: `About Glenn Donovan — ${SITE.name}`,
  description:
    "Career B2B seller turned reluctant founder. Thirty years selling B2B technology — middleware, automation, complex enterprise platforms — and built XScribe AI on the fifth try.",
};

export default function AboutPage() {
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
            Glenn Donovan. <em>Career B2B seller. Reluctant founder.</em>
          </h1>
          <p className="lede">
            Built XScribe AI on the fifth try. Now helping technical founders
            do the part nobody taught them.
          </p>
        </section>

        <div className="divider" />

        <section className="page-section">
          <div className="section-label">The career</div>
          <h2>Three decades selling B2B technology.</h2>
          <p>
            Middleware, automation, complex enterprise platforms. Financial
            services specialty: insurance, banking, securities, asset
            management. Stretches as the first salesperson at startups, the
            sales manager, the Director, the rebuild guy when motions broke.
          </p>
          <ul className="career-anchors">
            <li>
              I won early anchor clients in financial services for the leader
              in risk at the time, <strong>Algorithmics</strong>.
            </li>
            <li>
              I did the same much more recently with chatbots at{" "}
              <strong>Kasisto</strong>.
            </li>
            <li>
              I worked with the world's largest banks delivering system
              integration tech for <strong>SeeBeyond</strong>, and more
              recently with process automation at <strong>Ushur</strong> and{" "}
              <strong>Kissflow</strong>.
            </li>
            <li>
              I rebuilt the entire sales and customer success process at{" "}
              <strong>GaggleAMP</strong> — fixing SMB sales and creating an
              enterprise business from scratch.
            </li>
          </ul>
        </section>

        <div className="divider" />

        <section className="page-section">
          <div className="section-label">The pivot</div>
          <h2>Eighteen months ago, I decided to build.</h2>
          <p>
            I wanted to build my own product. So I started teaching myself to
            ship code, using AI tools — vibe coding, basically, with the
            wrinkle that I had three semesters of college programming and
            decades of selling complex tech to fall back on.
          </p>
          <p>
            Four versions of various ideas died. The fifth,{" "}
            <a href={RELATED.xscribe} target="_blank" rel="noopener noreferrer">
              XScribe AI
            </a>
            , is live. I'm essentially a sales guy who learned to ship, not a
            developer.
          </p>
        </section>

        <div className="divider" />

        <section className="page-section">
          <div className="section-label">Why this combination matters</div>
          <h2>Career seller who learned your world.</h2>
          <p>
            Most coaches who talk to technical founders are either career
            salespeople who've never built, or ex-founders who teach what they
            did once. I'm a career seller who deliberately went and learned
            your world so I could be useful in it.
          </p>
          <p>
            When you describe being stuck, I get it from both sides — the
            sales side from doing it for a living, the build side from sitting
            in the empty-pipeline moment last year.
          </p>
        </section>

        <div className="divider" />

        <section className="page-section">
          <div className="section-label">How I work</div>
          <h2>In the room. Every week. Driving deals.</h2>
          <p>
            I show up in the room every week if you need me. I don't do decks;
            I drive sales progress and help you do deals.{" "}
            <strong>
              I'm part of your team for the engagement, not a vendor with a
              deliverable.
            </strong>
          </p>
        </section>

        <div className="divider" />

        <section className="final-cta">
          <h2>
            Want to talk about{" "}
            <span className="flame-text">your business?</span>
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
