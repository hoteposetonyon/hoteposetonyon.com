"use client";

import { motion, useReducedMotion } from "motion/react";
import styles from "./SkillsSection.module.css";

const groups = [
  {
    number: "01",
    title: "AI & product building",
    description: "Turning ideas and workflows into useful digital products.",
    skills: ["AI app prototyping", "SaaS & MVP development", "No-code / low-code development", "AI assistants & workflow automation", "Product planning"],
  },
  {
    number: "02",
    title: "Web & digital experience",
    description: "Building and improving the experiences people use online.",
    skills: ["Website development", "UI/UX design fundamentals", "Responsive web experiences", "API & platform integrations", "SEO, AEO & GEO fundamentals"],
  },
  {
    number: "03",
    title: "Digital growth & marketing",
    description: "Helping digital projects reach, engage and convert the right people.",
    skills: ["Digital growth strategy", "Lead generation & research", "Social media strategy", "Content strategy", "Email marketing"],
  },
  {
    number: "04",
    title: "Communication & creative",
    description: "Using clear communication and storytelling to make ideas resonate.",
    skills: ["Writing & copywriting", "Public relations", "Storytelling", "Creative content development", "Poetry & spoken word"],
  },
];

const tools = ["Base44", "Lovable", "Replit", "Supabase", "Vercel", "GitHub", "Canva"];

export default function SkillsSection() {
  const reduce = useReducedMotion();
  return (
    <section className={`section ${styles.skillsSection}`} id="skills">
      <div className="container">
        <motion.div className="section-kicker" initial={reduce ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}><span>02</span> / Skills &amp; expertise</motion.div>
        <motion.div className="section-heading" initial={reduce ? false : { opacity: 0, y: 38 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.82, delay: reduce ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}>
          <h2>A multidisciplinary <span className="gradient-text">toolkit.</span></h2>
          <p>A growing mix of technical, creative and strategic capabilities shaped by hands-on projects and continuous learning.</p>
        </motion.div>
        <div className={styles.grid}>
          {groups.map((group, index) => (
            <motion.article className={styles.card} key={group.number} initial={reduce ? false : { opacity: 0, y: 44, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.82, delay: reduce ? 0 : index * 0.12, ease: [0.22, 1, 0.36, 1] }}>
              <div className={styles.cardTop}><span>{group.number}</span><span className={styles.cardMark}>↗</span></div>
              <h3>{group.title}</h3>
              <p className={styles.description}>{group.description}</p>
              <ul>
                {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </motion.article>
          ))}
        </div>
        <div className={styles.tools}>
          <span className={styles.toolsLabel}>Tools &amp; platforms I work with</span>
          <div className={styles.toolList}>
            {tools.map((tool, index) => <motion.span className={styles.tool} key={tool} initial={reduce ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, delay: reduce ? 0 : index * 0.06 }}>{tool}</motion.span>)}
          </div>
        </div>
        <p className={styles.note}>This section reflects areas I actively practise and develop; experience varies by skill and project.</p>
      </div>
    </section>
  );
}
