import Link from "next/link";
import { engagements, navigation, products, services, site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <header className="site-header">
        <div className="container nav">
          <Link className="brand" href="/">{site.name}<span aria-hidden="true">.</span></Link>
          <nav className="nav-links" aria-label="Main navigation">
            {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
          <a className="nav-cta" href="#contact">Let&apos;s talk ↗</a>
        </div>
      </header>

      <main>
        <section className="container hero">
          <div>
            <div className="eyebrow">Independent builder · Digital strategist</div>
            <h1>Ideas into <span>digital</span> experiences.</h1>
            <p className="hero-copy">{site.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work ↗</a>
              <a className="button button-secondary" href="#contact">Start a conversation</a>
            </div>
            <div className="hero-foot">
              <span>AI products · Digital growth · Creative thinking</span>
              <span>Based in Nigeria · Working globally</span>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <div className="section-kicker">01 / A little about me</div>
            <div className="section-heading">
              <h2>Technology meets communication.</h2>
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
            <div className="section-kicker">02 / Selected products</div>
            <div className="section-heading">
              <h2>Things I&apos;m building.</h2>
              <p>A selection of product projects and concepts. Their development status is shown clearly.</p>
            </div>
            <div className="work-grid">
              {products.map((product, index) => (
                <article className="work-card" key={product.name}>
                  <div className="card-top"><span>0{index + 1} / Product</span><span>{product.status}</span></div>
                  <div><h3>{product.name}</h3><div className="card-type">{product.type}</div></div>
                </article>
              ))}
            </div>
          </div>
        </section>


        <section className="section" id="websites">
          <div className="container">
            <div className="section-kicker">03 / Websites</div>
            <div className="section-heading">
              <h2>Web experiences and digital spaces.</h2>
              <p>A dedicated showcase for websites I have designed, developed or contributed to. Individual case studies will be added as project details are confirmed.</p>
            </div>
            <div className="writing-panel">
              <div>
                <div className="section-kicker">Website portfolio</div>
                <h3>Selected website projects are being documented.</h3>
              </div>
              <a className="button" href="#contact">Discuss a website project ↗</a>
            </div>
          </div>
        </section>

        <section className="section" id="engagements">
          <div className="container">
            <div className="section-kicker">04 / Professional engagements</div>
            <div className="section-heading">
              <h2>Work beyond my own products.</h2>
              <p>Selected professional contributions and engagements.</p>
            </div>
            <div className="engagements">
              {engagements.map((item) => (
                <article className="engagement" key={item.name}>
                  <div className="section-kicker">Professional engagement</div>
                  <h3>{item.name}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="container">
            <div className="section-kicker">05 / What I can help with</div>
            <div className="section-heading">
              <h2>From first idea to digital growth.</h2>
              <p>Flexible support for founders, teams, businesses and creators.</p>
            </div>
            <div className="service-list">
              {services.map((service) => <div className="service-item" key={service}>{service}</div>)}
            </div>
          </div>
        </section>

        <section className="section" id="writing">
          <div className="container">
            <div className="section-kicker">06 / Writing & publications</div>
            <div className="writing-panel">
              <div>
                <div className="section-kicker">Ideas, stories & perspectives</div>
                <h3>Words are another way I build.</h3>
              </div>
              <a className="button" href={site.social.substack} target="_blank" rel="noreferrer">Read my writing ↗</a>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="section-kicker">07 / Have something in mind?</div>
            <div className="section-heading">
              <h2>Let&apos;s make something meaningful.</h2>
              <p>Have a project, opportunity or idea worth exploring? Get in touch.</p>
            </div>
            <a className="contact-email" href={`mailto:${site.email}`}>{site.email} ↗</a>
            <div className="hero-actions">
              <a className="button" href={site.whatsapp} target="_blank" rel="noreferrer">Message on WhatsApp</a>
              <a className="button" href={site.social.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>Built with curiosity and intention.</span>
        </div>
      </footer>
    </>
  );
}
