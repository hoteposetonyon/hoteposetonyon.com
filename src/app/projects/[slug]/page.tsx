import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const auntyIre = {
  overview: "An AI-powered student ecosystem bringing academic assistance, research, learning, writing and everyday productivity into one connected experience.",
  focus: "AI assistance, research, academic organisation, writing and student productivity.",
  statusNote: "Aunty Ire AI is live as a web application. The case study describes the product direction and capabilities; individual features may evolve as the application continues to develop.",
};

const details: Record<string, { overview: string; focus: string; statusNote: string }> = {
  "aunty-ire-ai": auntyIre,
  "arinade-ai": {
    overview: "An AI product-building workspace concept designed to help developers and vibe coders move from an initial idea toward research, validation and an MVP.",
    focus: "Idea exploration, research, product validation and MVP planning.",
    statusNote: "This product is in development. It is separate from Aunty Ire.",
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
    overview: "A property discovery marketplace designed to help people explore homes, student accommodation, land and commercial spaces through location-led search, useful filters and practical affordability tools.",
    focus: "Property discovery, listing presentation, search and filtering, and affordability planning.",
    statusNote: "HomeFind is in development. The linked Lovable preview provides access to the current product experience; this case study distinguishes demonstrated interface capabilities from the wider marketplace roadmap.",
  },
};


const arinadeCapabilities = [
  { number: "01", title: "AI Product Assistant", intro: "A conversational workspace for turning early ideas into clearer product directions.", items: ["Explore app, website and landing-page ideas", "Refine product requirements through conversation", "Identify missing details and potential improvements", "Receive guidance on suitable platforms and tools"] },
  { number: "02", title: "Research and Validation", intro: "A research-led stage for understanding the problem, audience and opportunity before committing to a build.", items: ["Explore the problem space and target users", "Research competitors and comparable products", "Assess feasibility and product assumptions", "Surface opportunities to strengthen the idea"], note: "Research and validation are part of the product workflow; individual research outputs should be checked for source quality and completeness." },
  { number: "03", title: "Build Planning", intro: "Translate a refined idea into a practical product direction and implementation plan.", items: ["Feature and MVP scoping", "User journey and workflow planning", "Platform and technology recommendations", "Development priorities and next steps"] },
  { number: "04", title: "Code and Project Analysis", intro: "A workspace for bringing an existing project into the conversation instead of starting from a blank prompt.", items: ["Upload code or project files for review", "Inspect project structure and implementation context", "Identify issues and improvement opportunities", "Discuss fixes, refinements and next development steps"], note: "Analysis quality depends on the files supplied and the context available to the assistant." },
  { number: "05", title: "Design and Experience Direction", intro: "Support for shaping the product experience before and during implementation.", items: ["UI/UX direction and interface planning", "Page and screen structure", "Feature-to-interface mapping", "Usability and product refinement suggestions"] },
  { number: "06", title: "Pitch and Documentation", intro: "Turn product thinking into a clearer, presentation-ready narrative.", items: ["Generate a product pitch document in PDF format", "Organise the problem, solution and product proposition", "Present product scope and planned capabilities", "Prepare a more coherent brief for stakeholders"] },
  { number: "07", title: "Project Workspace", intro: "A central place to develop an idea over multiple conversations and stages.", items: ["Create and revisit product projects", "Keep the product conversation organised", "Move from idea exploration toward build and pitch", "Maintain continuity across product-development tasks"] },
];
const arinadeWorkflow = [
  { title: "Start with an idea", text: "Describe an app, website, landing page or product problem in the AI workspace." },
  { title: "Research and refine", text: "Explore the audience, problem, comparable products, feasibility and the changes that could make the idea stronger." },
  { title: "Plan the product", text: "Shape the concept into a clearer scope, user experience, feature set and practical MVP direction." },
  { title: "Build and analyse", text: "Use the assistant during development, share project code or files, and discuss implementation issues and improvements." },
  { title: "Document and pitch", text: "Bring the product story together in a structured pitch document that can support presentation and further development." },
];
const arinadeChallenges = [
  { title: "Turning vague ideas into buildable products", text: "Early product ideas are often incomplete. They may lack a defined audience, clear problem statement, realistic scope or a coherent feature set.", lesson: "The quality of the build depends heavily on the quality of the thinking that happens before it." },
  { title: "Research before assumptions", text: "A convincing product concept needs more than an attractive interface. Research, competitor context and feasibility checks help expose assumptions that need further validation.", lesson: "Product decisions should be informed by evidence, with uncertainty made visible." },
  { title: "Working with existing code", text: "Analysing an existing project requires enough context to understand its structure, dependencies and current implementation—not simply a pasted error message.", lesson: "Useful code assistance needs project context and a clear boundary between analysis and verified changes." },
  { title: "Balancing breadth with focus", text: "A product-building assistant can easily become too broad if research, planning, design, code analysis and pitching are treated as unrelated features.", lesson: "A connected workflow makes a broad product feel like one coherent workspace." },
  { title: "Communicating product value", text: "Ideas often remain difficult to explain even after substantial planning. A structured pitch helps make the problem, solution, audience and proposed product easier to understand.", lesson: "Documentation is part of product development, not an afterthought." },
];

const capabilities = [
  { number: "01", title: "AI Assistant", intro: "The central intelligence layer, organised around four specialised modes.", groups: [
    { name: "Chat", items: ["Conversational AI assistance", "Explanations and everyday questions", "Contextual conversations", "Saved conversation history"] },
    { name: "Research", items: ["Research topic exploration", "Quick and deep research options", "Source-supported research", "Academic citation preferences"] },
    { name: "Study", items: ["Academic explanations", "Learning assistance", "Subject and topic exploration", "Support for understanding difficult concepts"] },
    { name: "Write", items: ["Writing assistance", "Drafting and content development", "Academic and professional writing support", "Document-based assistance"] },
  ]},
  { number: "02", title: "Research Studio", intro: "A dedicated research experience for students who need more than a conventional AI response.", items: ["Research topic input", "Quick and Deep research modes", "Research history", "APA 7th edition", "MLA 9th edition", "Harvard referencing", "Chicago referencing"], note: "The objective is to make research more accessible while encouraging proper academic referencing and evidence-based work." },
  { number: "03", title: "Academic Hub", intro: "A central space for managing academic information and maintaining an overview of a student's educational activities.", items: ["Academic profile management", "Course registration and organisation", "Credit unit tracking", "Academic information management", "Access to relevant academic records"], note: "The Academic Hub provides the foundation for a more personalised student experience." },
  { number: "04", title: "Reminders and Task Management", intro: "An organisational workspace designed to help students stay ahead of their responsibilities.", items: ["Task management", "Assignment reminders", "Deadline tracking", "Pending task visibility", "Productivity nudges"], note: "The dashboard provides a quick overview of outstanding tasks and pending reminders." },
  { number: "05", title: "Timetable", intro: "A dedicated space for organising academic schedules.", items: ["Lectures", "Practical sessions and laboratories", "Study blocks", "Daily academic schedules"] },
  { number: "06", title: "Notebook", intro: "A personal knowledge and note-taking space where students can organise quick notes and academic information.", note: "The intention is to make information easier to capture, revisit and organise." },
  { number: "07", title: "Documents", intro: "A central workspace for managing academic materials and personal documents.", items: ["Course materials", "Academic drafts", "Document storage", "File accessibility", "AI-assisted document workflows"] },
  { number: "08", title: "Writing Humanizer", intro: "A writing refinement tool designed to transform stiff, repetitive or unnatural writing into clearer, more natural prose.", groups: [
    { name: "Writing styles", items: ["Natural", "Academic", "Professional", "Simple", "Analytical", "Persuasive", "Creative"] },
    { name: "Transformation strength", items: ["Light touch", "Balanced", "Thorough"] },
  ], note: "Students can provide descriptions of their preferred writing style to guide the transformation. The guiding principle is to preserve the original meaning, evidence and intended voice while improving readability." },
  { number: "09", title: "WhatsApp Monitor", intro: "An integration concept developed around one of the communication channels students already use extensively.", items: ["Assignment announcements", "Academic deadlines", "Important notices", "Lecture updates", "Relevant student communications"], note: "The idea is to help students organise relevant academic information received through forwarded WhatsApp notifications, reducing the possibility of important information getting lost in everyday conversations." },
  { number: "10", title: "Student Productivity Workspace", intro: "A unified environment connecting the different tools through a central dashboard and navigation system.", note: "Rather than treating each capability as an isolated product, Aunty Ire brings them together under one student-focused experience." },
];

const workflow = [
  { title: "Enter the ecosystem", text: "A student accesses their personal dashboard and gets an overview of academic activities, outstanding tasks and reminders." },
  { title: "Get intelligent assistance", text: "The student opens the AI Assistant and chooses the appropriate mode: Chat for everyday questions, Study for explanations, Research for academic exploration or Write for drafting assistance." },
  { title: "Explore and develop knowledge", text: "When working on an academic topic, the student can move into Research Studio, specify the research subject, select a research depth and choose a citation format." },
  { title: "Organise academic responsibilities", text: "The student can manage academic information, access their timetable, maintain notes and keep track of assignments and deadlines." },
  { title: "Refine and manage documents", text: "Writing and document-related tools provide an additional layer of assistance for academic materials and written work." },
];

const challenges = [
  { title: "Product scope and complexity", text: "Combining AI assistance, academic management, research, writing and productivity introduces considerable product complexity. The challenge was to keep the application understandable and accessible despite the number of capabilities.", lesson: "A successful ecosystem needs more than multiple features. It needs a coherent structure connecting them." },
  { title: "AI integration and limitations", text: "Specialised AI experiences raise questions around model capabilities, API availability, integration costs and usage limitations. The project also required thinking beyond ordinary conversational AI towards document intelligence, research workflows and contextual assistance.", lesson: "AI products must be designed around specific user problems rather than simply adding AI to existing interfaces." },
  { title: "WhatsApp integration constraints", text: "The WhatsApp Monitor concept introduced constraints around available integration methods. Access to historical messages, group directories and complete conversation data cannot simply be assumed through an ordinary integration. This required reconsidering notification forwarding and user-controlled information sharing.", lesson: "Product concepts must account for the technical and platform limitations of external services." },
  { title: "User experience and feature organisation", text: "With multiple modules operating within one ecosystem, navigation and information hierarchy became important design considerations. The challenge was to make the experience feel unified without making the interface unnecessarily complicated.", lesson: "Good product design is not just about how individual screens look; it is about how the entire experience works together." },
  { title: "Resource and development constraints", text: "Working with an AI-powered application builder introduced considerations around platform credits, API consumption and the cost of developing and maintaining multiple intelligent features.", lesson: "Building ambitious products requires balancing product vision with available resources and technical feasibility." },
];

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return { title: "Project not found" };
  const detail = details[slug];
  const description = detail?.overview ?? product.type;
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
    twitter: { card: "summary_large_image", title: `${product.name} | ${site.name}`, description, images: ["/opengraph-image"] },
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


  if (slug === "arinade-ai") {
    return (
      <main id="main-content" className="case-study-page arinade-case-study-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <div className="case-study-progress" aria-hidden="true"><span /></div>
        <div className="container case-study-container">
          <Link className="detail-back" href="/#work">← Back to Apps &amp; Products</Link>
          <section className="case-hero" aria-labelledby="arinade-title">
            <p className="case-eyebrow">02 / Project cover · AI product studio · SaaS</p>
            <div className="case-hero-grid">
              <div>
                <p className="case-overline">From idea to product</p>
                <h1 id="arinade-title">Arinade <span>AI</span><i>.</i></h1>
                <p className="case-tagline">Think it through. Build it better. Pitch it clearly.</p>
                <p className="case-lede">An AI-powered product-building workspace designed to help turn early ideas into researched, refined, buildable and pitch-ready digital products.</p>
                <div className="case-tags"><span>AI Product Studio</span><span>App Building</span><span>Research</span><span>Code Analysis</span></div>
                <a className="button button-primary arinade-live-link" href="https://arinade.base44.app/login" target="_blank" rel="noopener noreferrer">Visit live application <span aria-hidden="true">↗</span></a>
              </div>
              <div className="arinade-hero-art">
                <div className="arinade-glow" />
                <div className="arinade-orbit arinade-orbit-one" /><div className="arinade-orbit arinade-orbit-two" />
                <div className="arinade-mark">A<span>✦</span></div>
                <span className="arinade-float arinade-float-build">BUILD</span><span className="arinade-float arinade-float-research">RESEARCH</span><span className="arinade-float arinade-float-pitch">PITCH</span>
              </div>
            </div>
            <div className="case-cover-meta"><div><span>Project type</span><b>AI Product Development Workspace</b></div><div><span>Platform</span><b>Web Application · Base44</b></div><div><span>Status</span><b>Live application</b></div></div>
          </section>
          <section className="case-section" id="overview">
            <p className="case-section-index">02 / Project overview</p><div className="case-section-heading"><h2>Making the journey from <em>idea to execution.</em></h2><p>A connected workspace for the thinking, building and communication behind digital products.</p></div>
            <div className="case-prose-grid"><div><p>Building a digital product involves much more than writing a prompt or generating an interface. An idea needs to be understood, researched, tested against real constraints, translated into a useful experience and shaped into something that can actually be built.</p><p>For independent builders and early-stage founders, these stages can become fragmented across research tools, AI chats, design applications, code editors and presentation documents.</p></div><div><p>Arinade AI was conceived as a product-building assistant that brings these activities into a more connected workflow. It supports the journey from exploring an initial idea to refining the concept, planning an MVP, analysing project code and preparing a pitch.</p><p>The ambition is not simply to generate more software, but to help people make better product decisions at each stage.</p></div></div>
            <div className="case-vision"><span>THE VISION</span><p>Give builders one intelligent workspace to think through an idea, develop the product and communicate its value.</p></div>
            <div className="case-problem-solution"><article><span>THE PROBLEM</span><h3>Product building is fragmented.</h3><ul><li>Ideas are difficult to translate into clear requirements.</li><li>Research and validation are often disconnected from development.</li><li>Choosing the right platform and technical approach can be confusing.</li><li>Existing code needs context-aware review and improvement.</li><li>Product plans are not always easy to communicate to stakeholders.</li></ul></article><article><span>THE RESPONSE</span><h3>A connected product studio.</h3><p>Arinade AI brings ideation, research, planning, code analysis and pitching into one product-development journey.</p><p>It is designed to support the decisions around building—not just the act of generating code.</p></article></div>
          </section>
          <section className="case-section" id="features">
            <p className="case-section-index">03 / Features and capabilities</p><div className="case-section-heading"><h2>One workspace. <em>Every stage of the idea.</em></h2><p>A set of connected capabilities supporting product thinking and execution.</p></div>
            <div className="case-feature-grid">{arinadeCapabilities.map((feature)=><article className="case-feature" key={feature.number}><div className="case-feature-top"><span>{feature.number}</span><span>CAPABILITY</span></div><h3>{feature.title}</h3><p>{feature.intro}</p>{feature.items&&<ul>{feature.items.map(item=><li key={item}>{item}</li>)}</ul>}{feature.note&&<p className="case-feature-note">{feature.note}</p>}</article>)}</div>
          </section>
          <section className="case-section" id="interface">
            <p className="case-section-index">04 / User interface showcase</p><div className="case-section-heading"><h2>A focused environment for <em>creative problem-solving.</em></h2><p>The supplied product visuals show Arinade&apos;s interface direction across its studio, dashboard and product workflows.</p></div>
            <div className="case-visual-language"><div className="arinade-palette"><span/><span/><span/><span/><span/><span/></div><div><h3>The visual language</h3><p>Arinade uses a dark, high-contrast product-studio aesthetic built around deep midnight tones, electric violet, luminous purple and restrained pink highlights. Glowing gradients and rounded interface surfaces create energy, while clear typography and structured panels keep the experience focused on the work.</p><p>The visual direction positions Arinade as a modern AI workspace for makers—expressive and technical without feeling like a generic developer dashboard.</p></div></div>
          </section>
          <section className="case-section" id="workflow">
            <p className="case-section-index">05 / Product experience and workflow</p><div className="case-section-heading"><h2>From first thought to <em>presentable product.</em></h2><p>A practical sequence that connects exploration, development and communication.</p></div>
            <div className="case-timeline">{arinadeWorkflow.map((step,i)=><article key={step.title}><span className="case-step-number">0{i+1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</div>
            <div className="case-vision case-workflow-note"><span>THE PRODUCT-BUILDING LOOP</span><p>Research can sharpen the idea, planning can guide the build, code analysis can reveal what needs attention, and the pitch can communicate the value of the work.</p><small>The aim is to keep these stages connected rather than treating them as isolated tools.</small></div>
          </section>
          <section className="case-section" id="challenges">
            <p className="case-section-index">06 / Challenges and lessons</p><div className="case-section-heading"><h2>Building an assistant that understands <em>the whole process.</em></h2><p>Product lessons from connecting strategy, research, design, code and communication.</p></div>
            <div className="case-challenge-list">{arinadeChallenges.map((item,i)=><article key={item.title}><span>0{i+1}</span><div><h3>{item.title}</h3><p>{item.text}</p><blockquote><b>LESSON</b>{item.lesson}</blockquote></div></article>)}</div>
          </section>
          <section className="case-section" id="technology">
            <p className="case-section-index">07 / Technology and development</p><div className="case-section-heading"><h2>AI-assisted product development, <em>with context.</em></h2><p>Using an AI application-building platform to bring the product studio into a working web experience.</p></div>
            <div className="case-tech-panel"><div><span>PRIMARY DEVELOPMENT PLATFORM</span><strong>Base44</strong><small>AI-assisted application building</small></div><div className="case-tech-stack"><span>PRODUCT TECHNOLOGY AREAS</span><ul><li>Conversational AI workflows</li><li>Web research and information retrieval</li><li>Project and code-file analysis</li><li>Product planning and documentation</li><li>PDF pitch generation</li><li>AI-assisted UI/UX and development guidance</li><li>Platform and technology recommendations</li></ul></div></div>
            <div className="case-tech-copy"><p>Arinade AI is built on Base44, using an AI-assisted application-building approach to develop the product workspace. The product direction brings together conversational assistance, research, project context and document generation.</p><p>The broader workflow has been shaped around tools and platforms used in modern product development, including Base44, Lovable, Replit, Bolt, v0, Vercel, Supabase and Firebase. These are part of the platform knowledge and recommendation context—not a claim that every service is directly integrated into the live application.</p></div>
            <div className="case-role"><span>MY ROLE</span><p>I developed the product concept, mapped the product workflow, shaped the feature direction and led the AI-assisted build using Base44.</p><small>The project reflects my interest in product thinking, AI application development, research-led decision-making and turning ideas into practical digital experiences.</small></div>
          </section>
          <section className="case-conclusion" id="conclusion">
            <p className="case-section-index">08 / Project conclusion</p><p className="case-overline">Build with clarity. Improve with context.</p><h2>Ideas deserve<br/><em>more than a prompt.</em><br/>They deserve a process.</h2>
            <p>Arinade AI explores a more connected approach to building digital products—one that gives attention to the thinking, research and decisions that shape the final experience.</p>
            <p>By bringing idea development, research, planning, code analysis and pitching into one workspace, the product aims to make the journey from concept to execution more structured and accessible.</p>
            <strong>Arinade AI is built around one belief: better products begin with better thinking.</strong>
            <div className="case-conclusion-footer"><span>ARINADE AI / PRODUCT CASE STUDY</span><a href="https://arinade.base44.app/login" target="_blank" rel="noopener noreferrer">Visit Arinade AI ↗</a></div>
          </section>
        </div>
      </main>
    );
  }


  if (slug === "home-find") {
    return (
      <main id="main-content" className="case-study-page homefind-case-study-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\\\u003c") }} />
        <div className="case-study-progress" aria-hidden="true"><span /></div>
        <div className="container case-study-container">
          <Link className="detail-back" href="/#work">← Back to Apps &amp; Products</Link>

          <section className="case-hero" aria-labelledby="homefind-title">
            <p className="case-eyebrow">05 / Product case study · PropTech · Marketplace</p>
            <div className="case-hero-grid homefind-cover-grid">
              <div>
                <p className="case-overline">Property discovery, made clearer</p>
                <h1 id="homefind-title">Home<span>Find</span><i>.</i></h1>
                <p className="case-tagline">Your next property starts here.</p>
                <p className="case-lede">A web-first property marketplace bringing location-led discovery, visual listings and practical affordability tools into one experience—starting in Lagos, with a wider Nigerian market in view.</p>
                <div className="case-tags"><span>PropTech</span><span>Real estate</span><span>Marketplace</span><span>Web application</span></div>
                <a className="button button-primary homefind-live-link" href="https://preview--home-find-hunt.lovable.app/" target="_blank" rel="noopener noreferrer">Explore HomeFind preview <span aria-hidden="true">↗</span></a>
              </div>
              <aside className="homefind-cover-panel" aria-label="HomeFind product summary">
                <div className="homefind-cover-panel-top"><span>PRODUCT SNAPSHOT</span><span>01 — 05</span></div>
                <p className="homefind-cover-statement">Find a place.<br/><em>Understand the options.</em></p>
                <div className="homefind-cover-categories">
                  <span>Homes</span><span>Student accommodation</span><span>Land</span><span>Offices</span><span>Shops</span>
                </div>
                <div className="homefind-cover-footer"><span>INITIAL MARKET</span><strong>Lagos, Nigeria</strong></div>
              </aside>
            </div>
            <div className="case-cover-meta">
              <div><span>Product type</span><b>Property discovery marketplace</b></div>
              <div><span>Build platform</span><b>Lovable · Web-first</b></div>
              <div><span>Project status</span><b>In development</b></div>
            </div>
          </section>

          <section className="case-section" id="overview">
            <p className="case-section-index">02 / Project overview</p>
            <div className="case-section-heading"><h2>Making property search feel <em>less fragmented.</em></h2><p>A single starting point for discovering, comparing and evaluating different kinds of property.</p></div>
            <div className="case-prose-grid">
              <div><p>Property discovery can become unnecessarily difficult when listings are spread across different channels, essential details are inconsistent and people have to ask repeated questions before they can compare their options. The challenge is not simply finding a listing; it is understanding whether a property is relevant, suitable and financially realistic.</p><p>HomeFind is being developed as a property discovery marketplace with a Lagos-first approach and a structure intended to support wider coverage across Nigeria.</p></div>
              <div><p>The product brings location search, property categories, visual listing cards and practical filters into a connected browsing experience. It also introduces financial planning tools so that a search can consider affordability—not just the advertised price.</p><p>The wider marketplace direction supports property seekers, real-estate agents and owners listing their own properties, with advertising treated as a distinct part of the ecosystem.</p></div>
            </div>
            <div className="case-vision"><span>THE PRODUCT VISION</span><p>Help people move from “what is available?” to “which option actually works for me?” with clearer property information and more useful discovery tools.</p></div>
            <div className="case-problem-solution">
              <article><span>THE PROBLEM SPACE</span><h3>Too much searching. Not enough clarity.</h3><ul><li>Property options are encountered across disconnected channels.</li><li>Location, price and property details can be difficult to compare consistently.</li><li>People need filters that reflect practical requirements, not just broad categories.</li><li>Renters and buyers need a clearer way to think about affordability.</li></ul></article>
              <article><span>THE PRODUCT RESPONSE</span><h3>Discovery with decision support.</h3><p>HomeFind combines location-led search, category browsing, image-forward listings, practical filters and affordability calculators in one responsive web experience.</p><p>It is designed to make the first stages of a property decision more organised while giving advertisers a clearer way to present relevant properties.</p></article>
            </div>
          </section>

          <section className="case-section" id="features">
            <p className="case-section-index">03 / Features and capabilities</p>
            <div className="case-section-heading"><h2>From broad search to <em>better shortlists.</em></h2><p>The current preview and supplied walkthrough inform the product capabilities described here. Roadmap items are identified separately.</p></div>
            <div className="case-feature-grid">
              <article className="case-feature"><div className="case-feature-top"><span>01</span><span>DISCOVERY</span></div><h3>Location-led search</h3><p>Search begins with the place a person wants to live, work or invest in.</p><ul><li>Search by city, area or street</li><li>Location-first discovery</li><li>Clear entry points from the homepage and browsing experience</li></ul></article>
              <article className="case-feature"><div className="case-feature-top"><span>02</span><span>CATEGORIES</span></div><h3>Multiple property types</h3><p>Category choices help visitors focus on the kind of property they need.</p><ul><li>Houses and apartments</li><li>Hostels and student accommodation</li><li>Land</li><li>Offices</li><li>Shops and commercial spaces</li><li>Rent and sale options</li></ul></article>
              <article className="case-feature"><div className="case-feature-top"><span>03</span><span>LISTING EXPERIENCE</span></div><h3>Visual property listings</h3><p>Image-led cards make it easier to scan options before opening an individual listing.</p><ul><li>Property photographs and image counts</li><li>Price and rental period</li><li>Property title and location</li><li>Relevant room, floor or land details</li><li>Clear category and transaction labels</li></ul></article>
              <article className="case-feature"><div className="case-feature-top"><span>04</span><span>REFINEMENT</span></div><h3>Practical search filters</h3><p>Filters help turn a broad set of listings into a more relevant shortlist.</p><ul><li>Budget range</li><li>Room count where applicable</li><li>Water, power and security</li><li>Parking and internet</li><li>Furnishing and other property amenities</li><li>Reset filters</li></ul></article>
              <article className="case-feature"><div className="case-feature-top"><span>05</span><span>AFFORDABILITY</span></div><h3>Rent affordability calculator</h3><p>A planning tool that considers income and commitments alongside the rent being considered.</p><ul><li>Monthly take-home income</li><li>Existing monthly commitments</li><li>Annual rent under consideration</li><li>Suggested comfortable rent range</li><li>Monthly equivalent and savings context</li></ul></article>
              <article className="case-feature"><div className="case-feature-top"><span>06</span><span>FINANCIAL PLANNING</span></div><h3>Mortgage calculator</h3><p>A repayment view for exploring the financial implications of a potential mortgage.</p><ul><li>Loan amount and repayment assumptions</li><li>Estimated monthly repayment</li><li>Total interest and amount repayable</li><li>Income context for planning</li></ul></article>
            </div>
            <div className="case-mobile-note homefind-feature-note"><b>Product principle</b><p>Show the information people need to make an initial comparison, then make it easy to refine the search. The interface should reduce friction without overwhelming the visitor with controls.</p></div>
          </section>

          <section className="case-section" id="experience">
            <p className="case-section-index">04 / Product experience</p>
            <div className="case-section-heading"><h2>A search journey built around <em>real decisions.</em></h2><p>The product experience connects discovery, evaluation and financial consideration.</p></div>
            <div className="case-timeline">
              <article><span className="case-step-number">01</span><div><h3>Start with a location</h3><p>Visitors enter a city, area or street to focus the search around where they want to be.</p></div></article>
              <article><span className="case-step-number">02</span><div><h3>Select the property type</h3><p>They choose the relevant category—residential, student accommodation, land or commercial—and whether they are looking to rent or buy.</p></div></article>
              <article><span className="case-step-number">03</span><div><h3>Scan the available options</h3><p>Visual cards bring photographs, price, location and key property details together for faster comparison.</p></div></article>
              <article><span className="case-step-number">04</span><div><h3>Refine the shortlist</h3><p>Budget, room and amenity filters help narrow the results around the visitor&apos;s requirements.</p></div></article>
              <article><span className="case-step-number">05</span><div><h3>Consider affordability</h3><p>Rent and mortgage calculators add financial context to the property decision.</p></div></article>
            </div>
          </section>

          <section className="case-section" id="marketplace">
            <p className="case-section-index">05 / Marketplace model</p>
            <div className="case-section-heading"><h2>Three participant groups. <em>One marketplace.</em></h2><p>A role structure that keeps the product understandable while serving both sides of property discovery.</p></div>
            <div className="case-problem-solution">
              <article><span>PROPERTY SEEKERS</span><h3>Discover and compare.</h3><p>Explore categories, search by location, filter options and evaluate listings. The product direction includes saved properties and clear ways to contact the advertiser.</p></article>
              <article><span>AGENTS AND OWNERS</span><h3>Present properties.</h3><p>Real-estate agents and owners listing their own properties are treated as one advertiser group, with structured property information, pricing, location and photographs.</p></article>
            </div>
            <div className="case-vision"><span>ADVERTISERS</span><p>Property-related businesses can use distinct advertising placements. Paid promotion should remain recognisable as advertising rather than being confused with ordinary organic listings.</p></div>
            <div className="case-tech-copy"><p>The intended role model has three groups: property seekers, real-estate agents (including owners listing their own properties), and advertisers. There is no separate landlord account type in the product model.</p></div>
          </section>

          <section className="case-section" id="design">
            <p className="case-section-index">06 / Visual identity and UI/UX</p>
            <div className="case-section-heading"><h2>A calm, confident <em>property experience.</em></h2><p>Designed to feel approachable, trustworthy and practical, with the property imagery—not decoration—doing the visual work.</p></div>
            <div className="case-visual-language homefind-visual-language">
              <div className="homefind-palette"><span/><span/><span/><span/><span/></div>
              <div><h3>Forest green, warm ivory and muted gold</h3><p>Forest green anchors navigation and primary actions. Warm ivory gives the interface a softer canvas, while muted gold is reserved for selected highlights and small moments of emphasis. Clean white cards and restrained shadows keep listings easy to scan.</p><p>Rounded components, clear hierarchy and generous spacing support a mobile-friendly browsing experience. The identity should feel like a considered property product—not a generic directory or a decorative logo exercise.</p></div>
            </div>
          </section>

          <section className="case-section" id="development">
            <p className="case-section-index">07 / Development approach</p>
            <div className="case-section-heading"><h2>Web-first, <em>Lagos-first, nationwide-ready.</em></h2><p>Start with a focused market and build a structure that can expand responsibly.</p></div>
            <div className="case-tech-panel">
              <div><span>BUILD PLATFORM</span><strong>Lovable</strong><small>AI-assisted web application development</small></div>
              <div className="case-tech-stack"><span>PRODUCT FOUNDATIONS</span><ul><li>Responsive web application</li><li>Location and category-led discovery</li><li>Property listing and search filters</li><li>Affordability and mortgage tools</li><li>Role-based marketplace structure</li><li>Listing quality and moderation direction</li><li>Search-friendly location content</li></ul></div>
            </div>
            <div className="case-tech-copy"><p>The product is being developed as a web-first marketplace, with Lagos as the initial market and the information architecture intended to support wider Nigerian coverage.</p><p>The supplied walkthrough demonstrates the public discovery interface and financial calculators. Accounts, advertiser workflows, direct phone or WhatsApp contact, built-in messaging, moderation operations and broader marketplace administration remain part of the wider product direction unless verified in the live preview.</p></div>
            <div className="case-role"><span>PRODUCT DIRECTION</span><p>HomeFind is a product initiative focused on making property discovery more organised and helping people evaluate options with better context.</p><small>Its development priorities are clarity, mobile usability, useful property information, trust and a marketplace model that can scale beyond the initial launch area.</small></div>
          </section>

          <section className="case-section" id="challenges">
            <p className="case-section-index">08 / Challenges and lessons</p>
            <div className="case-section-heading"><h2>Designing for a high-consideration <em>decision.</em></h2><p>Property search is not a casual browse. The interface has to support comparison, confidence and practical constraints.</p></div>
            <div className="case-challenge-list">
              <article><span>01</span><div><h3>Balancing breadth and focus</h3><p>Residential, student, land and commercial searches have different information needs. A single marketplace must support those differences without making the experience feel fragmented.</p><blockquote><b>LESSON</b>Use a shared discovery framework while allowing category-specific details where they matter.</blockquote></div></article>
              <article><span>02</span><div><h3>Making listings comparable</h3><p>People cannot make useful comparisons when prices, locations, images and property details are presented inconsistently.</p><blockquote><b>LESSON</b>Structured listing information is a core product feature, not merely a publishing form.</blockquote></div></article>
              <article><span>03</span><div><h3>Building trust into discovery</h3><p>Property decisions involve significant money and personal risk. The product must avoid implying that a listing is verified unless an actual verification process supports that claim.</p><blockquote><b>LESSON</b>Trust requires clear information, transparent status labels and operational moderation—not visual polish alone.</blockquote></div></article>
              <article><span>04</span><div><h3>Supporting financial reality</h3><p>The advertised price is only one part of affordability. Renters and buyers need tools that help them think about income, commitments and repayment assumptions.</p><blockquote><b>LESSON</b>Decision-support tools can make a marketplace more useful than a simple directory of listings.</blockquote></div></article>
            </div>
          </section>

          <section className="case-conclusion" id="conclusion">
            <p className="case-section-index">09 / Project conclusion</p>
            <p className="case-overline">Discover. Compare. Find home.</p>
            <h2>Your next property<br/><em>starts here.</em></h2>
            <p>HomeFind brings property discovery, listing information and affordability planning into one accessible web experience. It is being shaped around the practical questions people ask when searching for a place to live, study, work, invest or build.</p>
            <p>The ambition is not simply to show more listings. It is to make the options easier to understand, compare and act on—starting in Lagos and growing across Nigeria.</p>
            <strong>HomeFind is building a clearer starting point for property decisions.</strong>
            <div className="case-conclusion-footer"><span>HOMEFIND / PRODUCT CASE STUDY</span><a href="https://preview--home-find-hunt.lovable.app/" target="_blank" rel="noopener noreferrer">Explore product preview ↗</a></div>
          </section>
        </div>
      </main>
    );
  }

  if (slug !== "aunty-ire-ai") {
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
          <section className="detail-panel"><p className="section-kicker">Project status &amp; scope</p><h2>Where the project stands</h2><p>{detail.statusNote}</p></section>
          <p className="detail-note">This case study will be expanded as verified product decisions, screenshots, implementation details and outcomes become available.</p>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="case-study-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="case-study-progress" aria-hidden="true"><span /></div>
      <div className="container case-study-container">
        <Link className="detail-back" href="/#work">← Back to Apps &amp; Products</Link>

        <section className="case-hero" aria-labelledby="case-title">
          <p className="case-eyebrow">01 / Project cover · AI application · EdTech</p>
          <div className="case-hero-grid">
            <div>
              <p className="case-overline">A student-focused digital ecosystem</p>
              <h1 id="case-title">Aunty <span>Ire</span><i>.</i></h1>
              <p className="case-tagline">More than an AI assistant. A smarter way to navigate student life.</p>
              <p className="case-lede">An AI-powered student ecosystem bringing academic assistance, research, learning, writing and everyday productivity into one connected experience.</p>
              <div className="case-tags"><span>AI Application</span><span>EdTech</span><span>SaaS</span><span>Productivity</span></div>
              <a className="button button-primary case-live-link" href="https://auntyire.base44.app" target="_blank" rel="noopener noreferrer">Visit live application <span aria-hidden="true">↗</span></a>
            </div>
            <div className="case-hero-art" aria-label="Abstract illustration representing connected student tools">
              <div className="case-orbit orbit-a" /><div className="case-orbit orbit-b" /><div className="case-orbit orbit-c" />
              <div className="case-core"><span>AI</span><small>STUDENT ECOSYSTEM</small></div>
              <span className="case-float float-chat">CHAT</span><span className="case-float float-study">STUDY</span><span className="case-float float-write">WRITE</span><span className="case-float float-research">RESEARCH</span>
            </div>
          </div>
          <div className="case-cover-meta"><div><span>Project type</span><b>Product Design &amp; Development</b></div><div><span>Platform</span><b>Web Application</b></div><div><span>Status</span><b>Live application</b></div></div>
        </section>

        <section className="case-section" id="overview">
          <p className="case-section-index">02 / Project overview</p><div className="case-section-heading"><h2>Rethinking the <em>student experience.</em></h2><p>One connected environment for the many moving parts of university life.</p></div>
          <div className="case-prose-grid"><div><p>University life involves much more than attending lectures and passing examinations. Students constantly navigate assignments, research, deadlines, lecture materials, personal responsibilities and the pressure to stay organised.</p><p>Yet, these activities are often scattered across different platforms, applications and communication channels.</p><p>Aunty Ire was conceived to address this fragmentation.</p></div><div><p>The idea was to create a connected digital environment where students could access intelligent academic assistance, organise their responsibilities, manage learning materials and stay on top of their everyday academic activities without constantly switching between disconnected tools.</p><p>Rather than building another standalone AI chatbot, the vision was to develop a student-focused ecosystem that combines artificial intelligence with practical academic and productivity tools.</p></div></div>
          <div className="case-vision"><span>THE VISION</span><p>To create a more connected student experience where intelligence, academic management and productivity work together.</p></div>
          <div className="case-problem-solution"><article><span>THE PROBLEM</span><h3>Student life is fragmented.</h3><ul><li>Fragmented academic and productivity tools.</li><li>Difficulty finding and organising learning materials.</li><li>Time-consuming research and academic writing.</li><li>Missed assignments, deadlines and important announcements.</li><li>Limited access to personalised academic assistance.</li><li>The challenge of balancing academic responsibilities with everyday life.</li></ul></article><article><span>THE SOLUTION</span><h3>A connected student workspace.</h3><p>Aunty Ire brings these needs into one environment, combining AI-powered assistance with an integrated academic and productivity workspace.</p><p>The goal is simple: make student life more manageable, organised and productive.</p></article></div>
        </section>

        <section className="case-section" id="features">
          <p className="case-section-index">03 / Features and capabilities</p><div className="case-section-heading"><h2>One ecosystem. <em>Multiple possibilities.</em></h2><p>Interconnected capabilities addressing different aspects of the student experience.</p></div>
          <div className="case-feature-grid">{capabilities.map((feature) => <article className="case-feature" key={feature.number}><div className="case-feature-top"><span>{feature.number}</span><span>CAPABILITY</span></div><h3>{feature.title}</h3><p>{feature.intro}</p>{feature.groups?.map((group) => <div className="case-feature-group" key={group.name}><h4>{group.name}</h4><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></div>)}{feature.items && <ul>{feature.items.map((item) => <li key={item}>{item}</li>)}</ul>}{feature.note && <p className="case-feature-note">{feature.note}</p>}</article>)}</div>
        </section>

        <section className="case-section" id="interface">
          <p className="case-section-index">04 / User interface showcase</p><div className="case-section-heading"><h2>Designed around clarity, <em>simplicity and accessibility.</em></h2><p>A welcoming interface that feels approachable rather than technical or overwhelming.</p></div>
          <div className="case-visual-language"><div className="case-palette"><span style={{background:"#F4F0E8"}}/><span style={{background:"#BDEFE2"}}/><span style={{background:"#B8E8EE"}}/><span style={{background:"#D9D0F4"}}/><span style={{background:"#171F35"}}/><span style={{background:"#33323D"}}/></div><div><h3>The visual language</h3><p>Warm ivory and soft neutral backgrounds meet mint and aqua accents, lavender and subtle pastel gradients, and deep navy and charcoal typography. Generous spacing, rounded components, minimal iconography and understated shadows keep the experience calm and legible.</p><p>Expressive serif headings are paired with clean sans-serif interface text, balancing personality with functionality.</p></div></div>
          <div className="case-ui-grid"><article className="case-ui-card ui-dashboard"><div className="ui-label">01 / HOME DASHBOARD</div><div className="ui-window"><div className="ui-window-top"><i/><i/><i/><span>Good morning, student</span></div><div className="ui-greeting">Your day, <b>in focus.</b></div><div className="ui-mini-grid"><div><small>UPCOMING</small><b>03 classes</b></div><div><small>TO DO</small><b>05 tasks</b></div><div><small>REMINDERS</small><b>02 alerts</b></div></div><div className="ui-ai-bar">✳ &nbsp; Open AI Studio <span>↗</span></div></div><h3>The dashboard</h3><p>A personalised overview of academic activities, task summaries, classes and pending reminders, with a prominent AI Studio entry point.</p></article>
          <article className="case-ui-card ui-workspace"><div className="ui-label">02 / STUDENT WORKSPACE</div><div className="ui-window"><div className="ui-window-top"><i/><i/><i/><span>Your workspace</span></div><div className="ui-workspace-grid">{["Reminders","Academics","WhatsApp","Timetable","Notebook","Documents"].map((x,i)=><div key={x}><b>{["◷","▤","◉","▦","✎","▧"][i]}</b><span>{x}</span></div>)}</div></div><h3>The student workspace</h3><p>Reminders, Academics, WhatsApp Monitor, Timetable, Notebook and Documents arranged in a structured card-based layout.</p></article>
          <article className="case-ui-card ui-assistant"><div className="ui-label">03 / AI ASSISTANT</div><div className="ui-window"><div className="ui-window-top"><i/><i/><i/><span>AI Assistant</span></div><div className="ui-mode-row"><b>Chat</b><span>Research</span><span>Study</span><span>Write</span></div><div className="ui-chat-bubble">What would you like to work on today?</div><div className="ui-chat-input">Ask Aunty Ire anything…　＋</div></div><h3>The AI Assistant</h3><p>Four clearly differentiated modes, conversational interaction, document attachments and saved conversation access.</p></article>
          <article className="case-ui-card ui-research"><div className="ui-label">04 / RESEARCH &amp; HUMANIZER</div><div className="ui-window"><div className="ui-window-top"><i/><i/><i/><span>Research Studio</span></div><div className="ui-field">Enter your research topic…</div><div className="ui-option-row"><b>Quick</b><span>Deep research</span></div><div className="ui-option-row"><span>APA 7</span><span>MLA 9</span><span>Harvard</span></div></div><h3>Specialised AI interfaces</h3><p>Research provides configurable depth and citation preferences, while Humanizer offers writing-style, transformation-strength and voice controls.</p></article></div>
          <div className="case-mobile-note"><b>Mobile-first experience</b><p>The supplied interface concepts demonstrate a mobile-oriented experience, with persistent bottom navigation and simplified access to major application sections. The intention is to make the platform convenient across everyday student activities.</p></div>
        </section>

        <section className="case-section" id="workflow">
          <p className="case-section-index">05 / Product experience and workflow</p><div className="case-section-heading"><h2>From fragmented activities to <em>connected experiences.</em></h2><p>Different student activities should complement one another, not compete for attention.</p></div>
          <div className="case-timeline">{workflow.map((step,i)=><article key={step.title}><span className="case-step-number">0{i+1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</div>
          <div className="case-vision case-workflow-note"><span>A CONNECTED PRODUCT EXPERIENCE</span><p>The larger ambition is to make these experiences work together. An academic announcement could eventually become a reminder, a research task could lead into the writing workspace, and a document could become part of a student&apos;s organised academic materials.</p><small>This interconnected approach distinguishes Aunty Ire from a collection of unrelated student applications.</small></div>
        </section>

        <section className="case-section" id="challenges">
          <p className="case-section-index">06 / Challenges and lessons</p><div className="case-section-heading"><h2>Building beyond the <em>conventional AI chatbot.</em></h2><p>Product decisions shaped by complexity, constraints and the realities of building with AI.</p></div>
          <div className="case-challenge-list">{challenges.map((item,i)=><article key={item.title}><span>0{i+1}</span><div><h3>{item.title}</h3><p>{item.text}</p><blockquote><b>LESSON</b>{item.lesson}</blockquote></div></article>)}</div>
        </section>

        <section className="case-section" id="technology">
          <p className="case-section-index">07 / Technology and development</p><div className="case-section-heading"><h2>Turning a product vision into <em>a digital experience.</em></h2><p>Using AI-assisted application building while keeping product thinking and experience design at the centre.</p></div>
          <div className="case-tech-panel"><div><span>PRIMARY DEVELOPMENT PLATFORM</span><strong>Base44</strong><small>AI-assisted application building</small></div><div className="case-tech-stack"><span>CORE TECHNOLOGY AREAS</span><ul><li>AI application development</li><li>Conversational AI</li><li>Retrieval-Augmented Generation (RAG) concepts</li><li>Document processing and management</li><li>Research and information retrieval</li><li>External API integrations</li><li>Productivity and workflow automation</li></ul></div></div>
          <div className="case-tech-copy"><p>Aunty Ire was developed using an AI-assisted application-building approach, with Base44 serving as the primary development platform. The project explores how modern AI development tools can accelerate the creation of complex application experiences while still requiring deliberate product thinking, interface design and architectural decisions.</p><p>RAG was considered for the academic FAQ experience, allowing responses to draw from a relevant knowledge base rather than relying entirely on general model knowledge. The wider technical direction also explored how specialised AI capabilities could be connected through a shared assistant experience.</p></div>
          <div className="case-role"><span>MY ROLE</span><p>I drove the product concept, feature planning, experience direction and development decisions, using AI-assisted building tools to translate the vision into an application.</p><small>The project reflects my interest in the intersection of product thinking, artificial intelligence, user experience and practical digital solutions.</small></div>
        </section>

        <section className="case-conclusion" id="conclusion">
          <p className="case-section-index">08 / Project conclusion</p><p className="case-overline">Making student life more connected.</p><h2>One student.<br/><em>One connected ecosystem.</em><br/>Endless possibilities.</h2>
          <p>Aunty Ire represents an exploration of what a student-focused digital ecosystem can become when artificial intelligence is combined with academic and productivity tools.</p>
          <p>The project moves beyond the idea of building another chatbot. It explores a more connected approach to student life, where research, learning, writing, academic management and everyday organisation can coexist within one environment.</p>
          <p>More importantly, it demonstrates the importance of approaching digital products from the perspective of real user needs, rather than starting with technology alone.</p>
          <p>The broader vision is to create an ecosystem that grows alongside students, supporting them not only in their academic responsibilities but also in their personal development and everyday experiences.</p>
          <strong>Aunty Ire is built around one simple idea: students deserve a smarter, more connected way to navigate their academic journey.</strong>
          <div className="case-conclusion-footer"><span>AUNTY IRE / PRODUCT CASE STUDY</span><Link href="/#work">Explore more projects ↗</Link></div>
        </section>
      </div>
    </main>
  );
}
