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
            <p className="about-overline">ABOUT / HOTEPO SETONYON</p>
            <h1>Where technology meets <span className="gradient-text">storytelling and creativity.</span></h1>
            <p className="about-lead">
              I am Hotepo Setonyon — a Mass Communication student, writer and digital product builder. My work brings together the power of words, creative thinking and technology to explore ideas and build solutions to strategic problems.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/#work">Explore my work <span>↗</span></Link>
              <a className="button button-secondary" href="#my-story">Read my story <span>↓</span></a>
            </div>
          </div>
        </section>

        <section className="section about-story-section" id="my-story">
          <div className="container">
            <div className="section-kicker"><span>01</span> / The story so far</div>
            <div className="about-story-grid">
              <Reveal><h2>From storytelling to digital creation: <span className="gradient-text">the journey so far.</span></h2></Reveal>
              <div className="about-prose">
                <p>
                  My starting point is communication. I study Mass Communication at the University of Lagos, where I continue to develop my understanding of media, audiences, writing and the role communication plays in society.
                </p>
                <p>
                  My relationship with writing began while preparing for my BECE examinations. The poems we studied inspired me, and I started writing poetry before moving into spoken-word scripts, captions, essays and articles. Over time, I discovered that storytelling with words was one of the ways I naturally make sense of the world.
                </p>
                <p>
                  I later became interested in branding and social media management. Attending Socialthon at UNILAG and taking part in the TBJ Media Training in conjunction with the Lagos State Ministry of Health introduced me to practical work in social media management, branding and graphic design.
                </p>
                <p>
                  My move into technology came through a training opportunity at Elegance Hub. There, I learned vibe coding, explored UI/UX design and email marketing, and further developed my graphic design and social media skills. I now use AI-assisted workflows to build apps and websites, while learning that good results still depend on understanding the foundations: clear prompting, debugging and knowing what you are building.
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
            <div className="section-kicker"><span>05</span> / The direction ahead</div>
            <div className="about-direction-panel">
              <div>
                <p className="eyebrow">STILL EVOLVING / STILL EXPLORING</p>
                <h2>One practice. <span className="gradient-text">Many ways to make an impact.</span></h2>
              </div>
              <p>
                I am building towards a practice that brings communication, creative thinking and technology together. I want to keep sharpening my writing, research and problem-solving skills, develop stronger digital products, document what I learn, share the projects I create and collaborate with people who care about creativity, technology and innovation.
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
