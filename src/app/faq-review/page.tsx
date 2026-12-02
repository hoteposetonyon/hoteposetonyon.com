import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ & Review Session",
  description: "Answers about Hotepo Setonyon's work, projects and review sessions.",
  alternates: { canonical: `${site.url}/faq-review` },
  openGraph: {
    title: "FAQ & Review Session | Hotepo Setonyon",
    description: "Answers about my work, projects and review sessions.",
    url: `${site.url}/faq-review`,
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Hotepo Setonyon — FAQ and Review Session" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ & Review Session | Hotepo Setonyon",
    description: "Answers about my work, projects and review sessions.",
    images: ["/opengraph-image"],
  },
};

const questions = [
  {
    question: "What kind of work do you focus on?",
    answer: "My work spans AI-powered applications, digital products, websites, business automation, digital growth and creative communication.",
  },
  {
    question: "Are all the products shown in the portfolio launched?",
    answer: "No. Each project is labelled with its current status. Some are in development and others are concepts. A project page describes its intended scope and does not imply that every feature is live.",
  },
  {
    question: "Where can I read your writing?",
    answer: "The Writing & Publications section links to selected writing and my Substack publication.",
  },
  {
    question: "How can I discuss a project or collaboration?",
    answer: "Use the contact links on this website to reach me by email, WhatsApp or LinkedIn with a short description of what you have in mind.",
  },
];

export default function FaqReviewPage() {
  const reviewMailto = `mailto:${site.email}?subject=${encodeURIComponent("Review session enquiry")}`;

  return (
    <main id="main-content" className="detail-page">
      <div className="container detail-container">
        <Link className="detail-back" href="/">← Back to portfolio</Link>
        <p className="section-kicker">FAQ / Review Session</p>
        <h1>Questions, clarity <span className="gradient-text">&amp; thoughtful review.</span></h1>
        <p className="detail-intro">A dedicated place for answers about my work and information about review sessions.</p>

        <section className="detail-panel" aria-labelledby="faq-heading">
          <p className="section-kicker">Frequently asked questions</p>
          <h2 id="faq-heading">A few useful answers.</h2>
          <div className="faq-list">
            {questions.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="detail-panel" aria-labelledby="review-heading">
          <p className="section-kicker">Review Session</p>
          <h2 id="review-heading">Let&apos;s review something together.</h2>
          <p>This section is reserved for review-session information. If you would like to discuss a possible session, send an enquiry and describe what you would like reviewed. The format, scope and availability can be agreed directly.</p>
          <a className="button button-primary" href={reviewMailto}>Enquire about a review session ↗</a>
        </section>
        <p className="detail-note">Review-session details will be expanded when the exact format, scope and any supporting materials are confirmed.</p>
      </div>
    </main>
  );
}
