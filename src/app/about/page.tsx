import type { Metadata } from "next";
import Link from "next/link";
import { navigation, site } from "@/lib/site";
import { Reveal, ScrollProgressBar } from "@/components/motion/PortfolioMotion";
import SiteNavigation from "@/components/navigation/SiteNavigation";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Hotepo Setonyon, a Mass Communication student, writer and digital product builder bringing storytelling, creativity and technology together.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Hotepo Setonyon",
    description:
      "The journey, capabilities and projects behind Hotepo Setonyon's work across communication, creativity and technology.",
    url: "/about",
  },
};

const aboutNavigation = navigation.map((item) => ({
  ...item,
  href: item.href.startsWith("#") ? `/${item.href}` : item.href,
}));

const capabilities = [
  {
    number: "01",
    title: "Communication & storytelling",
    intro:
      "Using words, research and creative expression to communicate ideas, shape narratives and connect with audiences.",
    areas: [
      { name: "Creative writing", detail: "Poetry, spoken word, storytelling and creative expression." },
      { name: "Content writing", detail: "Articles, essays, captions, scripts and editorial content." },
      { name: "Copywriting", detail: "Persuasive writing, brand messaging and communication materials." },
      { name: "Public relations", detail: "PR writing, media communication and audience engagement." },
      { name: "Content development", detail: "Research, ideation, scripting, editing and content planning." },
      { name: "Strategic communication", detail: "Translating complex ideas into clear messages for specific audiences." },
    ],
  },
  {
    number: "02",
    title: "AI & digital product building",
    intro:
      "Exploring how technology and AI can transform ideas, solve practical problems and create useful digital experiences.",
    areas: [
      { name: "AI-assisted development", detail: "Using AI tools and prompting workflows to plan, develop and refine digital products." },
      { name: "Vibe coding", detail: "Building applications and websites through AI-assisted, no-code and low-code workflows." },
      { name: "Web development", detail: "Creating websites, landing pages and interactive digital experiences." },
      { name: "UI/UX design", detail: "Structuring interfaces, user journeys, layouts and digital experiences." },
      { name: "Product development", detail: "Turning ideas into product concepts, defining features and shaping MVPs." },
      { name: "AI integration", detail: "Exploring AI assistants, APIs and intelligent features within digital products." },
      { name: "Workflow automation", detail: "Designing workflows that reduce repetitive tasks and improve operations." },
      { name: "Technical problem-solving", detail: "Debugging, testing, troubleshooting and improving applications." },
    ],
  },
  {
    number: "03",
    title: "Digital growth & strategy",
    intro:
      "Connecting brands and businesses with the right audiences through research, content, marketing and digital strategy.",
    areas: [
      { name: "Digital strategy", detail: "Developing digital approaches that support visibility, engagement and business goals." },
      { name: "Social media management", detail: "Content planning, platform management, audience engagement and performance monitoring." },
      { name: "Content strategy", detail: "Developing content pillars, editorial calendars, distribution plans and campaign ideas." },
      { name: "Lead generation", detail: "Researching potential customers and developing ways to attract relevant prospects." },
      { name: "Email marketing", detail: "Exploring email campaigns, audience communication and automated email workflows." },
      { name: "Brand development", detail: "Brand positioning, identity direction, messaging and consistency." },
      { name: "SEO, AEO & GEO", detail: "Applying search and answer-engine optimisation principles to improve discoverability." },
      { name: "Marketing research", detail: "Understanding audiences, identifying opportunities and analysing market needs." },
    ],
  },
];

const projects = [
  { slug: "aunty-ire-ai", name: "Aunty Ire AI", type: "Student-focused AI ecosystem", detail: "Exploring how an AI-powered academic environment can bring study support, research, writing and student resources together." },
  { slug: "arinade-ai", name: "Arinade AI", type: "AI-assisted product creation", detail: "An idea for a workspace that helps people plan and create websites, applications and other digital products with AI assistance." },
  { slug: "vintage-automations", name: "Vintage Automations", type: "CRM, marketing & automation", detail: "A business-focused direction connecting customer relationships, lead generation, marketing and workflow automation." },
  { slug: "pocket-ledger", name: "Pocket Ledger", type: "Personal finance concept", detail: "Exploring a practical way to organise personal finances, track spending and understand money across multiple ledgers." },
  { slug: "home-find", name: "Home Find", type: "Real-estate marketplace concept", detail: "A property discovery concept focused on making the process of finding and exploring real estate more accessible." },
];

export default function AboutPage() {
  return (
    <>
      <ScrollProgressBar />
      <header className="site-header">
        <div className="container nav">
          <Link className="brand" href="/"><span className="brand-mark">H</span>{site.name}<span className="brand-dot">.</span></Link>
          <SiteNavigation items={aboutNavigation} />
          <Link className="nav-cta" href="/#contact">Let&apos;s connect <span>↗</span></Link>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="about-page">
        <section className="about-hero container">
          <div className="about-hero-copy">
            <div className="eyebrow"><span className="eyebrow-pulse" /> The person behind the projects</div>
            <p className="about-overline">ABOUT / HOTEPO SETONYON</p>
            <h1>Where technology meets <span className="gradient-text">storytelling and creativity.</span></h1>
            <p className="about-lead">
              My name is <strong>Hotepo Setonyon</strong>. I am a Mass Communication student at the University of Lagos, a writer and a digital product builder. I am interested in how communication, creative thinking and technology can come together to shape ideas and address real problems.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/#work">Explore my work <span>↗</span></Link>
              <a className="button button-secondary" href="#my-journey">Read my journey <span>↓</span></a>
            </div>
          </div>
        </section>

        <section className="section about-journey-section" id="my-journey">
          <div className="container">
            <div className="section-kicker"><span>01</span> / The journey so far</div>
            <Reveal className="about-journey-intro">
              <h2>From storytelling to digital creation: <span className="gradient-text">the journey so far.</span></h2>
              <p>My interests have grown through writing, creative practice, communication and the opportunities that introduced me to digital technology.</p>
            </Reveal>

            <div className="about-timeline">
              <article className="about-timeline-item">
                <div className="about-timeline-index">01 <span>THE BEGINNING</span></div>
                <div className="about-timeline-content">
                  <h3>The Writing Journey</h3>
                  <p>My interest in writing began while preparing for my BECE examinations. The poems we studied inspired me to start writing poetry. That early interest gradually developed into spoken-word scripts, stories, essays, articles, captions and other forms of written content.</p>
                  <p>Writing became a way for me to explore ideas, express experiences and understand how words can shape the way people see and respond to the world. Studying Mass Communication at the University of Lagos continues to deepen that interest in writing, media, audiences and communication.</p>
                </div>
              </article>

              <article className="about-timeline-item">
                <div className="about-timeline-index">02 <span>CREATIVE DEVELOPMENT</span></div>
                <div className="about-timeline-content">
                  <h3>Branding &amp; Creative Development</h3>
                  <p>My interests expanded from writing into visual communication, branding and social media. Attending Socialthon at UNILAG and participating in TBJ Media Training, in conjunction with the Lagos State Ministry of Health, gave me exposure to social media management, branding and graphic design.</p>
                  <p>These experiences helped me see communication as more than words alone. Visual identity, presentation and the way a message is delivered all influence how an audience understands and connects with it.</p>
                </div>
              </article>

              <article className="about-timeline-item">
                <div className="about-timeline-index">03 <span>TECHNOLOGY</span></div>
                <div className="about-timeline-content">
                  <h3>Technology &amp; Digital Creation</h3>
                  <p>A training opportunity at Elegance Hub introduced me to a wider set of digital skills, including vibe coding, UI/UX design and email marketing, while giving me room to further develop my graphic design and social media skills.</p>
                  <p>From there, I became increasingly interested in using AI-assisted workflows to plan and build websites and applications. I continue to explore digital product development while strengthening my understanding of prompting, debugging, user experience and the technical decisions behind the products I create.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section about-focus-section" id="capabilities">
          <div className="container">
            <div className="section-kicker"><span>02</span> / What I am interested in</div>
            <Reveal className="section-heading">
              <h2>Three threads running through <span className="gradient-text">my work.</span></h2>
              <p>These are the connected areas I practise, explore and continue to develop.</p>
            </Reveal>
            <div className="about-capability-list">
              {capabilities.map((capability) => (
                <article className="about-capability" key={capability.number}>
                  <div className="about-capability-heading">
                    <span className="about-capability-number">{capability.number} / FOCUS</span>
                    <h3>{capability.title}</h3>
                    <p>{capability.intro}</p>
                  </div>
                  <div className="about-capability-details">
                    {capability.areas.map((area, index) => (
                      <div className="about-capability-detail" key={area.name}>
                        <span className="about-capability-detail-number">{String(index + 1).padStart(2, "0")}</span>
                        <div><h4>{area.name}</h4><p>{area.detail}</p></div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <p className="about-capability-note">These areas reflect a mix of practical experience, developing skills and subjects I am actively exploring.</p>
          </div>
        </section>

        <section className="section about-projects-section" id="projects">
          <div className="container">
            <div className="section-kicker"><span>03</span> / Projects &amp; practical application</div>
            <Reveal className="section-heading">
              <h2>Putting ideas into <span className="gradient-text">practice.</span></h2>
              <p>These projects give me opportunities to apply communication, research, product thinking and digital creation to ideas I want to explore.</p>
            </Reveal>
            <div className="about-project-list">
              {projects.map((project, index) => (
                <Link className="about-project-row" href={`/projects/${project.slug}`} key={project.slug}>
                  <span className="about-project-number">0{index + 1}</span>
                  <div className="about-project-name"><h3>{project.name}</h3><span>{project.type}</span></div>
                  <p>{project.detail}</p>
                  <span className="about-project-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
            <Link className="text-link" href="/#work">Explore the project portfolio ↗</Link>
          </div>
        </section>

        <section className="section about-direction-section" id="direction">
          <div className="container">
            <div className="section-kicker"><span>04</span> / The direction ahead</div>
            <div className="about-direction-panel">
              <div>
                <p className="eyebrow">STILL LEARNING / STILL EXPLORING</p>
                <h2>Bringing ideas, people and <span className="gradient-text">possibilities together.</span></h2>
              </div>
              <p>I want to keep growing as a writer and communicator while becoming more capable in technology and digital product development. I am focused on strengthening my research, creative and problem-solving skills, building useful digital experiences, documenting what I learn and contributing to work that connects creativity with practical solutions.</p>
            </div>
          </div>
        </section>

        <section className="section about-connect-section" id="connect">
          <div className="container">
            <div className="section-kicker"><span>05</span> / Continue the conversation</div>
            <div className="about-connect-panel">
              <div>
                <p className="eyebrow">LET&apos;S CONNECT</p>
                <h2>Good work often begins with a <span className="gradient-text">conversation.</span></h2>
                <p>If my interests align with something you are building, researching or exploring, I would be glad to connect.</p>
              </div>
              <div className="about-connect-actions">
                <a className="button button-primary" href={site.social.linkedin} target="_blank" rel="noreferrer">Connect with me on LinkedIn <span>↗</span></a>
                <Link className="button button-secondary" href="/#contact">Get in touch <span>↗</span></Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer"><div className="container footer-inner"><span>© {new Date().getFullYear()} {site.name}</span><span>Built with intention. <i>●</i></span></div></footer>
    </>
  );
}
