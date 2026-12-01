import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Writing & Publications",
  description: "Essays, stories and perspectives by Hotepo Setonyon.",
  alternates: { canonical: `${site.url}/writing` },
  openGraph: {
    title: "Writing & Publications | Hotepo Setonyon",
    description: "Essays, stories and perspectives by Hotepo Setonyon.",
    url: `${site.url}/writing`,
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Hotepo Setonyon — Writing and publications" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Writing & Publications | Hotepo Setonyon",
    description: "Essays, stories and perspectives by Hotepo Setonyon.",
    images: ["/opengraph-image"],
  },
};

export default function WritingPage() {
  return (
    <main id="main-content" className="detail-page">
      <div className="container detail-container">
        <Link className="detail-back" href="/#writing">← Back to portfolio</Link>
        <p className="section-kicker">Writing / Publications</p>
        <h1>Ideas, stories <span className="gradient-text">&amp; perspectives.</span></h1>
        <p className="detail-intro">Writing is part of how I explore ideas, make sense of experiences and communicate with people.</p>
        <section className="detail-panel">
          <p className="section-kicker">Author</p>
          <h2>{site.name}</h2>
          <p>Writer and creative thinker exploring stories, ideas and perspectives.</p>
          <a className="button button-primary" href={site.social.substack} target="_blank" rel="noreferrer">Visit my Substack ↗</a>
        </section>
        <p className="detail-note">Individual publication entries will be added here with their original titles, publication dates and source links. This page does not reproduce or invent article details.</p>
      </div>
    </main>
  );
}
