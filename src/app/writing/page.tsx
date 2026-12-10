import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { Reveal } from "@/components/motion/PortfolioMotion";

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

const writingSamples = [
  {
    number: "01",
    category: "Argumentative essay",
    title: "Jungle Justice: A Legitimate Response to Institutional Failure or a Violation of Fundamental Human Rights?",
    description: "An examination of mob justice in Nigeria, the failures that help sustain it, and its conflict with due process and fundamental human rights.",
    focus: "Human rights · Justice · Nigeria",
  },
  {
    number: "02",
    category: "Academic writing · Advertising",
    title: "The Evolution of Advertising",
    description: "A study of how advertising has developed and adapted, presented as coursework for Introduction to Advertising (MCM 105).",
    focus: "Advertising · Media · Communication",
  },
  {
    number: "03",
    category: "Political analysis",
    title: "Africa and the UN Security Council: Permanent Seats, Veto Power and the Reform Debate",
    description: "An exploration of Africa's representation in the United Nations Security Council and the debate around permanent membership, veto power and institutional reform.",
    focus: "Africa · Global governance · Diplomacy",
  },
  {
    number: "04",
    category: "Political commentary",
    title: "Nigerian Youths and Political Apathy: Lessons to Be Learned from Serbia Youths",
    description: "A reflection on youth participation in Nigerian politics, the barriers that discourage involvement, and lessons drawn from youth movements in Serbia.",
    focus: "Youth · Politics · Civic participation",
  },
  {
    number: "05",
    category: "Opinion essay",
    title: "US as the World Police: An Agenda to Global Dictatorship",
    description: "A critical opinion piece examining American influence in international affairs through the lenses of sovereignty, power and the international rule of law.",
    focus: "International relations · Power · Sovereignty",
  },
  {
    number: "06",
    category: "Fiction · Short story",
    title: "The Tale of the Three Princes of Cyprus",
    description: "A fictional tale of three princes tested on their skills, judgement and readiness to lead, with Vincent's journey at its centre.",
    focus: "Fiction · Leadership · Character",
  },
];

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
          <p>Six selected pieces across academic, opinion and creative writing.</p>
        </div>

        <Reveal className="writing-collection" delay={0.06}>
          {writingSamples.map((work) => (
            <article className="writing-sample" key={work.number}>
              <div className="writing-sample-top"><span>{work.number} / 06</span><span>{work.category}</span></div>
              <h3>{work.title}</h3>
              <p>{work.description}</p>
              <div className="writing-sample-bottom"><span>{work.focus}</span><span className="writing-sample-mark" aria-hidden="true">✳</span></div>
            </article>
          ))}
        </Reveal>

        <p className="detail-note">This collection presents the selected works and their subjects. Full-text reading pages can be added as a separate publishing step after the final presentation and proofreading of each manuscript.</p>
      </div>
    </main>
  );
}
