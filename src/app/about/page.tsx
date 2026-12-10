import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "The background, interests, creative practice and developing work of Hotepo Setonyon.",
  alternates: { canonical: `${site.url}/about` },
  openGraph: { title: "About | Hotepo Setonyon", description: "My background, interests and work across communication, writing and digital products.", url: `${site.url}/about`, type: "profile" },
};

const projects = [
  { name: "Arinade AI", type: "AI product-building workspace", detail: "An application concept focused on helping people turn ideas into apps, websites and landing pages. The work has included exploring a build workflow, natural-language editing, code analysis and project export.", status: "In development" },
  { name: "Aunty Ire AI", type: "Student academic ecosystem", detail: "A student-focused AI and productivity concept bringing together academic assistance, research, study and writing workflows, alongside tools intended to support everyday student life.", status: "In development" },
  { name: "Vintage Automations", type: "CRM and business automation", detail: "A business-focused concept combining CRM workflows, lead generation, marketing operations and social media management. Vintage is also the agency identity through which I have been shaping digital growth and automation services.", status: "In development" },
  { name: "Pocket Ledger", type: "Personal finance tool", detail: "A finance-management concept exploring multiple ledgers, spending insights, exports and practical calculators to make everyday money tracking easier.", status: "Concept" },
  { name: "HomeFind", type: "Real-estate marketplace", detail: "A Lagos-first property marketplace concept, with an emphasis on making property discovery and listing more accessible through a web experience.", status: "Concept" },
];

export default function AboutPage() {
  return (
    <main id="main-content" className="detail-page about-page">
      <div className="container detail-container about-container">
        <Link className="detail-back" href="/">← Back to portfolio</Link>

        <header className="about-hero">
          <div className="about-hero-copy">
            <p className="section-kicker">ABOUT / BACKGROUND &amp; WORK</p>
            <h1>A curious mind, working across <span className="gradient-text">communication and technology.</span></h1>
            <p className="detail-intro">I&apos;m Hotepo Setonyon — a Mass Communication student, writer and digital product builder based in Nigeria. I&apos;m interested in how people communicate, how ideas travel and how useful digital experiences are made.</p>
            <div className="about-hero-meta"><span>NIGERIA</span><span>WRITING · DIGITAL PRODUCTS · COMMUNICATION</span></div>
          </div>
          <figure className="about-portrait">
            <Image src="/images/hero-portrait-new.webp" alt="Hotepo Setonyon wearing a burgundy hoodie" fill priority sizes="(max-width: 800px) 86vw, 38vw" />
          </figure>
        </header>

        <section className="about-report-section">
          <p className="section-kicker"><span>01</span> / THE PERSON &amp; THE PERSPECTIVE</p>
          <h2>Learning, making and communicating — <span className="gradient-text">in progress.</span></h2>
          <div className="about-report-grid">
            <p className="about-lead">I don&apos;t see communication and technology as separate interests. I&apos;m drawn to the point where a clear idea meets a real need, and where thoughtful communication helps people understand and use what has been created.</p>
            <div className="about-prose">
              <p>I&apos;m still developing my professional identity. Rather than presenting myself as an expert in every area I explore, I prefer to show the work, explain what I&apos;m learning and be clear about what is complete, in development or still an idea.</p>
              <p>That approach shapes this portfolio: it brings together my academic direction, writing practice, digital experiments and selected projects without suggesting that every concept is already a finished product.</p>
            </div>
          </div>
        </section>

        <section className="about-report-section">
          <p className="section-kicker"><span>02</span> / ACADEMIC FOUNDATION</p>
          <h2>Studying <span className="gradient-text">Mass Communication.</span></h2>
          <div className="about-report-grid">
            <p className="about-lead">I study Mass Communication at the University of Lagos, where my academic path gives structure to my interest in media, writing and the way information connects people.</p>
            <div className="about-prose">
              <p>My studies have encouraged me to think about communication beyond simply putting words together: understanding audiences, choosing the right message and format, and considering the context in which information is received.</p>
              <p>I&apos;m interested in carrying that foundation into practical work across public relations, advertising, content strategy, digital media and brand communication. These are areas I continue to explore and build experience in.</p>
            </div>
          </div>
        </section>

        <section className="about-report-section">
          <p className="section-kicker"><span>03</span> / WRITING &amp; CREATIVE PRACTICE</p>
          <h2>Words are not an afterthought. <span className="gradient-text">They are part of the work.</span></h2>
          <div className="about-report-grid">
            <p className="about-lead">Writing is one of the most consistent ways I explore ideas, express perspective and improve how I communicate.</p>
            <div className="about-prose">
              <p>My writing interests include poetry, spoken word, stories, articles and news writing. I enjoy both creative expression and the discipline of communicating information clearly. I&apos;m working to strengthen my craft, develop a more deliberate voice and become more versatile across formats.</p>
              <p>I also think about writing as a practical communication skill: the ability to shape a message, find a strong angle, understand an audience and make complex ideas easier to follow. This connects naturally with my interest in PR, advertising, content and storytelling.</p>
              <p>My writing and publication work is gathered separately in the portfolio&apos;s Writing section, with selected pieces and external publication links where available.</p>
            </div>
          </div>
        </section>

        <section className="about-report-section">
          <p className="section-kicker"><span>04</span> / DIGITAL PRODUCTS &amp; TECHNOLOGY</p>
          <h2>Exploring how ideas become <span className="gradient-text">useful digital tools.</span></h2>
          <div className="about-report-grid">
            <p className="about-lead">I build and experiment with digital products, especially AI-assisted applications, web experiences, SaaS ideas and workflow automation.</p>
            <div className="about-prose">
              <p>I have been learning through no-code and low-code platforms as well as exploring traditional development workflows. My toolkit and experiments have included Base44, Lovable, Replit, Bolt, Supabase, Firebase, Next.js, TypeScript, WordPress and deployment platforms such as Vercel.</p>
              <p>I&apos;m interested in the full product process: identifying a problem, researching users and context, shaping a solution, planning features, thinking through interface and experience, building a working version and improving it through testing.</p>
              <p>I don&apos;t treat a prototype, concept or feature list as proof of a finished product. The project notes below distinguish development work from early concepts.</p>
            </div>
          </div>
          <div className="about-project-list">
            {projects.map((project, index) => (
              <article className="about-project" key={project.name}>
                <div className="about-project-top"><span>0{index + 1} / {project.type}</span><span>{project.status}</span></div>
                <h3>{project.name}</h3>
                <p>{project.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-report-section">
          <p className="section-kicker"><span>05</span> / COMMERCIAL &amp; PROFESSIONAL INTERESTS</p>
          <h2>Where communication meets <span className="gradient-text">business needs.</span></h2>
          <div className="about-report-grid">
            <p className="about-lead">I&apos;m interested in helping organisations communicate clearly, attract the right audiences and improve the systems behind their work.</p>
            <div className="about-prose">
              <p>Through the Vintage agency direction, I&apos;ve been shaping service ideas around digital growth, content and social media strategy, lead generation, website improvement and business automation. I&apos;ve also explored a focus on independent dental practices and cosmetic dentistry businesses in England, particularly around patient acquisition and digital presence.</p>
              <p>These are developing service and business interests; this page does not claim a list of clients or results that have not been confirmed. My aim is to connect communication skills with practical digital solutions and measurable business needs.</p>
              <p>Beyond client services, I&apos;ve also been developing an interest in the energy sector and in research, innovation programmes and opportunities that help students engage with industry challenges.</p>
            </div>
          </div>
        </section>

        <section className="about-report-section">
          <p className="section-kicker"><span>06</span> / HOW I APPROACH THE WORK</p>
          <h2>Curiosity first. <span className="gradient-text">Clarity throughout.</span></h2>
          <div className="about-principles">
            <article><span>01</span><h3>Understand the problem</h3><p>Start with the need, audience and context before deciding what to build or communicate.</p></article>
            <article><span>02</span><h3>Research and explore</h3><p>Look for useful information, consider alternatives and stay open to learning.</p></article>
            <article><span>03</span><h3>Make it understandable</h3><p>Give attention to language, structure, design and the experience of the person using the result.</p></article>
            <article><span>04</span><h3>Test and improve</h3><p>Review what works, identify what does not and make the next iteration more useful.</p></article>
          </div>
        </section>

        <section className="about-report-section about-next">
          <p className="section-kicker"><span>07</span> / WHAT I&apos;M WORKING TOWARDS</p>
          <h2>A practice that keeps <span className="gradient-text">getting better.</span></h2>
          <div className="about-report-grid">
            <p className="about-lead">I want to keep growing as a communicator and writer while becoming more capable at designing and building digital products.</p>
            <div className="about-prose">
              <p>That means improving my writing, deepening my understanding of media and audiences, strengthening my product and technical skills, and learning how to take projects from a promising idea to a reliable experience.</p>
              <p>I&apos;m open to thoughtful collaborations, writing and communication opportunities, product experiments, research programmes and conversations with people who are building useful things.</p>
            </div>
          </div>
          <div className="about-actions">
            <Link className="button button-primary" href="/#work">Explore my projects ↗</Link>
            <Link className="button button-secondary" href="/#writing">Explore my writing ↗</Link>
            <Link className="button button-secondary" href="/#contact">Get in touch ↗</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
