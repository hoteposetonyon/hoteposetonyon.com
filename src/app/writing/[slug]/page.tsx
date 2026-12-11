import type { Metadata } from "next";
import Link from "next/link";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { writingWorks } from "@/lib/writing";

export const dynamicParams = false;

export function generateStaticParams() {
  return writingWorks.map((work) => ({ slug: work.slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

function getWork(slug: string) {
  return writingWorks.find((work) => work.slug === slug);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return { title: "Writing not found" };
  return {
    title: work.title,
    description: work.description,
    alternates: { canonical: `${site.url}/writing/${work.slug}` },
    openGraph: {
      title: `${work.title} | ${site.name}`,
      description: work.description,
      url: `${site.url}/writing/${work.slug}`,
      type: "article",
    },
  };
}

function isSubheading(text: string) {
  const compact = text.trim();
  return compact.length < 100 && (
    compact === compact.toUpperCase() ||
    /^(Introduction|Conclusion|References|Citations|Acknowledgements)\.?$/i.test(compact)
  );
}

export default async function WritingReaderPage({ params }: PageProps) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  let manuscript = "";
  try {
    manuscript = readFileSync(
      join(process.cwd(), "src", "content", "writing", `${work.file}.txt`),
      "utf8",
    );
  } catch {
    notFound();
  }

  const paragraphs = manuscript.trim().split(/\r?\n\s*\r?\n/).filter(Boolean);

  return (
    <main id="main-content" className="detail-page writing-reader-page">
      <div className="container detail-container writing-reader-container">
        <Link className="detail-back" href="/writing">← Back to all writing</Link>
        <header className="writing-reader-header">
          <p className="section-kicker">{work.number} / {work.category}</p>
          <h1>{work.title}</h1>
          <p className="writing-reader-deck">{work.description}</p>
          <div className="writing-reader-meta"><span>{work.focus}</span><span>By {site.name}</span></div>
        </header>
        <article className="writing-reader-body" aria-label={work.title}>
          {paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className={isSubheading(paragraph) ? "writing-reader-subheading" : undefined}
            >
              {paragraph}
            </p>
          ))}
        </article>
        <nav className="writing-reader-footer" aria-label="Writing navigation">
          <Link className="button button-secondary" href="/writing">← All literary works</Link>
          <Link className="button button-primary" href={`/writing/${writingWorks[(writingWorks.findIndex((item) => item.slug === slug) + 1) % writingWorks.length].slug}`}>Next work ↗</Link>
        </nav>
      </div>
    </main>
  );
}
