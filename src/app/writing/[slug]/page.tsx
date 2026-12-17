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

type ManuscriptBlock =
  | { kind: "paragraph" | "heading" | "list" | "citation" | "reference"; text: string; preserveLineBreaks?: boolean }
  | { kind: "table"; headers: string[]; rows: string[][] };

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

function isCitationHeading(text: string) {
  return /^(Citations|Footnotes)\.?$/i.test(text.trim());
}

function isReferenceHeading(text: string) {
  return /^(References|Reference List|APA 7th Edition\s*[—-]\s*Reference List Entries(?:\s*\(Examples\))?)\.?$/i.test(text.trim());
}

function splitCitationEntries(lines: string[]) {
  const entries: string[] = [];
  let current = "";

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    const startsNumberedEntry = /^[⁰¹²³⁴⁵⁶⁷⁸⁹]+\s*/.test(line);

    if (startsNumberedEntry || !current) {
      if (current) entries.push(current);
      current = line;
    } else {
      current = current + " " + line;
    }
  }

  if (current) entries.push(current);
  return entries;
}

function splitReferenceEntries(lines: string[]) {
  const entries: string[] = [];
  let current = "";
  const startsReference = (line: string) =>
    /^[A-Z][A-Za-z0-9.,’'&() \-]+?\s+\((?:\d{4}[a-z]?|n\.d\.)(?:,\s+[^)]*)?\)\./.test(line);

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    if (startsReference(line)) {
      if (current) entries.push(current);
      current = line;
    } else {
      current = current ? current + " " + line : line;
    }
  }

  if (current) entries.push(current);
  return entries;
}

function ensureCitationHeadingsHaveBoundaries(source: string) {
  const output: string[] = [];
  for (const line of source.replace(/\r\n/g, "\n").split("\n")) {
    const heading = line.trim();
    if (isCitationHeading(heading) || isReferenceHeading(heading)) {
      while (output.length && output[output.length - 1] === "") output.pop();
      if (output.length) output.push("");
      output.push(heading);
      output.push("");
    } else {
      output.push(line);
    }
  }
  return output.join("\n");
}

function splitAlignedCells(block: string) {
  const lines = block.split(/\r?\n/).filter((line) => line.trim());
  if (!lines.length) return null;

  let cells: string[] = [];
  for (const line of lines) {
    const parts = line.split(/\t+| {2,}/).map((part) => part.trim());
    if (parts.length < 2) return null;

    if (!cells.length) {
      cells = parts;
      continue;
    }

    if (parts.length > cells.length) return null;
    const offset = cells.length - parts.length;
    for (let index = 0; index < parts.length; index += 1) {
      const value = parts[index];
      if (!value) continue;
      const target = offset + index;
      cells[target] = cells[target] ? cells[target] + " " + value : value;
    }
  }

  return cells.length >= 2 && cells.every(Boolean) ? cells : null;
}

function isAlignedTableHeader(cells: string[]) {
  const normalized = cells.join(" ").toLowerCase().replace(/\s+/g, " ");
  return (
    normalized.includes("countries continents") ||
    normalized.includes("continents recognized number") ||
    normalized.includes("name position age") ||
    normalized.includes("position total candidates under 40") ||
    normalized.includes("political party governor senator house of reps")
  );
}

function isPresidentialFeeRow(line: string) {
  return /^[A-Z][A-Z0-9 ().–-]*\s*-?\s*₦\s?[\d,.]+(?:m|k)?$/i.test(line.trim());
}

function parsePresidentialFeeTable(block: string) {
  const lines = block.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const rows: string[][] = [];

  for (const line of lines) {
    const amount = line.match(/₦\s?[\d,.]+(?:m|k)?$/i);
    if (!amount || amount.index === undefined) return null;
    const party = line.slice(0, amount.index).trim().replace(/[-–]\s*$/, "").trim();
    if (!party) return null;
    rows.push([party, amount[0].replace(/\s+/g, "")]);
  }

  if (rows.length < 5) return null;
  return {
    kind: "table" as const,
    headers: ["Political party", "Presidential nomination form"],
    rows,
  };
}

function normalizeTableRow(block: string, columnCount: number) {
  const cells = splitAlignedCells(block);
  if (!cells || cells.length !== columnCount) return null;
  return cells;
}

function parseAlignedTable(blocks: string[], startIndex: number) {
  const headers = splitAlignedCells(blocks[startIndex]);
  if (!headers || !isAlignedTableHeader(headers)) return null;

  const rows: string[][] = [];
  let nextIndex = startIndex + 1;
  while (nextIndex < blocks.length) {
    const row = normalizeTableRow(blocks[nextIndex], headers.length);
    if (!row) break;
    rows.push(row);
    nextIndex += 1;
  }

  if (rows.length < 2) return null;
  return { block: { kind: "table" as const, headers, rows }, nextIndex };
}

function parseManuscriptBlocks(source: string): ManuscriptBlock[] {
  const sourceWithSectionBoundaries = ensureCitationHeadingsHaveBoundaries(source);
  const rawBlocks = sourceWithSectionBoundaries.trim().split(/\r?\n\s*\r?\n/).filter(Boolean);
  const expandedBlocks = rawBlocks.flatMap((block) => {
    const lines = block.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    if (
      lines.length > 1 &&
      isSubheading(lines[0]) &&
      !isPresidentialFeeRow(lines[0]) &&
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

  const output: ManuscriptBlock[] = [];
  let citationMode: "footnotes" | "references" | null = null;

  for (let index = 0; index < expandedBlocks.length;) {
    const block = expandedBlocks[index];
    const lines = block.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const text = lines.join(" ").replace(/\s+/g, " ").trim();

    if (isCitationHeading(text)) {
      output.push({ kind: "heading", text });
      citationMode = "footnotes";
      index += 1;
      continue;
    }

    if (isReferenceHeading(text)) {
      output.push({ kind: "heading", text });
      citationMode = "references";
      index += 1;
      continue;
    }

    if (citationMode === "footnotes") {
      for (const entry of splitCitationEntries(lines)) {
        output.push({ kind: "citation", text: entry });
      }
      index += 1;
      continue;
    }

    if (citationMode === "references") {
      if (isSubheading(text) && !/[.,;:!?]$/.test(text)) {
        citationMode = null;
      } else {
        for (const entry of splitReferenceEntries(lines)) {
          output.push({ kind: "reference", text: entry });
        }
        index += 1;
        continue;
      }
    }

    const presidentialFeeTable = parsePresidentialFeeTable(block);
    if (presidentialFeeTable) {
      output.push(presidentialFeeTable);
      index += 1;
      continue;
    }

    const alignedTable = parseAlignedTable(expandedBlocks, index);
    if (alignedTable) {
      output.push(alignedTable.block);
      index = alignedTable.nextIndex;
      continue;
    }

    // This line repeats the proper four-column heading that follows it in the source.
    if (
      /^political party governor senate house of reps$/i.test(text) &&
      splitAlignedCells(expandedBlocks[index + 1] ?? "") &&
      isAlignedTableHeader(splitAlignedCells(expandedBlocks[index + 1] ?? "") ?? [])
    ) {
      index += 1;
      continue;
    }

    if (isListItem(lines[0] ?? "")) {
      output.push({ kind: "list", text: formatListLines(lines), preserveLineBreaks: true });
      index += 1;
      continue;
    }

    const isAlignedBlock = lines.some((line) => /\t| {3,}/.test(line));
    if (isAlignedBlock) {
      output.push({ kind: "paragraph", text: lines.join("\n"), preserveLineBreaks: true });
      index += 1;
      continue;
    }

    const normalizedText = lines.join(" ").replace(/\s+/g, " ").trim();
    output.push({
      kind: isSubheading(normalizedText) ? "heading" : "paragraph",
      text: normalizedText,
    });
    index += 1;
  }

  return output;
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
  const paragraphs = parseManuscriptBlocks(manuscript);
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
            {(() => {
              let tableCount = 0;
              return paragraphs.map((paragraph, index) => {
              if (paragraph.kind === "table") {
                return (
                  <div
                    className="writing-reader-table-wrap"
                    key={index}
                    role="region"
                    aria-label={"Table " + (++tableCount) + " in " + work.title}
                    tabIndex={0}
                  >
                    <table className="writing-reader-table">
                      <thead>
                        <tr>{paragraph.headers.map((header, headerIndex) => <th scope="col" key={headerIndex}>{header}</th>)}</tr>
                      </thead>
                      <tbody>
                        {paragraph.rows.map((row, rowIndex) => (
                          <tr key={rowIndex}>
                            {row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }

              const className = [
                paragraph.kind === "heading" ? "writing-reader-subheading" : "",
                paragraph.kind === "heading" && /^(Citations|Footnotes)\.?$/i.test(paragraph.text) ? "writing-reader-citations-heading" : "",
                paragraph.kind === "citation" ? "writing-reader-citation-entry" : "",
                paragraph.kind === "reference" ? "writing-reader-reference-entry" : "",
                paragraph.kind === "list" ? "writing-reader-list-block writing-reader-preserve-breaks" : "",
                paragraph.preserveLineBreaks ? "writing-reader-preserve-breaks" : "",
              ].filter(Boolean).join(" ") || undefined;

              return <p key={index} className={className}>{paragraph.text}</p>;
            });
            })()}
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
