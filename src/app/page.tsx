import Link from "next/link";
import { engagements, navigation, products, services, site } from "@/lib/site";
import { KineticMarquee, MagneticLink, MotionCard, Reveal, ScrollProgressBar } from "@/components/motion/PortfolioMotion";
import HeroExperience from "@/components/motion/HeroExperience";
import PortfolioMotionController from "@/components/motion/PortfolioMotionController";
import SiteNavigation from "@/components/navigation/SiteNavigation";
import SkillsSection from "@/components/sections/SkillsSection";

export default function HomePage() {
  return (
    <>
      <ScrollProgressBar />
      <PortfolioMotionController />
      <header className="site-header">
        <div className="container nav">
          <Link className="brand" href="/"><span className="brand-mark">H</span>{site.name}<span className="brand-dot">.</span></Link>
          <SiteNavigation items={navigation} />
          <MagneticLink className="nav-cta" href="#contact">Let&apos;s build <span>↗</span></MagneticLink>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="container hero" id="home" data-gsap-hero>
          <div className="hero-copy-wrap" data-gsap-hero-copy>
            <div className="eyebrow"><span className="eyebrow-pulse" /> Tech × products × creativity</div>
            <h1>Building ideas into <span className="gradient-text">digital products</span> &amp; creative experiences<span className="accent-period">.</span></h1>
            <p className="hero-copy">{site.description}</p>
            <div className="hero-actions">
              <MagneticLink className="button button-primary" href="#work">Explore my work <span>↗</span></MagneticLink>
              <MagneticLink className="button button-secondary" href="/about">Discover my story <span>↗</span></MagneticLink>
            </div>
            <div className="hero-foot">
              <span>AI products · Digital growth · Storytelling</span>
              <span>Nigeria ↗ Worldwide</span>
            </div>
          </div>
          <HeroExperience />
        </section>

        <section className="section" id="about">
          <div className="container">
            <Reveal><div className="section-kicker"><span>01</span> / About</div></Reveal>
            <Reveal className="section-heading">
              <h2>Communication, curiosity <span className="gradient-text">&amp; building.</span></h2>
              <p>I&apos;m a Mass Communication student, writer and digital product builder exploring how ideas become useful experiences.</p>
            </Reveal>
            <div className="about-grid" data-gsap-reveal>
              <p className="about-statement">My interests sit where communication, technology and creativity meet.</p>
              <div>
                <p className="body-copy">I write, explore digital products and learn by turning ideas into practical projects. My work is still evolving, and I value thoughtful research, clear communication and honest representation of what has been built.</p>
                <Link className="text-link" href="/about">Read my full story and background ↗</Link>
              </div>
            </div>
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
            <div className="work-grid" data-gsap-reveal>
              {products.map((product, index) => (
                <MotionCard className="work-card" key={product.name}>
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
            <div className="section-kicker"><span>04</span> / Websites</div>
            <Reveal className="section-heading">
              <h2>Digital spaces with <span className="gradient-text">purpose.</span></h2>
              <p>A dedicated showcase for websites I have designed, developed or contributed to. Individual case studies will be added as project details are confirmed.</p>
            </Reveal>
            <div className="writing-panel website-panel" data-gsap-reveal>
              <div><div className="section-kicker">Website portfolio / In progress</div><h3>Web experiences, from concept to launch.</h3></div>
              <a className="button button-secondary" href="#contact">Discuss a website project ↗</a>
            </div>
          </div>
        </section>

        <section className="section" id="engagements">
          <div className="container">
            <div className="section-kicker"><span>05</span> / Professional engagements</div>
            <Reveal className="section-heading">
              <h2>Work beyond my <span className="gradient-text">own products.</span></h2>
              <p>Selected professional contributions and engagements.</p>
            </Reveal>
            <div className="engagements" data-gsap-reveal>
              {engagements.map((item) => (
                <MotionCard className="engagement" key={item.name}>
                  <Link className="engagement-link" href={`/engagements/${item.slug}`} aria-label={`Read about my work with ${item.name}`}>
                    <div className="section-kicker">Professional engagement</div>
                    <h3>{item.name}</h3><p>{item.detail}</p><span className="engagement-arrow" aria-hidden="true">↗</span>
                  </Link>
                </MotionCard>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="container">
            <div className="section-kicker"><span>06</span> / What I can help with</div>
            <Reveal className="section-heading">
              <h2>From first idea to <span className="gradient-text">digital growth.</span></h2>
              <p>Flexible support for founders, teams, businesses and creators.</p>
            </Reveal>
            <div className="service-list" data-gsap-reveal>
              {services.map((service, index) => <div className="service-item motion-service-item" key={service}><span>0{index + 1}</span>{service}<b>↗</b></div>)}
            </div>
          </div>
        </section>

        <section className="section" id="writing">
          <div className="container">
            <div className="section-kicker"><span>07</span> / Writing &amp; publications</div>
            <div className="writing-panel" data-gsap-reveal>
              <div><div className="section-kicker">Ideas, stories &amp; perspectives</div><h3>Words are another way I build<span className="accent-period">.</span></h3></div>
              <div className="writing-actions"><Link className="button button-secondary" href="/writing">Explore publications ↗</Link><a className="button button-primary" href={site.social.substack} target="_blank" rel="noreferrer">Read on Substack ↗</a></div>
            </div>
          </div>
        </section>

        <section className="section" id="faq-review">
          <div className="container">
            <div className="section-kicker"><span>08</span> / FAQ &amp; Review Session</div>
            <Reveal className="section-heading">
              <h2>Questions, clarity <span className="gradient-text">&amp; thoughtful review.</span></h2>
              <p>A dedicated space for frequently asked questions and review-session information.</p>
            </Reveal>
            <div className="writing-panel">
              <div><div className="section-kicker">Explore the section</div><h3>Find answers or request a review conversation.</h3></div>
              <Link className="button button-primary" href="/faq-review">Visit FAQ &amp; Review Session ↗</Link>
            </div>
          </div>
        </section>

        <section className="section" id="booking">
          <div className="container">
            <div className="section-kicker"><span>09</span> / Book a meeting</div>
            <Reveal className="section-heading">
              <h2>Let&apos;s make time for a <span className="gradient-text">conversation.</span></h2>
              <p>Choose a convenient time for a 30-minute online meeting.</p>
            </Reveal>
            <div className="writing-panel booking-home-panel">
              <div><div className="section-kicker">Calendly scheduling</div><h3>Find a time that works for you.</h3></div>
              <Link className="button button-primary" href="/book-meeting">Book a Meeting ↗</Link>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="section-kicker"><span>10</span> / Have something in mind?</div>
            <Reveal className="section-heading"><h2>Let&apos;s make something <span className="gradient-text">meaningful.</span></h2><p>Have a project, opportunity or idea worth exploring? Get in touch.</p></Reveal>
            <div className="contact-socials" aria-label="Contact links">
              <a className="contact-social" href={site.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" title="WhatsApp">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.3-4.7A8.5 8.5 0 1 1 20.5 11.8Z"/><path d="M8.7 8.2c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.2.2-.2.4 0 .6.5.9 1.3 1.6 2.2 2 .2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .5-.3 1.2-.8 1.5-.5.4-1.1.6-1.8.5-1-.1-2.4-.7-3.8-1.9-1.1-.9-1.9-2.1-2.2-3.1-.3-.9-.1-1.7.2-2.2Z"/></svg>
              </a>
              <a className="contact-social" href={site.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v10M5 5.5v.1M10 19v-6a4 4 0 0 1 8 0v6M10 9v10"/></svg>
              </a>
              <a className="contact-social" href={`mailto:${site.email}`} aria-label="Email" title="Email">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer"><div className="container footer-inner"><span>© {new Date().getFullYear()} {site.name}</span><span>Built with curiosity and intention. <i>●</i></span></div></footer>
    </>
  );
}
