import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, site } from "@/lib/site";

type CaseStudyImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  className: string;
};

type ProjectDetail = {
  overview: string;
  focus: string;
  statusNote: string;
  arinade?: {
    strapline: string;
    challenge: string;
    approach: string;
    capabilities: string[];
    workflow: { title: string; description: string }[];
    role: string;
    images: CaseStudyImage[];
  };
};

type Props = { params: Promise<{ slug: string }> };

const auntyIre = {
  overview: "An AI-powered student ecosystem bringing academic assistance, research, learning, writing and everyday productivity into one connected experience.",
  focus: "AI assistance, research, academic organisation, writing and student productivity.",
  statusNote: "Aunty Ire is in development. This case study presents the product vision, planned capabilities and design direction; it does not imply that every described feature is already released.",
};

const details: Record<string, ProjectDetail> = {
  "aunty-ire-ai": auntyIre,
  "arinade-ai": {
    overview: "An AI product-building workspace concept designed to help developers and vibe coders move from an initial idea toward research, validation and an MVP.",
    focus: "Idea exploration, research, product validation, workspace organisation and MVP planning.",
    statusNote: "Arinade AI is in development. This case study documents the product direction and selected interface work; it does not imply that every capability shown is production-ready.",
    arinade: {
      strapline: "From an early idea to a clearer path towards building.",
      challenge: "Turning an idea into a useful digital product involves more than writing code. Product builders need to explore the problem, organise requirements, make decisions about scope and keep the build process understandable as the project evolves.",
      approach: "Arinade AI explores a connected workspace for that process. The product direction brings AI-assisted thinking and product-building activities into one environment, helping users move from an initial concept towards a more structured build plan.",
      capabilities: [
        "Explore and clarify an initial product idea",
        "Organise research and early product thinking",
        "Shape requirements and potential features",
        "Support a more structured building workflow",
        "Keep the product direction and working context connected",
      ],
      workflow: [
        { title: "Start with the idea", description: "Describe the problem, audience or product concept that needs to be explored." },
        { title: "Build understanding", description: "Use a more organised workspace to examine the idea and develop its direction." },
        { title: "Shape the product", description: "Bring the emerging requirements and capabilities into a clearer product structure." },
        { title: "Move towards an MVP", description: "Use the organised direction as a foundation for deciding what to build first." },
      ],
      role: "I shaped the product concept, experience direction and feature scope, exploring how AI-assisted product thinking could be brought into a practical building workspace.",
      images: [
        { src: "/images/projects/arinade-ai/01-workspace-overview.png", alt: "Arinade AI workspace overview showing the product's main working environment.", caption: "The workspace — the central environment for product-building activity.", width: 1199, height: 1312, className: "arinade-image-workspace" },
        { src: "/images/projects/arinade-ai/02-product-interface.webp", alt: "Arinade AI product interface showing a view of the application's user experience.", caption: "The product interface — a closer look at the application experience.", width: 1536, height: 1024, className: "arinade-image-interface" },
        { src: "/images/projects/arinade-ai/03-building-workflow.png", alt: "Arinade AI building workflow screen illustrating the process of moving a product forward.", caption: "The building workflow — organising the steps between idea and implementation.", width: 1199, height: 1312, className: "arinade-image-workflow" },
        { src: "/images/projects/arinade-ai/04-capabilities.png", alt: "Arinade AI capabilities screen presenting areas of functionality within the product.", caption: "Product capabilities — the functions being explored within Arinade AI.", width: 1199, height: 1312, className: "arinade-image-capabilities" },
        { src: "/images/projects/arinade-ai/05-product-experience.png", alt: "Arinade AI product experience screen showing another view of the application in use.", caption: "The product experience — bringing the workspace together into a coherent flow.", width: 1536, height: 1024, className: "arinade-image-experience" },
      ],
    },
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

function ArinadeCaseStudy({ product, detail }: { product: (typeof products)[number]; detail: ProjectDetail }) {
  const study = detail.arinade;
  const heroImage = study?.images[0];
  if (!study || !heroImage) return null;
  const galleryImages = study.images.slice(1);

  return (
    <main id="main-content" className="detail-page arinade-case-study">
      <div className="container arinade-container">
        <Link className="detail-back arinade-back" href="/#work">← Back to projects</Link>
        <header className="arinade-hero">
          <div className="arinade-hero-copy">
            <p className="arinade-eyebrow"><span /> PRODUCT CASE STUDY / 02</p>
            <h1>Arinade <span>AI.</span></h1>
            <p className="arinade-strapline">{study.strapline}</p>
            <p className="arinade-intro">{detail.overview}</p>
            <div className="arinade-tags"><span>AI product workspace</span><span>Product building</span><span>In development</span></div>
          </div>
          <figure className="arinade-hero-visual">
            <div className="arinade-image-frame">
              <Image src={heroImage.src} alt={heroImage.alt} width={heroImage.width} height={heroImage.height} priority sizes="(max-width: 760px) 100vw, 48vw" className="arinade-screenshot" />
            </div>
            <figcaption><span>01 / 05</span>{heroImage.caption}</figcaption>
          </figure>
          <dl className="arinade-meta">
            <div><dt>Category</dt><dd>{product.type}</dd></div>
            <div><dt>Product focus</dt><dd>{detail.focus}</dd></div>
            <div><dt>Current status</dt><dd>{product.status}</dd></div>
          </dl>
        </header>

        <section className="arinade-section arinade-overview" aria-labelledby="arinade-overview-title">
          <div className="arinade-section-label"><span>01</span> THE PRODUCT IDEA</div>
          <div className="arinade-two-column">
            <h2 id="arinade-overview-title">Building a product takes more than <em>building features.</em></h2>
            <div><p>{study.challenge}</p><p>{study.approach}</p></div>
          </div>
        </section>

        <section className="arinade-section" aria-labelledby="arinade-capabilities-title">
          <div className="arinade-section-label"><span>02</span> PRODUCT DIRECTION</div>
          <div className="arinade-section-heading">
            <h2 id="arinade-capabilities-title">A more connected way to <em>move ideas forward.</em></h2>
            <p>Capabilities being explored as part of the Arinade AI product direction.</p>
          </div>
          <ul className="arinade-capability-list">
            {study.capabilities.map((capability, index) => <li key={capability}><span>0{index + 1}</span><p>{capability}</p><b aria-hidden="true">↗</b></li>)}
          </ul>
        </section>

        <section className="arinade-gallery-section" aria-labelledby="arinade-gallery-title">
          <div className="arinade-section-label"><span>03</span> SELECTED PRODUCT SCREENS</div>
          <div className="arinade-section-heading">
            <h2 id="arinade-gallery-title">Inside the <em>Arinade experience.</em></h2>
            <p>Five selected screens, presented at different scales to give the interface room to breathe.</p>
          </div>
          <div className="arinade-editorial-gallery">
            {galleryImages.map((item, index) => (
              <figure className={`arinade-gallery-item ${item.className}`} key={item.src}>
                <div className="arinade-image-frame">
                  <Image src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" sizes={index === 0 || index === 2 ? "(max-width: 760px) 100vw, 68vw" : "(max-width: 760px) 100vw, 48vw"} className="arinade-screenshot" />
                </div>
                <figcaption><span>0{index + 2} / 05</span>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="arinade-section" aria-labelledby="arinade-workflow-title">
          <div className="arinade-section-label"><span>04</span> PRODUCT WORKFLOW</div>
          <div className="arinade-section-heading">
            <h2 id="arinade-workflow-title">From first thought to <em>first build.</em></h2>
            <p>A proposed flow for turning an early product idea into a more actionable direction.</p>
          </div>
          <div className="arinade-workflow">
            {study.workflow.map((step, index) => <article key={step.title}><span>0{index + 1}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></article>)}
          </div>
        </section>

        <section className="arinade-conclusion">
          <p className="arinade-section-label"><span>05</span> ROLE &amp; STATUS</p>
          <h2>Making the journey from idea to product <em>more intentional.</em></h2>
          <p>{study.role}</p>
          <div className="arinade-status-note"><span>DEVELOPMENT STATUS</span><p>{detail.statusNote}</p></div>
          <div className="arinade-footer"><span>ARINADE AI / PRODUCT CASE STUDY</span><Link href="/#work">Explore other projects ↗</Link></div>
        </section>
      </div>
    </main>
  );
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
    return <ArinadeCaseStudy product={product} detail={detail} />;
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
            </div>
            <div className="case-hero-art" aria-label="Abstract illustration representing connected student tools">
              <div className="case-orbit orbit-a" /><div className="case-orbit orbit-b" /><div className="case-orbit orbit-c" />
              <div className="case-core"><span>AI</span><small>STUDENT ECOSYSTEM</small></div>
              <span className="case-float float-chat">CHAT</span><span className="case-float float-study">STUDY</span><span className="case-float float-write">WRITE</span><span className="case-float float-research">RESEARCH</span>
            </div>
          </div>
          <div className="case-cover-meta"><div><span>Project type</span><b>Product Design &amp; Development</b></div><div><span>Platform</span><b>Web Application</b></div><div><span>Status</span><b>In development</b></div></div>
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
