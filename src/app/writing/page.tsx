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
  return (
    <main id="main-content" className="detail-page">
      <div className="container detail-container writing-container">
        <Link className="detail-back" href="/#writing">← Back to portfolio</Link>
        <p className="section-kicker">Writing / Selected works</p>
        <h1>Ideas, arguments <span className="gradient-text">&amp; stories.</span></h1>
        <p className="detail-intro">A selection of my essays, academic writing, political commentary and fiction. These pieces reflect my interests in communication, public affairs, society and storytelling.</p>

        <section className="writing-author-panel">
          <div>
            <p className="section-kicker">The writer</p>
            <h2>{site.name}</h2>
            <p>Mass Communication student, writer and creative thinker exploring ideas through research, argument and storytelling.</p>
          </div>
          <a className="button button-secondary" href={site.social.substack} target="_blank" rel="noreferrer">Visit my Substack ↗</a>
        </section>

        <div className="writing-collection-heading">
          <div><p className="section-kicker">Selected collection</p><h2>Writing portfolio <span className="gradient-text">/ 06</span></h2></div>
          <p>Choose any piece to open its full text and read it on this website.</p>
        </div>

        <section className="writing-collection" aria-label="Selected writing samples">
          {writingWorks.map((work) => (
            <Link className="writing-sample-link" href={`/writing/${work.slug}`} key={work.slug} aria-label={`Read ${work.title}`}>
              <article className="writing-sample">
                <div className="writing-sample-top"><span>{work.number} / 06</span><span>{work.category}</span></div>
                <h3>{work.title}</h3>
                <p>{work.description}</p>
                <div className="writing-sample-bottom"><span>{work.focus}</span><span className="writing-sample-mark" aria-hidden="true">Read work ↗</span></div>
              </article>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
