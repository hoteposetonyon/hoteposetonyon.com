import Link from "next/link";
import { engagements, navigation, products, services, site } from "@/lib/site";
import { MagneticLink, MotionCard, Reveal, ScrollProgressBar } from "@/components/motion/PortfolioMotion";
import HeroExperience from "@/components/motion/HeroExperience";
import EllipticalWipe from "@/components/motion/EllipticalWipe";
import HeroEntrance from "@/components/motion/HeroEntrance";
import SiteNavigation from "@/components/navigation/SiteNavigation";
import SkillsSection from "@/components/sections/SkillsSection";

export default function HomePage() {
  return (
    <>
      <ScrollProgressBar />
      <header className="site-header">
        <div className="container nav">
          <Link className="brand" href="/"><span className="brand-mark">H</span>{site.name}<span className="brand-dot">.</span></Link>
          <SiteNavigation items={navigation} />
          <MagneticLink className="nav-cta" href="#contact">Let&apos;s build <span>↗</span></MagneticLink>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="container hero" id="home">
          <div className="hero-copy-wrap">
            <HeroEntrance delay={0.12}><div className="eyebrow"><span className="eyebrow-pulse" /> Tech × products × creativity</div></HeroEntrance>
            <HeroEntrance delay={0.28}><h1>Building ideas into <span className="gradient-text">digital products</span> &amp; creative experiences<span className="accent-period">.</span></h1></HeroEntrance>
            <HeroEntrance delay={0.48}><p className="hero-copy">{site.description}</p></HeroEntrance>
            <HeroEntrance className="hero-actions" delay={0.64}>
              <MagneticLink className="button button-primary" href="#work">Explore my work <span>↗</span></MagneticLink>
              <MagneticLink className="button button-secondary" href="/about">Discover my story <span>↗</span></MagneticLink>
            </HeroEntrance>
            <HeroEntrance className="hero-foot" delay={0.82}>
              <span>AI products · Digital growth · Storytelling</span>
              <span>Nigeria ↗ Worldwide</span>
            </HeroEntrance>
          </div>
          <HeroExperience />
        </section>

        <section className="section home-about-section" id="about"><EllipticalWipe />
          <div className="container">
            <Reveal><div className="section-kicker"><span>01</span> / A little about me</div></Reveal>
            <Reveal className="section-heading">
              <h2>Technology meets <span className="gradient-text">communication.</span></h2>
              <p>I work across product building, digital growth and storytelling — connecting ideas to useful experiences.</p>
            </Reveal>
            <Reveal className="about-grid">
              <p className="about-statement">I enjoy building things that solve real problems and communicating ideas that move people.</p>
              <div>
                <p className="body-copy">My work brings together AI-powered applications, digital products, websites, marketing systems and creative communication. I am continuously learning, experimenting and developing projects that turn practical ideas into digital solutions.</p>
                <Link className="text-link" href="/about">Read my full story ↗</Link>
              </div>
            </Reveal>
          </div>
        </section>

        <SkillsSection />

        <section className="section" id="work">
          <div className="container">
            <Reveal><div className="section-kicker"><span>03</span> / Apps &amp; products</div></Reveal>
            <Reveal className="section-heading">
              <h2>Ideas taking <span className="gradient-text">shape.</span></h2>
              <p>A selection of product projects and concepts. Their development status is shown clearly.</p>
            </Reveal>
            <div className="work-grid">
              {products.map((product, index) => (
                <MotionCard className="work-card" key={product.name} delay={index * 0.09}>
                  <Link className="work-card-link" href={`/projects/${product.slug}`} aria-label={`View ${product.name} project details`}>
                    <div className="card-top"><span>0{index + 1} / Product</span><span className="status">{product.status}</span></div>
                    <div><h3>{product.name}</h3><div className="card-type">{product.type}</div></div>
                    <span className="card-arrow" aria-hidden="true">↗</span>
                  </Link>
                </MotionCard>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="websites">
          <div className="container">
            <Reveal><div className="section-kicker"><span>04</span> / Websites</div></Reveal>
            <Reveal className="section-heading">
              <h2>Digital spaces with <span className="gradient-text">purpose.</span></h2>
              <p>A dedicated showcase for websites I have designed, developed or contributed to. Individual case studies will be added as project details are confirmed.</p>
            </Reveal>
            <Reveal>
              <div className="writing-panel website-panel">
                <div><div className="section-kicker">Website portfolio / In progress</div><h3>Web experiences, from concept to launch.</h3></div>
                <a className="button button-secondary" href="#contact">Discuss a website project ↗</a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" id="engagements">
          <div className="container">
            <Reveal><div className="section-kicker"><span>05</span> / Professional engagements</div></Reveal>
            <Reveal className="section-heading">
              <h2>Work beyond my <span className="gradient-text">own products.</span></h2>
              <p>Selected professional contributions and engagements.</p>
            </Reveal>
            <div className="engagements">
              {engagements.map((item, index) => (
                <MotionCard className="engagement" key={item.slug} delay={index * 0.1}>
                  <Link className="engagement-link" href={`/experience/${item.slug}`} aria-label={`Explore my contributions to ${item.name}`}>
                    <div className="section-kicker">Experience / Contribution</div>
                    <h3>{item.name}</h3><p>{item.detail}</p><span className="engagement-arrow" aria-hidden="true">↗</span>
                    <span className="engagement-more">Explore contribution</span>
                  </Link>
                </MotionCard>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="container">
            <Reveal><div className="section-kicker"><span>06</span> / What I can help with</div></Reveal>
            <Reveal className="section-heading">
              <h2>From first idea to <span className="gradient-text">digital growth.</span></h2>
              <p>Flexible support for founders, teams, businesses and creators.</p>
            </Reveal>
            <div className="service-list">
              {services.map((service, index) => <MotionCard className="service-item motion-service-item" key={service} delay={index * 0.07}><span>0{index + 1}</span>{service}<b>↗</b></MotionCard>)}
            </div>
          </div>
        </section>

        <section className="section" id="writing">
          <div className="container">
            <Reveal><div className="section-kicker"><span>07</span> / Writing &amp; publications</div></Reveal>
            <Reveal>
              <div className="writing-panel">
                <div><div className="section-kicker">Ideas, stories &amp; perspectives</div><h3>Words are another way I build<span className="accent-period">.</span></h3></div>
                <div className="writing-actions"><Link className="button button-secondary" href="/writing">Explore publications ↗</Link><a className="button button-primary" href={site.social.substack} target="_blank" rel="noreferrer">Read on Substack ↗</a></div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" id="faq-review">
          <div className="container">
            <Reveal><div className="section-kicker"><span>08</span> / FAQ &amp; Review Session</div></Reveal>
            <Reveal className="section-heading">
              <h2>Questions, clarity <span className="gradient-text">&amp; thoughtful review.</span></h2>
              <p>A dedicated space for frequently asked questions and review-session information.</p>
            </Reveal>
            <Reveal>
              <div className="writing-panel">
                <div><div className="section-kicker">Explore the section</div><h3>Find answers or request a review conversation.</h3></div>
                <Link className="button button-primary" href="/faq-review">Visit FAQ &amp; Review Session ↗</Link>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" id="booking">
          <div className="container">
            <Reveal><div className="section-kicker"><span>09</span> / Book a meeting</div></Reveal>
            <Reveal className="section-heading">
              <h2>Let&apos;s make time for a <span className="gradient-text">conversation.</span></h2>
              <p>Choose a convenient time for a 30-minute online meeting.</p>
            </Reveal>
            <Reveal>
              <div className="writing-panel booking-home-panel">
                <div><div className="section-kicker">Calendly scheduling</div><h3>Find a time that works for you.</h3></div>
                <Link className="button button-primary" href="/book-meeting">Book a Meeting ↗</Link>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container">
            <Reveal><div className="section-kicker"><span>10</span> / Have something in mind?</div></Reveal>
            <Reveal className="section-heading"><h2>Let&apos;s make something <span className="gradient-text">meaningful.</span></h2><p>Have a project, opportunity or idea worth exploring? Get in touch.</p></Reveal>
            <Reveal>
              <a className="contact-email" href={`mailto:${site.email}`}>{site.email} ↗</a>
              <nav className="contact-socials" aria-label="Social and support links">
                <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9h3.4v11H3.5zm5.5 0h3.3v1.5h.1A3.6 3.6 0 0 1 15.7 8c3.5 0 4.2 2.3 4.2 5.2V20h-3.5v-6c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V20H9z"/></svg>
                </a>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.09.55 4.14 1.59 5.94L.06 24l6.31-1.65a11.87 11.87 0 0 0 5.68 1.45h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.18-1.24-6.17-3.42-8.44ZM12.06 21.8h-.01a9.86 9.86 0 0 1-5.02-1.37l-.36-.21-3.75.98.99-3.65-.23-.37a9.82 9.82 0 0 1-1.51-5.29c0-5.46 4.44-9.9 9.9-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.89 7.01c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.87 1.21 3.07c.15.2 2.09 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34Z"/></svg>
                </a>
                <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8z"/></svg>
                </a>
                <a href={site.social.substack} target="_blank" rel="noopener noreferrer" aria-label="Substack">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18v2H3zm0 4h18v2H3zm0 4h18v1.7l-9 6.3-9-6.3z"/></svg>
                </a>
                <a href={site.social.helpbnk} target="_blank" rel="noopener noreferrer" aria-label="HelpBnk">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.5 8v1.5h19V8L12 3ZM5 11h2v6H5zm6 0h2v6h-2zm6 0h2v6h-2zM3 18.5h18V21H3z"/></svg>
                </a>
              </nav>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer"><div className="container footer-inner"><span>© {new Date().getFullYear()} {site.name}</span><span>Built with curiosity and intention. <i>●</i></span></div></footer>
    </>
  );
}
