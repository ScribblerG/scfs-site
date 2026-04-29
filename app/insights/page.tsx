import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { flameSrc } from "@/lib/images";
import { SITE } from "@/data/content";

export const metadata: Metadata = {
  title: `Insights — ${SITE.name}`,
  description:
    "Writing on B2B sales, positioning, and going to market. Articles published on LinkedIn by Glenn Donovan.",
};

const LINKEDIN_PROFILE = "https://www.linkedin.com/in/glenndonovan/";

const ARTICLES = [
  {
    title: "It's All About Pull",
    hook:
      "A key signal of achieving product-market fit is when customers are pulling you through deals — versus you pushing them.",
    url: "https://www.linkedin.com/pulse/its-all-pull-glenn-donovan/",
  },
  {
    title: "Sales is Not a Process — It's a Game",
    hook:
      "Sales is a game of strategy, psychology, and organizational dynamics. Being effective in each of these domains is how you win — not via a static \u2018sales process.\u2019",
    url: "https://www.linkedin.com/pulse/sales-process-its-game-glenn-donovan/",
  },
  {
    title: "Content Factory — An Oxymoron?",
    hook:
      "Creating isn't a linear process — it's about inspiration. Create what lifts you up and makes you think, not what your \u2018content calendar\u2019 and AI tell you to create.",
    url: "https://www.linkedin.com/pulse/content-factory-oxymoron-glenn-donovan/",
  },
];

export default function InsightsPage() {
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
            Writing on sales, <em>positioning, and going to market.</em>
          </h1>
          <p className="lede">
            I publish on LinkedIn rather than maintaining a separate blog. A
            few of the pieces I'd send a founder first.
          </p>
        </section>

        <div className="divider" />

        <section className="page-section" style={{ maxWidth: 880 }}>
          <div className="article-list">
            {ARTICLES.map((article) => (
              <a
                key={article.url}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="article-card"
              >
                <div className="article-label">Article · LinkedIn</div>
                <div className="article-title">{article.title}</div>
                <p className="article-hook">"{article.hook}"</p>
                <span className="article-link">
                  Read on LinkedIn <span aria-hidden>→</span>
                </span>
              </a>
            ))}
          </div>

          <div className="linkedin-follow">
            More writing as I publish it —{" "}
            <a
              href={LINKEDIN_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
            >
              follow me on LinkedIn
            </a>
            .
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
