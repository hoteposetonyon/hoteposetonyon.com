import Link from "next/link";
import { engagements, navigation, products, services, site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <header className="site-header">
        <div className="container nav">
          <Link className="brand" href="/"><span className="brand-mark">H</span>{site.name}<span className="brand-dot">.</span></Link>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#">Home</a>
            {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
          <a className="nav-cta" href="#contact">Let&apos;s build <span>↗</span></a>
        </div>
      </header>

      <main>
        <section className="container hero" id="home">
          <div className="hero-copy-wrap">
            <div className="eyebrow"><span className="eyebrow-pulse" /> Tech × products × creativity</div>
            <h1>Building ideas into <span className="gradient-text">digital products</span> &amp; creative experiences<span className="accent-period">.</span></h1>
            <p className="hero-copy">{site.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <span>↗</span></a>
              <a className="button button-secondary" href="#about">Discover my story <span>↓</span></a>
            </div>
            <div className="hero-foot">
              <span>AI products · Digital growth · Storytelling</span>
              <span>Nigeria ↗ Worldwide</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract electric blue, violet and cyan orbital artwork" role="img">
            <div className="art-glow" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="core-shape"><span>HS</span></div>
            <div className="art-spark spark-one" />
            <div className="art-spark spark-two" />
            <div className="floating-tag tag-ai"><span className="tag-icon">✳</span><span><b>AI PRODUCT BUILDING</b><small>Ideas → working products</small></span></div>
            <div className="floating-tag tag-creative"><span className="tag-icon">✎</span><span><b>CREATIVE THINKING</b><small>Stories → experiences</small></span></div>
            <div className="art-caption">TECHNOLOGY WITH A HUMAN POINT OF VIEW <span>01 / 04</span></div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <div className="section-kicker"><span>01</span> / A little about me</div>
            <div className="section-heading">
              <h2>Technology meets <span className="gradient-text">communication.</span></h2>
              <p>I work across product building, digital growth and storytelling — connecting ideas to useful experiences.</p>
            </div>
            <div className="about-grid">
              <p className="about-statement">I enjoy building things that solve real problems and communicating ideas that move people.</p>
              <div>
                <p className="body-copy">My work brings together AI-powered applications, digital products, websites, marketing systems and creative communication. I am continuously learning, experimenting and developing projects that turn practical ideas into digital solutions.</p>
                <a className="text-link" href={site.social.linkedin} target="_blank" rel="noreferrer">More about my professional journey ↗</a>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="container">
            <div className="section-kicker"><span>02</span> / Apps &amp; products</div>
            <div className="section-heading">
              <h2>Ideas taking <span className="gradient-text">shape.</span></h2>
              <p>A selection of product projects and concepts. Their development status is shown clearly.</p>
            </div>
            <div className="work-grid">
              {products.map((product, index) => (
                <article className="work-card" key={product.name}>
                  <div className="card-top"><span>0{index + 1} / Product</span><span className="status">{product.status}</span></div>
                  <div><h3>{product.name}</h3><div className="card-type">{product.type}</div></div>
                  <span className="card-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="websites">
          <div className="container">
            <div className="section-kicker"><span>03</span> / Websites</div>
            <div className="section-heading">
              <h2>Digital spaces with <span className="gradient-text">purpose.</span></h2>
              <p>A dedicated showcase for websites I have designed, developed or contributed to. Individual case studies will be added as project details are confirmed.</p>
            </div>
            <div className="writing-panel website-panel">
              <div><div className="section-kicker">Website portfolio / In progress</div><h3>Web experiences, from concept to launch.</h3></div>
              <a className="button button-secondary" href="#contact">Discuss a website project ↗</a>
            </div>
          </div>
        </section>

        <section className="section" id="engagements">
          <div className="container">
            <div className="section-kicker"><span>04</span> / Professional engagements</div>
            <div className="section-heading">
              <h2>Work beyond my <span className="gradient-text">own products.</span></h2>
              <p>Selected professional contributions and engagements.</p>
            </div>
            <div className="engagements">
              {engagements.map((item) => (
                <article className="engagement" key={item.name}>
                  <div className="section-kicker">Professional engagement</div>
                  <h3>{item.name}</h3><p>{item.detail}</p><span className="engagement-arrow">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="container">
            <div className="section-kicker"><span>05</span> / What I can help with</div>
            <div className="section-heading">
              <h2>From first idea to <span className="gradient-text">digital growth.</span></h2>
              <p>Flexible support for founders, teams, businesses and creators.</p>
            </div>
            <div className="service-list">
              {services.map((service, index) => <div className="service-item" key={service}><span>0{index + 1}</span>{service}<b>↗</b></div>)}
            </div>
          </div>
        </section>

        <section className="section" id="writing">
          <div className="container">
            <div className="section-kicker"><span>06</span> / Writing &amp; publications</div>
            <div className="writing-panel">
              <div><div className="section-kicker">Ideas, stories &amp; perspectives</div><h3>Words are another way I build<span className="accent-period">.</span></h3></div>
              <a className="button button-primary" href={site.social.substack} target="_blank" rel="noreferrer">Read my writing ↗</a>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="section-kicker"><span>07</span> / Have something in mind?</div>
            <div className="section-heading"><h2>Let&apos;s make something <span className="gradient-text">meaningful.</span></h2><p>Have a project, opportunity or idea worth exploring? Get in touch.</p></div>
            <a className="contact-email" href={`mailto:${site.email}`}>{site.email} ↗</a>
            <div className="hero-actions"><a className="button button-primary" href={site.whatsapp} target="_blank" rel="noreferrer">Message on WhatsApp ↗</a><a className="button button-secondary" href={site.social.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a></div>
          </div>
        </section>
      </main>

      <footer className="footer"><div className="container footer-inner"><span>© {new Date().getFullYear()} {site.name}</span><span>Built with curiosity and intention. <i>●</i></span></div></footer>
    </>
  );
}
