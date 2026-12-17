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

function normalizeForComparison(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
}

function removeRepeatedDocumentTitle(source: string, title: string) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const expectedTitle = normalizeForComparison(title);
  const titleLines: string[] = [];

  for (let index = 0; index < Math.min(lines.length, 14); index += 1) {
    const line = lines[index].trim();
    if (!line) break;
    titleLines.push(line);

    const candidate = normalizeForComparison(titleLines.join(" "));
    if (candidate === expectedTitle) {
      return lines.slice(index + 1).join("\n").replace(/^\s+/, "");
    }
    if (!expectedTitle.startsWith(candidate + " ")) break;
  }

  return source;
}

function isSubheading(text: string) {
  const compact = text.trim();
  if (!compact || compact.length >= 100) return false;
  if (
    compact === compact.toUpperCase() ||
    /^(Introduction|Conclusion|References|Citations|Acknowledgements)\.?$/i.test(compact)
  ) return true;

  if (/[.!?;:]$/.test(compact)) return false;
  const words = compact.split(/\s+/);
  if (words.length > 12) return false;
  const lowerCaseConnectors = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "from", "in", "into", "of", "on", "or", "the", "to", "with"]);
  const titleCaseHeading = words.length > 1 && words.every((word, index) => {
    const first = word.replace(/^["'“‘([{]+/, "");
    return index === 0 || lowerCaseConnectors.has(first.toLowerCase()) || /^[A-Z0-9]/.test(first);
  });
  return titleCaseHeading || (words.length <= 3 && compact.length <= 32 && /^[A-Z]/.test(compact));
}

function isListItem(line: string) {
  return /^(?:[•●▪◦*-]\s+|\d+[.)]\s+)/.test(line);
}

function formatListLines(lines: string[]) {
  const items: string[] = [];
  for (const line of lines) {
    if (isListItem(line) || items.length === 0) items.push(line);
    else items[items.length - 1] = items[items.length - 1] + " " + line;
  }
  return items.join("\n");
}

function formatCitationLines(lines: string[]) {
  const items: string[] = [];
  for (const line of lines) {
    if (/^[⁰¹²³⁴⁵⁶⁷⁸⁹]+\s/.test(line) || /^\d+[.)]\s/.test(line) || items.length === 0) {
      items.push(line);
    } else {
      items[items.length - 1] = items[items.length - 1] + " " + line;
    }
  }
  return items.join("\n");
}

function prepareManuscriptBlocks(source: string) {
  const rawBlocks = source.trim().split(/\r?\n\s*\r?\n/).filter(Boolean);
  const expandedBlocks = rawBlocks.flatMap((block) => {
    const lines = block.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    if (
      lines.length > 1 &&
      isSubheading(lines[0]) &&
      !lines.some((line) => /\t| {3,}/.test(line))
    ) {
      const headingLines = [lines[0]];
      let nextLine = 1;
      while (
        nextLine < lines.length &&
        lines[nextLine].length <= 28 &&
        /^[A-Z0-9]/.test(lines[nextLine]) &&
        !/[.!?;:]$/.test(lines[nextLine])
      ) {
        headingLines.push(lines[nextLine]);
        nextLine += 1;
      }
      const remainingLines = lines.slice(nextLine);
      return remainingLines.length
        ? [headingLines.join(" "), remainingLines.join("\n")]
        : [headingLines.join(" ")];
    }
    return [block];
  });

  return expandedBlocks.map((block, index) => {
    const lines = block.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const previousBlock = expandedBlocks[index - 1]?.trim() ?? "";
    const isCitationBlock = /^(Citations|References)\.?$/i.test(previousBlock);
    const isListBlock = lines.some(isListItem);
    const isAlignedBlock = lines.some((line) => /\t| {3,}/.test(line));

    if (isCitationBlock) {
      return { text: formatCitationLines(lines), preserveLineBreaks: true };
    }
    if (isListBlock) {
      return { text: formatListLines(lines), preserveLineBreaks: true };
    }
    if (isAlignedBlock) {
      return { text: lines.join("\n"), preserveLineBreaks: true };
    }

    return {
      text: lines.join(" ").replace(/\s+/g, " ").trim(),
      preserveLineBreaks: false,
    };
  });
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

  manuscript = removeRepeatedDocumentTitle(manuscript, work.title);
  const paragraphs = prepareManuscriptBlocks(manuscript);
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
                className={[
                  !paragraph.preserveLineBreaks && isSubheading(paragraph.text) ? "writing-reader-subheading" : "",
                  paragraph.preserveLineBreaks ? "writing-reader-preserve-breaks" : "",
                ].filter(Boolean).join(" ") || undefined}
              >
                {paragraph.text}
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
