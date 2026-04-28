import { useState, useEffect, useRef } from "react";
import { Menu, X, Mail, GitPullRequest } from 'lucide-react'

// ─────────────────────────────────────────────────────────────
//  IMAGES — replace these with your own URLs or import paths
// ─────────────────────────────────────────────────────────────

const MY_PHOTO = "/prof-2.jpg";

const PROJECT_IMAGES = {
  lumina: [
    "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&h=450&fit=crop",
    "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&h=450&fit=crop",
    "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=450&fit=crop",
  ],
  quanta: [
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=450&fit=crop",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop",
  ],
  fieldwork: [
    "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=450&fit=crop",
    "https://images.unsplash.com/photo-1542626991-cbc4e32524cc?w=800&h=450&fit=crop",
  ],
  relay: [
    "https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=800&h=450&fit=crop",
  ],
};


const cn = (...classes) => classes.filter(Boolean).join(" ");


const projects = [
  {
    id: "lumina",
    icon: "⬡",
    title: "Lumina Design System",
    desc: "A scalable component library built for fast-moving product teams. Covers 60+ components, dark mode, and a11y.",
    tags: ["React", "TypeScript", "Storybook", "CSS"],
    images: PROJECT_IMAGES.lumina,
  },
  {
    id: "quanta",
    icon: "◈",
    title: "Quanta Analytics",
    desc: "Real-time data dashboard for monitoring infrastructure metrics. Built for sub-100ms render performance.",
    tags: ["Next.js", "D3", "WebSockets", "Postgres"],
    images: PROJECT_IMAGES.quanta,
  },
  {
    id: "fieldwork",
    icon: "⬟",
    title: "Fieldwork CMS",
    desc: "Headless content management platform with visual block editor and API-first architecture.",
    tags: ["Node.js", "GraphQL", "React", "S3"],
    images: PROJECT_IMAGES.fieldwork,
  },
  {
    id: "relay",
    icon: "◉",
    title: "Relay — Email SDK",
    desc: "Open-source SDK for transactional email with template rendering and delivery tracking built-in.",
    tags: ["TypeScript", "Handlebars", "SMTP", "CLI"],
    images: PROJECT_IMAGES.relay,
  },
];

const skills = [
  "React.js", "Tailwind CSS", "Bootstrap CSS", "Node.js", "Native Php", "Express.js", "Codeigniter", "Laravel", "MySQL", "Github"
];

const experience = [
  { date: "2022 — Now", role: "Senior Frontend Engineer", company: "Vercel", desc: "Lead the dashboard infrastructure team. Own the component system used across all Vercel products." },
  { date: "2020 — 2022", role: "Full-Stack Engineer", company: "Linear", desc: "Built core project management features. Reduced initial load time by 40% through architecture improvements." },
  { date: "2018 — 2020", role: "UI Engineer", company: "Stripe", desc: "Contributed to the Stripe Dashboard. Worked on the payments flow and data visualization components." },
];

function useScrollFade() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.classList.add("visible"); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function FadeSection({ children, className, ...props }) {
  const ref = useScrollFade();
  return <div ref={ref} className={cn("fade-in", className)} {...props}>{children}</div>;
}

function Lightbox({ images, startIndex, onClose }) {
  const [idx, setIdx] = useState(startIndex);
  const prev = (e) => { e.stopPropagation(); setIdx(i => (i - 1 + images.length) % images.length); };
  const next = (e) => { e.stopPropagation(); setIdx(i => (i + 1) % images.length); };

  useEffect(() => {
    const h = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setIdx(i => (i - 1 + images.length) % images.length);
      if (e.key === "ArrowRight") setIdx(i => (i + 1) % images.length);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [images.length, onClose]);

  return (
    <div className="lightbox" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose}>×</button>
      {images.length > 1 && <button className="lightbox-nav lightbox-prev" onClick={prev}>‹</button>}
      <img className="lightbox-img" src={images[idx]} alt="" onClick={e => e.stopPropagation()} />
      {images.length > 1 && <button className="lightbox-nav lightbox-next" onClick={next}>›</button>}
      {images.length > 1 && (
        <div className="lightbox-counter">{idx + 1} / {images.length}</div>
      )}
    </div>
  );
}

export default function Homepage() {
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  const scrollTo = (id) => {
    setActive(id);
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className={cn("portfolio", dark && "dark")}>

      {/* Nav */}
      <nav className="nav">
        <span className="nav-logo">JohnGab-Dev</span>
        <div className="nav-menu">
            <div className={cn("nav-links", menuOpen && "open")}>
                {['Projects', 'Skills', 'Experience', 'Contact'].map((id) => (
                    <button
                    key={id}
                    className={cn("nav-link", active === id && "active")}
                    onClick={() => scrollTo(id)}
                    >
                    {id}
                    </button>
                ))}
                </div>
                <div className="nav-right">
                    <button className="theme-btn" onClick={() => setDark(!dark)}>{dark ? "☀" : "⏾"}</button>
                </div>
                <button
                className={cn("nav-toggle", menuOpen && "open")}
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={menuOpen}
                >
                   {!menuOpen ? <Menu /> : <X />}
                </button>
        </div>
        
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Available for new projects
            </div>
            <h1 className="hero-title">
              Building reliable web applications<br />
              <em>people love to use.</em>
            </h1>
            <p className="hero-desc">
              Full stack web developer dedicated to building scalable systems, clean interfaces, and smooth user experiences.
            </p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => scrollTo("Projects")}>View my work →</button>
              <button className="btn-outline" onClick={() => scrollTo("Contact")}>Get in touch</button>
            </div>
          </div>
          {/* Replace MY_PHOTO at the top of the file to change this */}
          <img src={MY_PHOTO} alt="Profile" className="avatar" />
        </div>
      </section>

      <div className="divider" />

      {/* Work */}
      <section className="section" id="Projects">
        <FadeSection>
          <div className="section-label">Selected work</div>
          <h2 className="section-title">Projects I'm proud of</h2>
          <p className="section-sub">
            A few things I've built — from design systems to developer tools and data dashboards.
          </p>
          <div className="cards-grid">
            {projects.map((p) => (
              <div className="card" key={p.id} onClick={() => p.images.length && setLightbox({ images: p.images, index: 0 })}>
                <div className="card-thumb">
                  {/* Replace PROJECT_IMAGES.{id} at the top of the file to change thumbnails */}
                  <img src={p.images[0]} alt={p.title} />
                  {p.images.length > 1 && (
                    <span className="card-thumb-badge">+{p.images.length - 1} photos</span>
                  )}
                </div>
                <div className="card-body">
                  <div className="card-header">
                    <div className="card-icon">{p.icon}</div>
                    <span className="card-arrow">↗</span>
                  </div>
                  <div className="card-title">{p.title}</div>
                  <div className="card-desc">{p.desc}</div>
                  <div className="card-tags">
                    {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeSection>
      </section>

      <div className="divider" />

      {/* Skills */}
      <section className="section" id="Skills">
        <FadeSection>
          <div className="section-label">Toolkit</div>
          <h2 className="section-title">What I work with</h2>
          <p className="section-sub">Technologies I reach for when building products. Always learning, never settling.</p>
          <div className="skills-grid">
            {skills.map(s => (
              <div className="skill-item" key={s}><span className="skill-dot" />{s}</div>
            ))}
          </div>
        </FadeSection>
      </section>

      <div className="divider" />

      {/* Experience */}
      <section className="section" id="Experience">
        <FadeSection>
          <div className="section-label">Career</div>
          <h2 className="section-title">Where I've worked</h2>
          <div className="exp-list">
            {experience.map(e => (
              <div className="exp-item" key={e.company}>
                <div className="exp-date">{e.date}</div>
                <div>
                  <div className="exp-role">{e.role}</div>
                  <div className="exp-company">{e.company}</div>
                  <div className="exp-desc">{e.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </FadeSection>
      </section>

      <div className="divider" />

      {/* Contact */}
      <section className="section" id="Contact">
        <FadeSection>
          <div className="section-label">Contact</div>
          <div className="contact-card">
            <h2 className="contact-title">Let's build something.</h2>
            <p className="contact-sub">Open to freelance, full-time opportunities, and interesting conversations.</p>
            <div className="contact-links">
              <button className="contact-link"><Mail size={12} /> gabrielcompleto3433@gmail.com</button>
              <a href="https://github.com/JohnGab-Dev" target="_blank"><button className="contact-link"><GitPullRequest size={12} /> GitHub</button></a>
              <a href="https://www.linkedin.com/authwall?trk=bf&trkInfo=AQF6n7ZB4ldvjQAAAZ3RoLropuxXThp2mmVHiMSj023hF_5cb0-rnWRmi8kUceDuH-hyL3XzVUEAPRGNnGRtuX6RW7X2GxVTG3F6m7wLoNse4xfPLO54OWmbPpKK0-PyLuXL7nY=&original_referer=&sessionRedirect=https%3A%2F%2Fwww.linkedin.com%2Fin%2Fjohn-gabriel-completo-98a634404%3Futm_source%3Dshare_via%26utm_content%3Dprofile%26utm_medium%3Dmember_android"><button className="contact-link" target="_blank">in LinkedIn</button></a>
              <a href="https://www.facebook.com/jhon.completo" target="_blank"><button className="contact-link">f Facebook</button></a>
            </div>
          </div>
        </FadeSection>
      </section>

      <footer className="footer">
        <span>© 2026 John Gabriel Completo. All rights reserved.</span>
        <span>Built with React</span>
      </footer>

      {lightbox && (
        <Lightbox images={lightbox.images} startIndex={lightbox.index} onClose={() => setLightbox(null)} />
      )}
    </div>
  );
}