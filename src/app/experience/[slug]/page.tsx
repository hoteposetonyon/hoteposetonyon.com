import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { engagements, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const contributions = {
  "capital-sports": {
    name: "Capital Sports",
    role: "Sports journalism contributor",
    category: "Sports media / Journalism",
    summary: "A one-month professional engagement focused on researching and writing sports news stories for publication under the byline Hotepo Setonyon.",
    contributionTitle: "Researching and reporting sports developments",
    contribution: "The work involved following sports developments, identifying stories worth covering and turning relevant information into clear, structured and engaging sports reports. The experience called for attention to accuracy, clarity and the presentation of information for readers.",
    articles: [
      "Galatasaray Seal Loan Deal for Burnley Midfielder Lesley Ugochukwu",
      "Ajax Agree Deal to Sign Nigerian Striker Tolu Arokodare on Loan",
      "PSG Seal €50m Deal for Monaco Star Akliouche",
    ],
    link: "https://capitalsports.ng/?s=Hotepo+Setonyon",
    linkLabel: "View my published articles",
    linkDescription: "Search Capital Sports for articles published under my byline.",
  },
  afretrade: {
    name: "Afretrade",
    role: "Public Relations Representative · Get In campaign",
    category: "Public relations / Campaign engagement",
    summary: "A public-facing communication contribution to the Get In Afretrade campaign, supporting awareness and engagement around the campaign message.",
    contributionTitle: "Representing the campaign and communicating its message",
    contribution: "My documented contribution includes public representation of the campaign, communicating its message to target audiences, supporting awareness and engaging with people around the opportunities it promoted. In my own explanation of joining the ambassadorship programme, I described wanting to help point people towards opportunities and be part of the transformation the campaign was advocating.",
    articles: [],
    link: "https://lnkd.in/p/e8pC-QbH",
    linkLabel: "Read my Afretrade campaign post",
    linkDescription: "A LinkedIn post about my involvement in the Afretrade Get In campaign.",
  },
} as const;

export function generateStaticParams() {
  return engagements.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const contribution = contributions[slug as keyof typeof contributions];
  if (!contribution) return { title: "Experience not found" };
  return {
    title: contribution.name,
    description: contribution.summary,
    alternates: { canonical: `${site.url}/experience/${slug}` },
    openGraph: {
      type: "article",
      title: `${contribution.name} | Experience & Contributions`,
      description: contribution.summary,
      url: `${site.url}/experience/${slug}`,
    },
  };
}

export default async function ExperiencePage({ params }: Props) {
  const { slug } = await params;
  const contribution = contributions[slug as keyof typeof contributions];
  if (!contribution) notFound();

  return (
    <main id="main-content" className="detail-page">
      <div className="container detail-container">
        <Link className="detail-back" href="/#engagements">← Back to Experience &amp; Contributions</Link>
        <p className="section-kicker">Experience / Contribution</p>
        <h1>{contribution.name}<span className="accent-period">.</span></h1>
        <p className="detail-intro">{contribution.summary}</p>

        <dl className="project-meta">
          <div><dt>Role</dt><dd>{contribution.role}</dd></div>
          <div><dt>Area</dt><dd>{contribution.category}</dd></div>
          <div><dt>Portfolio contributor</dt><dd>{site.name}</dd></div>
          <div><dt>Focus</dt><dd>{contribution.contributionTitle}</dd></div>
        </dl>

        <section className="detail-panel">
          <p className="section-kicker">My contribution</p>
          <h2>{contribution.contributionTitle}</h2>
          <p>{contribution.contribution}</p>
        </section>

        {contribution.articles.length > 0 && (
          <section className="detail-panel">
            <p className="section-kicker">Selected published work</p>
            <h2>Articles under my byline</h2>
            <div className="experience-list">
              {contribution.articles.map((article) => (
                <article key={article}><h3>{article}</h3><p>Published sports news report · By Hotepo Setonyon</p></article>
              ))}
            </div>
          </section>
        )}

        <p className="experience-note">{contribution.linkDescription}</p>
        <div className="experience-actions">
          <a className="button button-primary" href={contribution.link} target="_blank" rel="noreferrer">{contribution.linkLabel} ↗</a>
          <Link className="button button-secondary" href="/#engagements">Explore the other contribution</Link>
        </div>
      </div>
    </main>
  );
}
