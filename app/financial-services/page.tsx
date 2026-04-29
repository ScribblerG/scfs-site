import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { flameSrc } from "@/lib/images";
import { BOOKING_URL, SITE } from "@/data/content";

export const metadata: Metadata = {
  title: `Financial Services — ${SITE.name}`,
  description:
    "Three decades of B2B sales experience selling into financial services — insurance, banking, securities, asset management. If you're a SaaS company selling into FS, that's a different conversation.",
};

export default function FinancialServicesPage() {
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
            Selling into <em>financial services?</em>
          </h1>
          <p className="lede">
            That's a different conversation. Three decades of selling into
            insurance, banking, securities, and asset management — and the
            patterns that don't generalize from other verticals.
          </p>
        </section>

        <div className="divider" />

        <section className="page-section">
          <div className="section-label">Why this is its own page</div>
          <h2>
            Financial services isn't just &ldquo;another vertical.&rdquo;
          </h2>
          <p>
            Selling into FS has a buyer profile, a procurement cycle, and a
            risk-and-compliance overlay that don't generalize from horizontal
            B2B. The deal you can close in eight weeks at a SaaS prospect
            takes nine months at a tier-one bank — and that's if you've
            framed it correctly out of the gate.
          </p>
          <p>
            I sold into this world for most of my career. Insurance carriers,
            global banks, asset managers, exchanges, broker-dealers. I know
            who reads what, who decides what, and where deals actually die.
          </p>
        </section>

        <div className="divider" />

        <section className="page-section">
          <div className="section-label">If this is you</div>
          <h2>
            SaaS companies selling into FS, moving SMB → enterprise into FS,
            or earning a beachhead account.
          </h2>
          <p>
            I can help with positioning that survives a procurement review,
            ICP and signal work tuned to FS firmographics, demand-gen channels
            that actually work in this space (and the ones that don't), and
            the deal coaching that gets you through a six-month evaluation
            without the deal dying of attrition.
          </p>
          <p>
            <strong>Reach out and we'll figure out if it's a fit.</strong>
          </p>
        </section>

        <div className="divider" />

        <section className="final-cta">
          <h2>
            Got an FS deal you want to talk through?{" "}
            <span className="flame-text">Let's set up a call.</span>
          </h2>
          <p className="sub">
            Free 30-minute intro. Tell me where you are and I'll tell you
            whether I can help.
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
