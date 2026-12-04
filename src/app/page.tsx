"use client";

import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Code2, Github, Layers3,
  Mail, Menu, MonitorSmartphone, Terminal, X, MapPin, Sparkles
} from "lucide-react";
import { useState } from "react";

const projects = [
  {
    number: "01",
    name: "DataCon GH",
    type: "Digital commerce platform",
    description: "A Ghana-focused data bundle vending platform, bringing customer purchasing, payment workflows and business operations into one digital experience.",
    tags: ["Next.js", "TypeScript", "Spring Boot", "Payments"],
    mark: "DC",
    href: "https://github.com/Kcriter00/datacon-gh"
  },
  {
    number: "02",
    name: "GetBack",
    type: "Lost & found platform",
    description: "A product concept focused on helping people report lost and found items, discover potential matches and reconnect belongings with their owners.",
    tags: ["Flutter", "Mobile", "Product design"],
    mark: "GB",
    href: "https://github.com/Kcriter00"
  },
  {
    number: "03",
    name: "G-FIN",
    type: "Fraud intelligence platform",
    description: "A Ghana-focused fraud reporting and intelligence project exploring how structured reports can support awareness, investigation and prevention.",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Web"],
    mark: "GF",
    href: "https://github.com/Kcriter00"
  }
];

const skills = [
  { title: "Frontend", items: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { title: "Backend", items: ["Java", "Spring Boot", "REST APIs", "Node.js"] },
  { title: "Mobile & data", items: ["Flutter", "PostgreSQL", "Firebase", "SQL"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code", "Vercel"] }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="container" style={{ height: 82, display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative", zIndex: 10 }}>
        <a href="#home" aria-label="Frank Kesse home" style={{ fontWeight: 800, fontSize: 20, letterSpacing: "-.08em" }}>FK<span style={{ color: "var(--accent)" }}>.</span></a>
        <nav className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 32, fontSize: 12, color: "var(--muted)" }}>
          <a href="#about">About</a><a href="#work">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
        </nav>
        <a className="secondary-link desktop-nav" href="https://github.com/Kcriter00" target="_blank" rel="noreferrer"><Github size={15}/> GitHub <ArrowUpRight size={14}/></a>
        <button aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)} className="mobile-menu" style={{ display: "none", background: "none", border: 0, color: "white" }}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>
      {menuOpen && <nav className="mobile-nav"><a onClick={closeMenu} href="#about">About</a><a onClick={closeMenu} href="#work">Projects</a><a onClick={closeMenu} href="#skills">Skills</a><a onClick={closeMenu} href="#contact">Contact</a></nav>}

      <section id="home" className="grid-bg" style={{ minHeight: "calc(88vh - 82px)", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
        <div className="container" style={{ paddingTop: 76, paddingBottom: 100, position: "relative" }}>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
            <div className="eyebrow" style={{ display: "flex", alignItems: "center", gap: 10 }}><span style={{ width: 7, height: 7, borderRadius: 99, background: "var(--accent)", boxShadow: "0 0 16px var(--accent)" }}/> Software developer · Ghana</div>
            <h1 style={{ fontSize: "clamp(52px, 9vw, 104px)", lineHeight: .99, letterSpacing: "-.085em", maxWidth: 900, margin: "28px 0 24px", fontWeight: 700 }}>I build digital<br/><span style={{ color: "var(--accent)" }}>things that matter.</span></h1>
            <p className="muted" style={{ maxWidth: 570, fontSize: "clamp(15px, 2vw, 18px)", lineHeight: 1.85 }}>I’m Frank Kesse Ampadu — a software developer interested in turning real-world problems into useful, thoughtfully built digital products.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 34 }}><a className="primary-link" href="#work">Explore my work <ArrowUpRight size={16}/></a><a className="secondary-link" href="#contact">Let’s connect <ArrowRight size={15}/></a></div>
          </motion.div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 76 }}><span className="pill"><MapPin size={13}/> Ghana</span><span className="pill"><Code2 size={13}/> Web & mobile development</span><span className="pill"><Sparkles size={13}/> Building with purpose</span></div>
          <a href="#about" aria-label="Scroll to about section" style={{ position: "absolute", right: 0, bottom: 28, color: "var(--muted)" }}><ArrowDown size={20}/></a>
        </div>
        <div aria-hidden="true" style={{ position: "absolute", width: 420, height: 420, borderRadius: "50%", right: "-180px", top: "12%", background: "rgba(196,243,107,.07)", filter: "blur(90px)", pointerEvents: "none" }}/>
      </section>

      <section id="about" className="section">
        <div className="container" style={{ display: "grid", gridTemplateColumns: "minmax(0, .8fr) minmax(0, 1.2fr)", gap: 70 }}>
          <div className="section-heading"><div className="eyebrow">01 / About</div><h2>Curious by nature.<br/><span style={{ color: "var(--accent)" }}>Builder by choice.</span></h2></div>
          <div style={{ paddingTop: 24 }}>
            <p style={{ color: "#d5ddd6", fontSize: 17, lineHeight: 1.9, marginTop: 0 }}>I enjoy working across the software development process — understanding a problem, shaping an experience and building the technology behind it.</p>
            <p className="muted" style={{ lineHeight: 1.9 }}>My work and learning span web applications, backend systems and mobile experiences. I’m especially interested in practical technology that can make everyday services more accessible and useful.</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}><span className="pill"><MonitorSmartphone size={14}/> Product-minded development</span><span className="pill"><Layers3 size={14}/> Full-stack foundations</span></div>
          </div>
        </div>
      </section>

      <section id="work" className="section">
        <div className="container">
          <div className="section-heading"><div className="eyebrow">02 / Selected work</div><h2>Projects built around<br/>real-world problems.</h2><p className="muted" style={{ lineHeight: 1.8 }}>A selection of products and concepts I’ve worked on. Each one represents a different problem space and an opportunity to learn by building.</p></div>
          <div className="project-grid">{projects.map((project, index) => <motion.article key={project.number} className="card project-card" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .45, delay: index * .08 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span className="eyebrow">{project.number} / CASE STUDY</span><span style={{ color: "var(--accent)", font: "500 12px 'DM Mono'" }}>{project.mark}</span></div>
            <div style={{ height: 1, background: "var(--line)", margin: "25px 0" }}/>
            <div className="eyebrow" style={{ color: "var(--muted)", letterSpacing: ".08em" }}>{project.type}</div>
            <h3 style={{ fontSize: 28, letterSpacing: "-.05em", margin: "10px 0 12px" }}>{project.name}</h3>
            <p className="muted" style={{ lineHeight: 1.8, fontSize: 13, minHeight: 94 }}>{project.description}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7, margin: "20px 0 26px" }}>{project.tags.map(tag => <span key={tag} className="pill" style={{ padding: "7px 10px", fontSize: 10 }}>{tag}</span>)}</div>
            <a href={project.href} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--accent)", fontSize: 12, fontWeight: 700 }}>View on GitHub <ArrowUpRight size={14}/></a>
          </motion.article>)}</div>
        </div>
      </section>

      <section id="skills" className="section">
        <div className="container">
          <div className="section-heading"><div className="eyebrow">03 / Toolkit</div><h2>Tools I use to<br/>bring ideas to life.</h2><p className="muted" style={{ lineHeight: 1.8 }}>A growing toolkit across frontend, backend, mobile development and the tools that support the build process.</p></div>
          <div className="skill-grid">{skills.map((group, index) => <div className="card skill-card" key={group.title}><div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22 }}><span className="skill-index">0{index + 1}</span><h3 style={{ margin: 0, fontSize: 16 }}>{group.title}</h3></div><div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{group.items.map(item => <span className="pill" key={item}>{item}</span>)}</div></div>)}</div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container"><div className="contact-panel card">
          <div className="eyebrow">04 / Contact</div><h2 style={{ fontSize: "clamp(38px, 7vw, 72px)", letterSpacing: "-.07em", lineHeight: 1.05, margin: "20px 0" }}>Have a good idea?<br/><span style={{ color: "var(--accent)" }}>Let’s build it.</span></h2>
          <p className="muted" style={{ maxWidth: 480, lineHeight: 1.8 }}>I’m open to meaningful conversations, collaborations and opportunities to build useful software.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 28 }}><a className="primary-link" href="https://github.com/Kcriter00" target="_blank" rel="noreferrer"><Github size={16}/> Find me on GitHub <ArrowUpRight size={15}/></a><a className="secondary-link" href="mailto:ampadufrankkesse@gmail.com"><Mail size={15}/> Email me</a><a className="secondary-link" href="https://www.linkedin.com/in/frank-kesse-ampadu-098924393/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15}/></a></div>
        </div></div>
      </section>

      <footer className="container" style={{ padding: "28px 0 36px", display: "flex", justifyContent: "space-between", gap: 20, flexWrap: "wrap", color: "var(--muted)", fontSize: 11 }}><span>© {new Date().getFullYear()} Frank Kesse Ampadu</span><span>Designed with intention. Built with code.</span><a href="#home" style={{ color: "var(--accent)" }}>Back to top ↑</a></footer>
      <style jsx global>{`
        .project-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; }
        .project-card { padding:26px; min-width:0; }
        .skill-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; }
        .skill-card { padding:26px; }
        .skill-index { color:var(--accent); font:12px "DM Mono"; }
        .contact-panel { padding:clamp(28px,6vw,64px); background:radial-gradient(ellipse at 100% 0%,rgba(196,243,107,.09),transparent 48%),var(--panel); }
        .mobile-nav { display:none; }
        @media(max-width:800px) { .project-grid { grid-template-columns:1fr; } #about .container { grid-template-columns:1fr !important; gap:0 !important; } .section-heading { margin-bottom:28px; } }
        @media(max-width:700px) { .desktop-nav { display:none !important; } .mobile-menu { display:block !important; } .mobile-nav { display:flex; flex-direction:column; gap:20px; padding:20px 24px 26px; border-bottom:1px solid var(--line); background:var(--bg); position:absolute; z-index:9; width:100%; } .skill-grid { grid-template-columns:1fr; } }
      `}</style>
    </main>
  );
}