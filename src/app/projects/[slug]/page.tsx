import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, site } from "@/lib/site";

const details: Record<string, { overview: string; focus: string; statusNote: string }> = {
  "aunty-ire-ai": {
    overview: "A student-focused educational assistant intended to bring learning support and everyday academic workflows into one experience.",
    focus: "AI chat, research, study and writing modes; student productivity; academic planning and opportunity discovery.",
    statusNote: "This product is in development. The description represents its intended scope, not a claim that every feature is released.",
  },
  "arinade-ai": {
    overview: "An AI product-building workspace concept designed to help developers and vibe coders move from an initial idea toward research, validation and an MVP.",
    focus: "Idea exploration, research, product validation and MVP planning.",
    statusNote: "This product is in development. It is separate from Aunty Ire AI.",
  },
  "vintage-automations": {
    overview: "A business automation initiative exploring AI assistants, workflow triggers, CRM processes and connected business tools.",
    focus: "AI assistants, workflow automation, CRM and integrations.",
    statusNote: "This project is in development; this page describes the current direction rather than a finished service platform.",
  },
  "pocket-ledger": {
    overview: "A student finance management concept focused on making everyday money tracking easier to maintain.",
    focus: "Manual transaction tracking, receipt capture and personal budgeting workflows.",
    statusNote: "This is an early-stage concept, not a launched financial product.",
  },
  "home-find": {
    overview: "A digital product concept exploring a more useful way to discover and organize housing options.",
    focus: "Housing discovery and property information organization.",
    statusNote: "This is a concept-stage project. Further scope and implementation details are not yet published.",
  },
};

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return { title: "Project not found" };
  const description = details[slug]?.overview ?? product.type;
  return {
    title: product.name,
    description,
    alternates: { canonical: `${site.url}/projects/${slug}` },
    openGraph: {
      type: "article",
      title: `${product.name} | ${site.name}`,
      description,
      url: `${site.url}/projects/${slug}`,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${product.name} — ${site.name}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | ${site.name}`,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  const detail = details[slug];
  if (!product || !detail) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: product.name,
    description: detail.overview,
    creator: { "@type": "Person", name: site.name, url: site.url },
    url: `${site.url}/projects/${slug}`,
  };

  return (
    <main id="main-content" className="detail-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="container detail-container">
        <Link className="detail-back" href="/#work">← Back to projects</Link>
        <p className="section-kicker">Product / Case study</p>
        <h1>{product.name}<span className="accent-period">.</span></h1>
        <p className="detail-intro">{detail.overview}</p>
        <dl className="project-meta">
          <div><dt>Category</dt><dd>{product.type}</dd></div>
          <div><dt>Current status</dt><dd>{product.status}</dd></div>
          <div><dt>Product focus</dt><dd>{detail.focus}</dd></div>
          <div><dt>Portfolio owner</dt><dd>{site.name}</dd></div>
        </dl>
        <section className="detail-panel">
          <p className="section-kicker">Project status &amp; scope</p>
          <h2>Where the project stands</h2>
          <p>{detail.statusNote}</p>
        </section>
        <p className="detail-note">This case study will be expanded as verified product decisions, screenshots, implementation details and outcomes become available.</p>
      </div>
    </main>
  );
}
