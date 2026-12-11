import type { Metadata } from "next";
import Link from "next/link";
import { navigation, site } from "@/lib/site";
import { Reveal, ScrollProgressBar } from "@/components/motion/PortfolioMotion";
import SiteNavigation from "@/components/navigation/SiteNavigation";

export const metadata: Metadata = {
  title: "About",
  description:
    "Get to know Hotepo Setonyon — a Mass Communication student, writer and digital product builder exploring the intersection of communication, technology and business.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Hotepo Setonyon",
    description:
      "A closer look at the person, ideas and interests behind the work.",
    url: "/about",
  },
};

const aboutNavigation = navigation.map((item) => ({
  ...item,
  href: item.href.startsWith("#") ? `/${item.href}` : item.href,
}));

const areas = [
  {
    number: "01",
    title: "Communication & storytelling",
    description:
      "Writing, research, content development and the craft of making ideas clear, engaging and meaningful to an audience.",
  },
  {
    number: "02",
    title: "AI & digital product building",
    description:
      "Exploring AI tools and no-code, low-code and code-assisted workflows to shape applications, websites and practical digital experiences.",
  },
  {
    number: "03",
    title: "Digital growth & strategy",
    description:
      "Thinking about how brands and businesses attract attention, communicate value, build relationships and turn interest into action.",
  },
];

const projects = [
  { name: "Aunty Ire AI", detail: "An AI-powered academic ecosystem concept designed around the needs of students." },
  { name: "Arinade AI", detail: "An AI-assisted workspace concept for planning and creating websites, applications and digital products." },
  { name: "Vintage Automations", detail: "A business-focused direction bringing together CRM, automation, lead generation and digital marketing." },
  { name: "Pocket Ledger", detail: "A personal finance concept focused on helping users organise money, track spending and understand their finances." },
  { name: "Home Find", detail: "A real-estate marketplace concept focused on making property discovery more accessible." },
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
            <p className="about-overline">ABOUT / HOTЕPO SETONYON</p>
            <h1>Curious by nature.<br />A <span className="gradient-text">builder of ideas.</span></h1>
            <p className="about-lead">
              I am Hotepo Setonyon — a Mass Communication student, writer and digital product builder interested in how communication, technology and business can work together to solve meaningful problems.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/#work">Explore my work <span>↗</span></Link>
              <a className="button button-secondary" href="#my-story">Read my story <span>↓</span></a>
            </div>
          </div>
          <div className="about-hero-aside" aria-label="Areas of interest">
            <div className="about-orbit"><span>COMMUNICATION</span><b>×</b><span>TECHNOLOGY</span><b>×</b><span>CREATIVITY</span></div>
            <p>Different disciplines. One curiosity: how can an idea become something useful?</p>
            <div className="about-aside-index"><span>BASED IN</span><strong>NIGERIA</strong><span>OPEN TO IDEAS &amp; COLLABORATION</span></div>
          </div>
        </section>

        <section className="section about-story-section" id="my-story">
          <div className="container">
            <div className="section-kicker"><span>01</span> / The story so far</div>
            <div className="about-story-grid">
              <Reveal><h2>Learning how to <span className="gradient-text">tell stories</span> — and build what comes next.</h2></Reveal>
              <div className="about-prose">
                <p>
                  My starting point is communication. I study Mass Communication at the University of Lagos, where I continue to develop my understanding of media, audiences, writing and the role communication plays in society.
                </p>
                <p>
                  Writing has always been an important part of how I think and express ideas. I work across different forms, including articles, stories, poetry, spoken word and communication-focused content. I enjoy finding the right way to explain a thought, shape a narrative or make a message connect with people.
                </p>
                <p>
                  Along the way, my curiosity about technology grew. I began exploring artificial intelligence and digital creation tools, not simply as things to experiment with, but as ways to turn ideas into working products and experiences. That curiosity has led me into application building, website development, automation and digital strategy.
                </p>
                <p>
                  These interests are connected. Communication helps me understand people and express ideas; technology gives me new ways to create; and business thinking helps me consider the problems those creations should solve.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section about-focus-section">
          <div className="container">
            <div className="section-kicker"><span>02</span> / What I am interested in</div>
            <Reveal className="section-heading">
              <h2>Three threads running through <span className="gradient-text">my work.</span></h2>
              <p>I enjoy working across disciplines rather than treating creativity, communication and technology as separate worlds.</p>
            </Reveal>
            <div className="about-focus-grid">
              {areas.map((area) => (
                <article className="about-focus-card" key={area.number}>
                  <span>{area.number} / FOCUS</span>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-projects-section">
          <div className="container">
            <div className="section-kicker"><span>03</span> / Ideas I am developing</div>
            <Reveal className="section-heading">
              <h2>Turning curiosity into <span className="gradient-text">projects.</span></h2>
              <p>These projects reflect the kinds of problems and opportunities I am interested in exploring. Their individual pages provide more detail on scope and development status.</p>
            </Reveal>
            <div className="about-project-list">
              {projects.map((project, index) => (
                <div className="about-project-row" key={project.name}>
                  <span>0{index + 1}</span>
                  <h3>{project.name}</h3>
                  <p>{project.detail}</p>
                  <span className="about-project-arrow" aria-hidden="true">↗</span>
                </div>
              ))}
            </div>
            <Link className="text-link" href="/#work">Explore project details on the portfolio ↗</Link>
          </div>
        </section>

        <section className="section about-writing-section">
          <div className="container about-writing-grid">
            <div>
              <div className="section-kicker"><span>04</span> / Beyond the interface</div>
              <h2>Words remain a <span className="gradient-text">big part</span> of the work.</h2>
            </div>
            <div className="about-prose">
              <p>
                I do not see writing as something separate from building digital products. It shapes how I research a problem, explain a solution, develop a brand message and create an experience people can understand.
              </p>
              <p>
                I continue to write and publish creative and reflective work, while developing my skills in content strategy, digital communication and the wider media landscape.
              </p>
              <Link className="text-link" href="/writing">Explore my writing and publications ↗</Link>
            </div>
          </div>
        </section>

        <section className="section about-direction-section">
          <div className="container">
            <div className="section-kicker"><span>05</span> / What I am working towards</div>
            <div className="about-direction-panel">
              <div>
                <p className="eyebrow">ALWAYS LEARNING / ALWAYS BUILDING</p>
                <h2>Creating useful things. Communicating them <span className="gradient-text">with purpose.</span></h2>
              </div>
              <p>
                I am focused on growing at the intersection of communication, AI, digital products and business. I want to keep developing the ability to research thoughtfully, write clearly, build useful solutions and contribute to projects that make a real difference.
              </p>
            </div>
          </div>
        </section>

        <section className="section about-connect-section" id="connect">
          <div className="container">
            <div className="section-kicker"><span>06</span> / Continue the conversation</div>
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

      <footer className="footer"><div className="container footer-inner"><span>© {new Date().getFullYear()} {site.name}</span><span>Built with curiosity and intention. <i>●</i></span></div></footer>
    </>
  );
}
