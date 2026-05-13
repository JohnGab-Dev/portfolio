import { useState, useEffect, useRef } from "react";
import { 
  Menu, 
  X, 
  Mail, 
  GitPullRequest,
  Cat,
  PillBottle, 
  ClipboardPlus, 
  ClipboardList,
  Bot,
  Code,
  FileCode,
  SquareCode,
  CloudCog,
  MonitorCog,
  ChartColumnDecreasing,
  BrickWallShield,
  Moon,
  Sun

} from 'lucide-react'

// ─────────────────────────────────────────────────────────────
//  IMAGES — replace these with your own URLs or import paths
// ─────────────────────────────────────────────────────────────

const MY_PHOTO = "/prof-2.jpg";

const PROJECT_IMAGES = {
  animalaccess: [
    "/animalaccess/no1.png",
    "/animalaccess/no2.png",
    "/animalaccess/no3.png",
    "/animalaccess/no4.png",
    "/animalaccess/no5.png",
    "/animalaccess/no6.png",
    "/animalaccess/no7.png",

  ],
  napsan: [
    "/napsan/no5.png",
    "/napsan/no1.png",
    "/napsan/no2.png",
    "/napsan/no3.png",
    "/napsan/no4.png",
    
  ],
  reportmaker: [
    "/reportmaker/no1.png",
    "/reportmaker/no2.png",
    "/reportmaker/no3.png",
    "/reportmaker/no4.png",
  ],
  todolist: [
    "/todolist/no1.png",
    "/todolist/no2.png",
    "/todolist/no3.png",
    "/todolist/no4.png",
  ],
};


const cn = (...classes) => classes.filter(Boolean).join(" ");


const projects = [
  {
    id: "animalaccess",
    icon: <Cat size={15} />,
    title: "Animal Access Veterinary Clinic Management System with Client Portal",
    desc: "A scalable veterinary clinic management system with pet records, appointment booking, inventory and a pet owner portal — built for fast, efficient, and modern clinic operations.",
    tags: ["HTML", "Tailwind", "Javascript", "Codeigniter", "MYSQL", "SMTP"],
    images: PROJECT_IMAGES.animalaccess,
  },
  {
    id: "napsan",
    icon: <PillBottle size={15} />,
    title: "POS with Inventory Management System for NAPSAN Pharmacy",
    desc: "A modern pharmacy inventory management system designed for efficient stock monitoring, sales tracking, expiration management, and streamlined daily operations.",
    tags: ["HTML", "Tailwind", "PHP", "MYSQL", "XAMPP"],
    images: PROJECT_IMAGES.napsan,
  },
  {
    id: "reportmaker",
    icon: <ClipboardPlus size={15} />,
    title: "Report Maker",
    desc: "An automated OJT report maker that helps students create, organize, and export professional internship reports quickly and efficiently.",
    tags: ["React.js", "Talwind", "Laravel", "MYSQL", "SMTP"],
    images: PROJECT_IMAGES.reportmaker,
  },
  {
    id: "relay",
    icon: <ClipboardList size={15} />,
    title: "TodoFlow",
    desc: "A clean and responsive task management app for organizing daily activities, tracking progress, and improving productivity.",
    tags: ["React.js", "Tailwind", "Node.js", "Express.js", "MYSQL"],
    images: PROJECT_IMAGES.todolist,
  },
];

const skills = [
  "React.js", "Tailwind CSS", "Bootstrap CSS", "Node.js", "Native Php", "Express.js", "Codeigniter", "Laravel", "MySQL", "Github"
];

const otherLanguages = [
  "Python", "Java", "C++", "TypeScript"
];

const analyticsSkills = [
  "Excel & Power Query", "SQL", "Power BI", "Data Visualization", "Statistical Analysis", "Google Sheets", "Data Cleaning"
];

const vaSkills = [
  "Email Management", "Calendar Scheduling", "Customer Support", "Data Entry", "Social Media Management", "Project Coordination", "Administrative Support", "Google Workspace", "MS Office"
];

const itSupportSkills = [
  "Basic Network Troubleshooting", "Windows Support", "Remote Assistance", "Hardware Setup", "Software Installation", "Cloud Services", "Cybersecurity Basics", "System Maintenance", "Basic System Administration"
];

const certifications = [
  { name: "Learn PHP and MySQL for Web Application and Web Development", issuer: "Udemy", date: "2024", icon: <Code />, image: "/certifications/php.jpg" },
  { name: "HTML5 & CSS3 Complete Course: Build Websites like a Pro ", issuer: "Udemy", date: "2024", icon: <FileCode />, image: "/certifications/html-css3.jpg" },
  { name: "CSS, Bootstrap And Javascript And Python Stack Course", issuer: "Udemy", date: "2024", icon: <SquareCode />, image: "/certifications/css-b-js-py.jpg" },
  { name: "Exploring Internet of Things with Cisco Packet Tracer", issuer: "Cisco Networking Academy", date: "2025", icon: <CloudCog />, image: "/certifications/iot.png" },
  { name: "Operating System Support", issuer: "Cisco Networking Academy", date: "2025", icon: <MonitorCog />, image: "/certifications/oss.png" },
  { name: "Introduction to Data Science", issuer: "Cisco Networking Academy", date: "2025", icon: <ChartColumnDecreasing />, image: "/certifications/ids.png" },
  { name: "Cyber Threat Management", issuer: "Cisco Networking Academy", date: "2025", icon: <BrickWallShield />, image: "/certifications/ctm.png" },
  { name: "Robotics Technology Training ", issuer: "Felta Multi-Media Inc.", date: "2025", icon: <Bot />, image: "/certifications/felta.png" },
];


const experience = [
  { date: "2022 — Now", role: "Administrative Assistant and Developer", company: "RVSANCHEZ Dressed Chicken and Meat Store and NAPSAN Pharmacy", desc: "Served as a developer and administrative assistant, managing system development, system maintenance, and daily digital operations." },
  { date: "2026", role: "Web Developer/Support Intern", company: "BASC-DTO Office", desc: "Collaborated with fellow intern developers to develop, maintain, and refactor web-based systems, including a library survey management system and the BASC-DTO web-based management system." },
  { date: "2024 — 2025", role: "Full-Stack Web Developer", company: "Capstone project", desc: "Developed a web-based management system with a pet owner portal for Animal Access Veterinary Clinic to streamline appointments, records, and clinic operations." },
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
  const [active, setActive] = useState("About");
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
                {['About', 'Projects', 'Skills', 'Certifications', 'Experience', 'Contact'].map((id) => (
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
                    <button className="theme-btn" onClick={() => setDark(!dark)}>{dark ? <Sun size={15} /> : <Moon size={15} />}</button>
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
      <section className="hero" id="About">
        <div className="hero-inner">
          <div className="hero-content">
            
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Available for new projects
            </div>
            <h2 className="hero-name">Hi, I am John Gabriel Completo</h2>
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

      {/* Other Languages */}
      <section className="section" id="Other Languages">
        <FadeSection>
          <div className="section-label">Other Languages</div>
          <h2 className="section-title">Additional programming languages</h2>
          <p className="section-sub">Experience about the basics of other programming languages.</p>
          <div className="skills-grid">
            {otherLanguages.map(s => (
              <div className="skill-item" key={s}><span className="skill-dot" />{s}</div>
            ))}
          </div>
        </FadeSection>
      </section>

      <div className="divider" />

      {/* Data Analytics */}
      <section className="section" id="Data Analytics">
        <FadeSection>
          <div className="section-label">Data Analytics</div>
          <h2 className="section-title">Analytics & Insights</h2>
          <p className="section-sub">Transforming raw data into actionable insights through comprehensive analysis and visualization.</p>
          <div className="skills-grid">
            {analyticsSkills.map(s => (
              <div className="skill-item" key={s}><span className="skill-dot" />{s}</div>
            ))}
          </div>
        </FadeSection>
      </section>

      <div className="divider" />

      {/* Virtual Assistant */}
      <section className="section" id="Virtual Assistant">
        <FadeSection>
          <div className="section-label">Virtual Assistant</div>
          <h2 className="section-title">Administrative Services</h2>
          <p className="section-sub">Comprehensive virtual assistant support to streamline operations and enhance productivity.</p>
          <div className="skills-grid">
            {vaSkills.map(s => (
              <div className="skill-item" key={s}><span className="skill-dot" />{s}</div>
            ))}
          </div>
        </FadeSection>
      </section>

      <div className="divider" />

      {/* IT Support */}
      <section className="section" id="IT Support">
        <FadeSection>
          <div className="section-label">IT Support</div>
          <h2 className="section-title">Technical Solutions</h2>
          <p className="section-sub">Professional IT support and technical assistance to keep your systems running smoothly.</p>
          <div className="skills-grid">
            {itSupportSkills.map(s => (
              <div className="skill-item" key={s}><span className="skill-dot" />{s}</div>
            ))}
          </div>
        </FadeSection>
      </section>

      <div className="divider" />

      {/* Certifications */}
      <section className="section" id="Certifications">
        <FadeSection>
          <div className="section-label">Credentials</div>
          <h2 className="section-title">Certifications</h2>
          <p className="section-sub">Professional certifications and credentials that validate my expertise and commitment to continuous learning.</p>
          <div className="certifications-grid">
            {certifications.map(cert => (
              <div className="cert-item" key={cert.name} onClick={() => setLightbox({ images: [cert.image], index: 0 })}>
                <div className="cert-icon">{cert.icon}</div>
                <div className="cert-content">
                  <div className="cert-name">{cert.name}</div>
                  <div className="cert-issuer">{cert.issuer}</div>
                  <div className="cert-date">{cert.date}</div>
                </div>
              </div>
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