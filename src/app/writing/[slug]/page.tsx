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
  const knownHeading = [
    "introduction",
    "conclusion",
    "references",
    "citations",
    "acknowledgements",
  ].includes(compact.replace(/\.$/, "").toLowerCase());

  return compact.length < 100 && (
    compact === compact.toUpperCase() || knownHeading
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
  const wordCount = manuscript.trim().split(/\s+/).filter(Boolean).length;
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 220));
  const workIndex = writingWorks.findIndex((item) => item.slug === slug);
  const nextWork = writingWorks[(workIndex + 1) % writingWorks.length];
  const isFiction = work.category.toLowerCase().includes("fiction") || work.category.toLowerCase().includes("story");

  return (
    <main id="main-content" className={`detail-page writing-reader-page${isFiction ? " writing-reader-fiction" : ""}`}>
      <div className="container detail-container writing-reader-container">
        <div className="writing-reader-topline">
          <Link className="detail-back" href="/writing">← Writing collection</Link>
          <span>WORK {work.number} / {String(writingWorks.length).padStart(2, "0")}</span>
        </div>

        <header className="writing-reader-header">
          <p className="section-kicker">{work.category}</p>
          <h1>{work.title}</h1>
          <p className="writing-reader-deck">{work.description}</p>
          <div className="writing-reader-meta">
            <span>BY {site.name.toUpperCase()}</span>
            <span>{work.focus}</span>
            <span>{readingMinutes} MIN READ</span>
          </div>
        </header>

        <div className="writing-reader-layout">
          <aside className="writing-reader-aside" aria-label="Publication details">
            <span className="writing-aside-number">{work.number}</span>
            <span className="writing-aside-rule" />
            <span className="writing-aside-label">SELECTED<br />WRITING</span>
            <span className="writing-aside-count">{String(wordCount).replace(/\B(?=(\d{3})+(?!\d))/g, ",")} WORDS</span>
          </aside>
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
        </div>

        <nav className="writing-reader-footer" aria-label="Writing navigation">
          <Link className="writing-next-collection" href="/writing">
            <span>BACK TO THE COLLECTION</span>
            <strong>All selected works ↗</strong>
          </Link>
          <Link className="writing-next-work" href={`/writing/${nextWork.slug}`}>
            <span>NEXT PIECE · {nextWork.number}</span>
            <strong>{nextWork.title} <span aria-hidden="true">↗</span></strong>
          </Link>
        </nav>
      </div>
    </main>
  );
}
