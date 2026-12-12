import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { writingWorks } from "@/lib/writing";

export const metadata: Metadata = {
  title: "Writing & Publications",
  description: "Selected essays, academic writing and fiction by Hotepo Setonyon.",
  alternates: { canonical: `${site.url}/writing` },
  openGraph: {
    title: "Writing & Publications | Hotepo Setonyon",
    description: "Selected essays, academic writing and fiction by Hotepo Setonyon.",
    url: `${site.url}/writing`,
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Hotepo Setonyon — Writing and publications" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Writing & Publications | Hotepo Setonyon",
    description: "Selected essays, academic writing and fiction by Hotepo Setonyon.",
    images: ["/opengraph-image"],
  },
};

export default function WritingPage() {
  const [featured, ...remainingWorks] = writingWorks;

  return (
    <main id="main-content" className="detail-page writing-page">
      <div className="container detail-container writing-container">
        <Link className="detail-back" href="/#writing">← Back to portfolio</Link>

        <header className="writing-masthead">
          <p className="section-kicker">Writing / Selected works</p>
          <h1>Thoughts in <span className="gradient-text">words.</span></h1>
          <p className="writing-masthead-intro">
            Essays, arguments, observations and stories exploring communication,
            public affairs, society and the human experience.
          </p>
          <div className="writing-masthead-bottom">
            <span>HOT EPO SETONYON · WRITING PORTFOLIO</span>
            <span>{String(writingWorks.length).padStart(2, "0")} SELECTED WORKS</span>
          </div>
        </header>

        {featured && (
          <section className="writing-featured-section" aria-labelledby="writing-featured-title">
            <div className="writing-section-label">
              <span>01 / EDITOR&apos;S PICK</span>
              <span>{featured.category}</span>
            </div>
            <Link className="writing-featured" href={`/writing/${featured.slug}`}>
              <div className="writing-featured-copy">
                <p className="section-kicker">Featured work · {featured.number}</p>
                <h2 id="writing-featured-title">{featured.title}</h2>
                <p>{featured.description}</p>
                <span className="writing-read-link">Read the piece <span aria-hidden="true">↗</span></span>
              </div>
              <div className="writing-featured-index" aria-hidden="true">
                <span>{featured.number}</span>
                <span>FEATURED<br />WRITING</span>
              </div>
            </Link>
          </section>
        )}

        <section className="writing-index-section" aria-labelledby="writing-index-title">
          <div className="writing-index-heading">
            <div>
              <p className="section-kicker">The collection / 02—06</p>
              <h2 id="writing-index-title">More to <span className="gradient-text">read.</span></h2>
            </div>
            <p>Each piece opens in its own reading space, with its original text and structure preserved.</p>
          </div>
          <div className="writing-index-list">
            {remainingWorks.map((work) => (
              <Link className="writing-index-item" href={`/writing/${work.slug}`} key={work.slug}>
                <span className="writing-index-number">{work.number}</span>
                <span className="writing-index-main">
                  <span className="writing-index-category">{work.category}</span>
                  <span className="writing-index-title">{work.title}</span>
                  <span className="writing-index-description">{work.description}</span>
                </span>
                <span className="writing-index-focus">{work.focus}</span>
                <span className="writing-index-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </section>

        <footer className="writing-endnote">
          <div>
            <p className="section-kicker">Beyond this collection</p>
            <h2>More thoughts, <span className="gradient-text">as they come.</span></h2>
            <p>Follow my ongoing writing and reflections on Substack.</p>
          </div>
          <a className="button button-secondary" href={site.social.substack} target="_blank" rel="noreferrer">Visit my Substack ↗</a>
        </footer>
      </div>
    </main>
  );
}
