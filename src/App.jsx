import React, { useEffect, useState } from "react";

const profile = {
  name: "Srinivasarao Godugu",
  role: "Junior Java Developer",
  email: "srinugodugu112233@gmail.com",
  phone: "+91 63041 75312",
  location: "Guntur, Andhra Pradesh, India",
  github: "https://github.com/srinugodugu1234-collab",
  linkedin: "https://www.linkedin.com/in/srinivasarao-godugu-0a59343b3/",
  leetcode: "https://leetcode.com/u/srinu_01/",
  resume: "/Srinivasarao_Godugu_Resume.pdf",
  photo: "/Srinu_IMG.jpeg",
};

const navigation = [
  ["about", "About"], ["experience", "Experience"], ["skills", "Skills"],
  ["projects", "Projects"], ["education", "Education"], ["contact", "Contact"],
];

const experience = [
  {
    company: "Brain Serve Groups (ICPM Pvt Ltd)",
    initial: "BS",
    location: "Hyderabad, Telangana · On-site",
    roles: [
      {
        title: "Junior Java Developer",
        period: "Apr 2025 – Present",
        type: "Full-time",
        current: true,
        points: [
          "Develop and maintain backend applications with Java, Spring Boot, Hibernate, REST APIs and Microservices.",
          "Design RESTful APIs and integrate MySQL and Oracle 19c/21c databases using JPA and Hibernate.",
          "Contribute backend services, features and performance improvements to Operation Yuva Sankalp (OYS), an AI-powered career platform.",
          "Work with AWS, Docker and Maven for deployments, resource management and dependency management.",
          "Participate in API testing with Postman, unit testing with JUnit, debugging, code reviews and Agile delivery using Git, JIRA and ServiceNow.",
        ],
        tags: ["Java", "Spring Boot", "Microservices", "Oracle", "AWS", "Docker"],
      },
      {
        title: "Java Developer Intern",
        period: "Nov 2024 – Apr 2025",
        type: "Internship",
        points: [
          "Assisted with Java, Spring Boot and React full-stack application development.",
          "Built backend modules, REST APIs and database operations using Hibernate and MySQL.",
          "Integrated frontend components with backend services and supported testing, bug fixes and code optimization.",
          "Participated in sprint planning, stand-ups, documentation and code reviews.",
        ],
        tags: ["Java", "Spring Boot", "React", "Hibernate", "MySQL"],
      },
    ],
  },
  {
    company: "5xtra",
    initial: "5X",
    location: "Hyderabad, Telangana · Remote",
    roles: [
      {
        title: "Software Engineer",
        period: "Jun 2024 – Sep 2024",
        type: "Apprenticeship",
        points: [
          "Developed a banking application using Java, Spring Boot, React, REST APIs, Hibernate, JPA and SQL.",
          "Implemented customer registration, account management, balance enquiry, fund transfers and transaction history.",
          "Integrated frontend and backend services through REST APIs and used Git for version control.",
        ],
        tags: ["Java", "Spring Boot", "React", "JPA", "SQL", "Git"],
      },
    ],
  },
];

const skillGroups = [
  { title: "Backend Engineering", icon: "code", skills: ["Java", "Spring Boot", "Spring MVC", "Hibernate", "JPA", "REST APIs", "Microservices", "Dependency Injection", "OOP", "Collections", "Exception Handling", "Multithreading", "MVC / Layered Architecture"] },
  { title: "Databases", icon: "database", skills: ["SQL", "MySQL", "Oracle 19c / 21c", "PL/SQL", "Joins", "Stored Procedures", "Indexing", "Query Optimization"] },
  { title: "Frontend Development", icon: "monitor", skills: ["React JS", "JavaScript (ES6+)", "HTML5", "CSS3", "React Hooks", "State Management", "Responsive UI"] },
  { title: "Cloud & DevOps", icon: "cloud", skills: ["AWS EC2", "AWS S3", "AWS IAM", "Docker", "Maven", "Git", "GitHub", "Linux", "Windows"] },
  { title: "Testing & Collaboration", icon: "check", skills: ["JUnit", "Postman", "JIRA", "ServiceNow", "Agile", "Eclipse", "IntelliJ IDEA", "VS Code"] },
  { title: "AI-assisted Development", icon: "spark", skills: ["ChatGPT", "Claude", "Grok", "GitHub Copilot", "AI-assisted Debugging", "Documentation"] },
];

const projects = [
  {
    title: "Operation Yuva Sankalp",
    subtitle: "Career enablement platform",
    type: "Professional project",
    icon: "briefcase",
    description: "AI-powered digital platform supporting students' career readiness and learning.",
    features: ["Backend service development", "REST API integration", "Feature implementation and performance improvements"],
    tags: ["Java", "Spring Boot", "REST APIs", "Oracle", "React"],
  },
  {
    title: "SmartMart",
    subtitle: "E-commerce microservices platform",
    type: "Portfolio project",
    icon: "cart",
    description: "A scalable commerce platform with independently structured backend services.",
    features: ["Product, order and user management APIs", "Database integration with Hibernate and MySQL", "Docker containerization"],
    tags: ["Spring Boot", "Microservices", "Hibernate", "MySQL", "React", "Docker"],
  },
  {
    title: "BankEase",
    subtitle: "Digital banking system",
    type: "Portfolio project",
    icon: "bank",
    description: "A secure banking application focused on account operations and reliable transactions.",
    features: ["Account management and fund transfers", "Transaction history", "Spring Security and exception handling"],
    tags: ["Java", "Spring Boot", "Spring Security", "Hibernate", "MySQL"],
  },
  {
    title: "MediCare",
    subtitle: "Hospital management system",
    type: "Portfolio project",
    icon: "medical",
    description: "A full-stack hospital management application with integrated backend services.",
    features: ["Patient management and appointments", "Medical records", "REST API integration and Docker deployment"],
    tags: ["Spring Boot", "Hibernate", "MySQL", "React", "Docker"],
  },
];

const education = [
  { degree: "B.Tech · Computer Science & Engineering", school: "Newtons Institute of Science and Technology, JNTU Kakinada", period: "2021 – 2025", score: "8.13 / 10 CGPA" },
  { degree: "Intermediate · MPC", school: "Krishnaveni Junior College", period: "2019 – 2021", score: "94.4%" },
  { degree: "SSC", school: "St Anns School", period: "2018 – 2019", score: "9.7 GPA" },
];
const certifications = [
  ["Spring Boot 3, Spring Framework 6 & Hibernate for Beginners", "Udemy"],
  ["AWS Academy Cloud Foundations", "AWS Academy"],
  ["SQL and Relational Databases", "IBM SkillsBuild"],
  ["JavaScript Essentials", "Accenture"],
];

const paths = {
  arrow: <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
  upRight: <><path d="M7 17 17 7"/><path d="M7 7h10v10"/></>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 17v3h16v-3"/></>,
  moon: <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z"/>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  code: <><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/></>,
  monitor: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4m-4 0h8"/></>,
  cloud: <path d="M7 18h11a4 4 0 0 0 1-7.9A7 7 0 0 0 5.3 9.3 4.5 4.5 0 0 0 7 18Z"/>,
  check: <><rect x="3" y="3" width="18" height="18" rx="4"/><path d="m7 12 3 3 7-7"/></>,
  spark: <><path d="M12 2 9 9l-7 3 7 3 3 7 3-7 7-3-7-3-3-7Z"/></>,
  briefcase: <><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V3h8v4M3 12h18m-11 0v3h4v-3"/></>,
  cart: <><path d="M2 3h3l3 12h11l3-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></>,
  bank: <><path d="m3 9 9-6 9 6H3Zm1 11h16M6 10v7m6-7v7m6-7v7M3 17h18"/></>,
  medical: <><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M12 9v7m-3.5-3.5h7"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></>,
  phone: <path d="m8 3 3 5-3 3c1.5 3.5 3.5 5.5 7 7l3-3 4 3c-1 4-4 4-6 3C9 19 5 15 3 8 2 5 4 3 8 3Z"/>,
  award: <><circle cx="12" cy="8" r="5"/><path d="m8 12-2 9 6-3 6 3-2-9"/></>,
};
function Icon({ name, size = 20 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
function Tags({ items }) {
  return <ul className="tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
function Section({ id, title, children }) {
  return <section className="section" id={id} aria-labelledby={id + "-title"}>
    <div className="section-heading"><h2 id={id + "-title"}>{title}</h2><span aria-hidden="true" /></div>
    {children}
  </section>;
}
function ExternalLink({ href, children, className = "" }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<Icon name="upRight" size={16}/></a>;
}
function Avatar() {
  const [imageError, setImageError] = useState(false);
  return <div className="portrait">
    {imageError ? <span className="initials" aria-hidden="true">SG</span> :
      <img src={profile.photo} alt={profile.name} width="320" height="320" onError={() => setImageError(true)} />}
  </div>;
}

const App = () => {
  const [theme, setTheme] = useState(() => {
    try { const saved = localStorage.getItem("srinu-theme"); return saved === "light" || saved === "dark" ? saved : "dark"; }
    catch { return "dark"; }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    try { localStorage.setItem("srinu-theme", theme); } catch { /* Storage may be unavailable. */ }
  }, [theme]);
  useEffect(() => {
    const closeMenu = event => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", closeMenu);
    return () => window.removeEventListener("keydown", closeMenu);
  }, []);

  return (
    <div className="portfolio" data-theme={theme}>
      <style>{styles}</style>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="header">
        <div className="wrap nav-wrap">
          <a className="brand" href="#hero" onClick={() => setMenuOpen(false)} aria-label="Srinu — home">srinu<span>.</span></a>
          <nav id="main-navigation" aria-label="Main navigation" className={menuOpen ? "nav-links open" : "nav-links"}>
            {navigation.map(([id, label]) => <a key={id} href={"#" + id} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <button className="icon-button" type="button" aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              <Icon name={theme === "dark" ? "sun" : "moon"}/>
            </button>
            <button className="icon-button menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
              <Icon name={menuOpen ? "close" : "menu"}/>
            </button>
          </div>
        </div>
      </header>
      <main id="main" className="wrap">
        <section className="hero" id="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">HELLO, I’M SRINU</p>
            <h1 id="hero-title">Srinivasarao<br/>Godugu<span>.</span></h1>
            <p className="hero-role">Java Developer <span> / </span> Backend Engineer</p>
            <p className="hero-description">I build scalable backend services, REST APIs and full-stack applications with Java, Spring Boot, Hibernate and React. I bring 2+ years of software development experience and a focus on maintainable, reliable systems.</p>
            <div className="button-row">
              <a className="button primary" href={profile.resume} download><Icon name="download" />Download résumé</a>
              <a className="button secondary" href="#projects">Explore my work<Icon name="arrow" /></a>
            </div>
            <div className="socials" aria-label="Professional profiles">
              <ExternalLink href={profile.github}>GitHub</ExternalLink>
              <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
              <ExternalLink href={profile.leetcode}>LeetCode</ExternalLink>
            </div>
          </div>
          <aside className="profile-card" aria-label="Professional profile">
            <Avatar />
            <div className="profile-card-info">
              <h2>{profile.role}</h2>
              <p>Brain Serve Groups (ICPM Pvt Ltd)</p>
              <p className="location"><Icon name="pin" size={16}/> Hyderabad, India</p>
            </div>
            <div className="profile-facts">
              <div><strong>2+</strong><span>Years of experience</span></div>
              <div><strong>8.13</strong><span>B.Tech CGPA</span></div>
            </div>
          </aside>
        </section>

        <Section id="about" title="About me">
          <div className="about-grid">
            <div className="about-copy">
              <p>I am a Java developer with hands-on experience building enterprise applications using Spring Boot, Hibernate, Microservices and REST APIs. My work combines reliable backend architecture with database integration, testing and cloud deployment.</p>
              <p>At Brain Serve Groups, I contribute to Operation Yuva Sankalp (OYS), an AI-powered career enablement platform. I collaborate with cross-functional teams to develop new features, improve performance and deliver maintainable software.</p>
              <p>I'm interested in Java Developer, Spring Boot Developer and Full Stack Developer opportunities where I can contribute to enterprise engineering and continue growing.</p>
            </div>
            <dl className="details">
              <div><dt>Based in</dt><dd>{profile.location}</dd></div>
              <div><dt>Current role</dt><dd>{profile.role}</dd></div>
              <div><dt>Core focus</dt><dd>Java · Spring Boot · APIs</dd></div>
              <div><dt>Languages</dt><dd>English, Telugu, Hindi</dd></div>
            </dl>
          </div>
        </Section>

        <Section id="experience" title="Professional experience">
          <div className="experience-list">
            {experience.map(company => (
              <article className="company" key={company.company}>
                <div className="company-head">
                  <div className="company-mark" aria-hidden="true">{company.initial}</div>
                  <div><h3>{company.company}</h3><p>{company.location}</p></div>
                </div>
                <div className="timeline">
                  {company.roles.map(role => (
                    <div className="role" key={role.title}>
                      <div className="role-title"><h4>{role.title}</h4>{role.current && <span className="current">Current role</span>}</div>
                      <p className="role-meta">{role.period} <span>·</span> {role.type}</p>
                      <ul className="bullet-list">{role.points.map(point => <li key={point}>{point}</li>)}</ul>
                      <Tags items={role.tags}/>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Technical skills">
          <div className="skills-grid">{skillGroups.map(group => (
            <article className="card skill-card" key={group.title}>
              <div className="card-icon"><Icon name={group.icon} size={23}/></div>
              <h3>{group.title}</h3><Tags items={group.skills}/>
            </article>
          ))}</div>
        </Section>

        <Section id="projects" title="Selected projects">
          <div className="projects-grid">{projects.map(project => (
            <article className="card project-card" key={project.title}>
              <div className="project-top"><div className="card-icon"><Icon name={project.icon} size={25}/></div><span className="project-type">{project.type}</span></div>
              <h3>{project.title}</h3><p className="project-subtitle">{project.subtitle}</p>
              <p className="project-description">{project.description}</p>
              <ul className="bullet-list">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
              <Tags items={project.tags}/>
            </article>
          ))}</div>
          <ExternalLink className="text-link" href={profile.github}>Explore my GitHub profile</ExternalLink>
        </Section>

        <Section id="education" title="Education & certifications">
          <div className="credentials-grid">
            <div className="card credentials">
              <h3>Education</h3>
              {education.map(item => <div className="credential" key={item.degree}><div><h4>{item.degree}</h4><p>{item.school}</p><p>{item.period}</p></div><strong>{item.score}</strong></div>)}
            </div>
            <div className="card credentials">
              <h3>Certifications</h3>
              {certifications.map(([title, issuer]) => <div className="credential certification" key={title}><div className="certificate-icon"><Icon name="award"/></div><div><h4>{title}</h4><p>{issuer}</p></div></div>)}
            </div>
          </div>
          <h3 className="achievement-title">Achievements</h3>
          <div className="achievement-grid">
            <div className="card achievement"><div className="card-icon"><Icon name="award"/></div><div><h4>Academic Excellence Award</h4><p>Department Topper · B.Tech Computer Science & Engineering</p></div></div>
            <div className="card achievement"><div className="card-icon"><Icon name="award"/></div><div><h4>District-level chess winner</h4><p>First prize · Chess competition</p></div></div>
          </div>
        </Section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">Let's build something<br/>meaningful<span>.</span></h2>
            <p>Interested in my experience or have an opportunity for a Java developer? I'd be happy to connect.</p>
            <a className="button primary" href={"mailto:" + profile.email}><Icon name="mail"/>Email me<Icon name="arrow"/></a>
          </div>
          <div className="contact-links">
            <a href={"mailto:" + profile.email}><Icon name="mail"/><span><small>Email</small>{profile.email}</span></a>
            <a href="tel:+916304175312"><Icon name="phone"/><span><small>Phone</small>{profile.phone}</span></a>
            <ExternalLink href={profile.linkedin}><span><small>Professional network</small>LinkedIn</span></ExternalLink>
            <ExternalLink href={profile.github}><span><small>Code & projects</small>GitHub</span></ExternalLink>
          </div>
        </section>
      </main>
      <footer className="footer"><div className="wrap footer-inner"><p>© {new Date().getFullYear()} {profile.name}</p><a href="#hero">Back to top ↑</a></div></footer>
    </div>
  );
};

const styles = `
  .portfolio {
    --bg:#10100f;--surface:#191918;--surface-2:#222220;--text:#f7f6f0;
    --muted:#b9b9ae;--line:#383833;--accent:#f5cf45;--on-accent:#17150b;
    --soft:#28251a;--green:#a9e5b6;--green-bg:#1e3725;
    color:var(--text);background:var(--bg);min-height:100vh;
    font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
    line-height:1.6;font-size:16px;text-align:left;width:100%;max-width:none;
  }
  .portfolio[data-theme="light"] {
    --bg:#f8f7f2;--surface:#fff;--surface-2:#f1f0e9;--text:#20211d;
    --muted:#575a51;--line:#dadcd2;--accent:#825f00;--on-accent:#fff;
    --soft:#f5ecd2;--green:#256138;--green-bg:#e3f3e5;
  }
  html{scroll-behavior:smooth;scroll-padding-top:96px}
  body{margin:0;min-width:0;display:block}#root{max-width:none;margin:0;padding:0;width:100%}
  .portfolio *, .portfolio *::before,.portfolio *::after {box-sizing:border-box}
  .portfolio h1,.portfolio h2,.portfolio h3,.portfolio h4,.portfolio p,.portfolio ul,.portfolio dl,.portfolio dd{margin:0}
  .portfolio a{color:inherit;text-decoration:none}
  .portfolio button{font:inherit;color:inherit;cursor:pointer}
  .portfolio a,.portfolio button{touch-action:manipulation}
  .portfolio :focus-visible{outline:3px solid var(--accent);outline-offset:4px;border-radius:5px}
  .portfolio .wrap{width:min(1120px,calc(100% - 48px));margin-inline:auto}
  .portfolio .skip-link{position:fixed;left:12px;top:8px;z-index:100;background:var(--accent);color:var(--on-accent);padding:10px 16px;transform:translateY(-150%)}
  .portfolio .skip-link:focus{transform:translateY(0)}
  .portfolio .header{position:sticky;top:0;z-index:20;border-bottom:1px solid var(--line);background:var(--bg)}
  .portfolio .nav-wrap{display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:76px}
  .portfolio .brand{font-size:30px;line-height:1;font-weight:850;letter-spacing:-2px}
  .portfolio .brand span,.portfolio .hero h1 span,.portfolio .contact h2 span{color:var(--accent)}
  .portfolio .nav-links{display:flex;align-items:center;gap:25px}
  .portfolio .nav-links a,.portfolio .socials a{font-size:14px;font-weight:600;color:var(--muted);display:inline-flex;align-items:center;min-height:44px;gap:6px}
  .portfolio .nav-links a:hover,.portfolio .socials a:hover,.portfolio .text-link:hover{color:var(--accent)}
  .portfolio .header-actions{display:flex;gap:8px}
  .portfolio .icon-button{display:grid;place-items:center;border:1px solid var(--line);background:var(--surface);width:44px;height:44px;border-radius:12px;padding:0;transition:background 180ms}
  .portfolio .icon-button:hover{background:var(--surface-2)}
  .portfolio .menu-toggle{display:none}
  .portfolio .hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,345px);align-items:center;gap:64px;padding:88px 0 80px;border-bottom:1px solid var(--line)}
  .portfolio .eyebrow{font:600 13px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:2.5px;color:var(--accent);margin-bottom:14px}
  .portfolio .hero h1{font-size:clamp(45px,6.3vw,82px);font-weight:820;line-height:1.02;letter-spacing:-.065em;overflow-wrap:anywhere}
  .portfolio .hero-role{font-size:clamp(18px,2vw,22px);color:var(--text);font-weight:650;margin-top:23px}
  .portfolio .hero-role span{color:var(--accent)}
  .portfolio .hero-description{max-width:650px;color:var(--muted);font-size:17px;margin-top:16px}
  .portfolio .button-row{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
  .portfolio .button{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:48px;border:1px solid var(--line);padding:12px 18px;border-radius:10px;font-size:14px;font-weight:720;transition:background 180ms,transform 180ms;white-space:normal}
  .portfolio .button:active{transform:translateY(1px)}
  .portfolio .button.primary{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}
  .portfolio .button.primary:hover{filter:brightness(.94)}
  .portfolio .button.secondary{background:var(--surface);color:var(--text)}
  .portfolio .button.secondary:hover{background:var(--surface-2)}
  .portfolio .socials{display:flex;gap:22px;flex-wrap:wrap;margin-top:16px}
  .portfolio .profile-card{background:var(--surface);border:1px solid var(--line);border-radius:24px;padding:24px;min-width:0}
  .portfolio .portrait{display:grid;place-items:center;overflow:hidden;aspect-ratio:1.12;border-radius:16px;background:var(--soft);border:1px solid var(--line)}
  .portfolio .portrait img{width:100%;height:100%;object-fit:cover;object-position:center 32%;display:block}
  .portfolio .initials{font-size:clamp(64px,10vw,108px);line-height:1;letter-spacing:-.11em;font-weight:850;color:var(--accent);padding-right:.1em}
  .portfolio .profile-card-info{margin:21px 0}
  .portfolio .profile-card-info h2{font-size:21px;line-height:1.3;letter-spacing:-.5px}
  .portfolio .profile-card-info p{font-size:14px;color:var(--muted);margin-top:5px}
  .portfolio .location{display:flex;align-items:center;gap:6px}
  .portfolio .profile-facts{display:grid;grid-template-columns:1fr 1fr;gap:14px;border-top:1px solid var(--line);padding-top:16px}
  .portfolio .profile-facts div{display:flex;flex-direction:column;min-width:0}
  .portfolio .profile-facts div+div{border-left:1px solid var(--line);padding-left:14px}
  .portfolio .profile-facts strong{color:var(--accent);font-size:29px;line-height:1.1;letter-spacing:-1px}
  .portfolio .profile-facts span{font-size:12px;color:var(--muted);margin-top:5px}
  .portfolio .section{padding:72px 0;border-bottom:1px solid var(--line)}
  .portfolio .section-heading{display:flex;align-items:center;gap:25px;margin-bottom:30px}
  .portfolio .section-heading h2,.portfolio .contact h2{font-size:clamp(30px,4vw,43px);line-height:1.15;letter-spacing:-.045em;font-weight:780}
  .portfolio .section-heading span{height:1px;background:var(--line);flex:1}
  .portfolio .about-grid{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:44px;align-items:start}
  .portfolio .about-copy p{color:var(--muted);margin-bottom:14px;max-width:70ch}
  .portfolio .details{border:1px solid var(--line);border-radius:16px;background:var(--surface);padding:8px 20px}
  .portfolio .details div{display:block;padding:13px 0;border-bottom:1px solid var(--line)}
  .portfolio .details div:last-child{border:0}
  .portfolio .details dt{color:var(--muted);font-size:12px;font-weight:600}
  .portfolio .details dd{font-weight:600;font-size:15px}
  .portfolio .experience-list{display:grid;gap:18px}
  .portfolio .company,.portfolio .card{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:26px;min-width:0}
  .portfolio .company-head{display:flex;gap:16px;align-items:center;margin-bottom:28px}
  .portfolio .company-mark{background:var(--soft);color:var(--accent);font-weight:820;display:grid;place-items:center;flex:0 0 52px;height:52px;border-radius:12px;font-size:17px}
  .portfolio .company-head h3,.portfolio .card h3{font-size:21px;line-height:1.35;letter-spacing:-.4px}
  .portfolio .company-head p,.portfolio .role-meta{font-size:14px;color:var(--muted);margin-top:4px}
  .portfolio .timeline{border-left:1px solid var(--line);margin-left:25px;padding-left:31px}
  .portfolio .role{position:relative;padding:0 0 30px}
  .portfolio .role:last-child{padding-bottom:0}
  .portfolio .role::before{content:"";position:absolute;left:-37px;top:7px;width:10px;height:10px;border-radius:50%;background:var(--accent);outline:4px solid var(--surface)}
  .portfolio .role-title{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
  .portfolio .role h4,.portfolio .credential h4,.portfolio .achievement h4{font-size:17px;line-height:1.4;font-weight:720}
  .portfolio .current{font-size:12px;font-weight:650;color:var(--green);background:var(--green-bg);border-radius:6px;padding:3px 8px}
  .portfolio .bullet-list{color:var(--muted);padding-left:18px;display:grid;gap:7px;margin:16px 0 20px;line-height:1.6}
  .portfolio .bullet-list li::marker{color:var(--accent)}
  .portfolio .tags{display:flex;flex-wrap:wrap;gap:7px;list-style:none;padding:0}
  .portfolio .tags li{border:1px solid var(--line);border-radius:6px;background:var(--surface-2);padding:4px 9px;font-size:12.5px;color:var(--text);line-height:1.45;overflow-wrap:anywhere;max-width:100%}
  .portfolio .skills-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
  .portfolio .skill-card h3{margin:14px 0}
  .portfolio .skill-card,.portfolio .project-card{transition:border-color 180ms}
  .portfolio .skill-card:hover,.portfolio .project-card:hover{border-color:var(--accent)}
  .portfolio .card-icon{display:grid;place-items:center;width:44px;height:44px;background:var(--soft);color:var(--accent);border-radius:10px;flex-shrink:0}
  .portfolio .projects-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
  .portfolio .project-card{display:flex;flex-direction:column}
  .portfolio .project-top{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:22px}
  .portfolio .project-type{color:var(--muted);font-size:12px;font-weight:650}
  .portfolio .project-subtitle{font-size:14px;color:var(--accent);font-weight:600;margin-top:4px}
  .portfolio .project-description{color:var(--muted);margin-top:16px}
  .portfolio .project-card .tags{margin-top:auto}
  .portfolio .text-link{display:inline-flex;align-items:center;gap:7px;color:var(--accent);font-weight:700;margin-top:18px;min-height:44px}
  .portfolio .credentials-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
  .portfolio .credentials>h3{margin-bottom:12px}
  .portfolio .credential{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:18px 0;border-bottom:1px solid var(--line)}
  .portfolio .credential:last-child{border:0;padding-bottom:0}
  .portfolio .credential p,.portfolio .achievement p{font-size:14px;color:var(--muted);margin-top:4px}
  .portfolio .credential>strong{color:var(--accent);font-size:13px;white-space:normal;text-align:right;min-width:70px}
  .portfolio .certification{justify-content:flex-start}
  .portfolio .certificate-icon{color:var(--accent);display:grid;place-items:center;flex:0 0 32px;height:32px;border-radius:7px;background:var(--soft)}
  .portfolio .achievement-title{font-size:21px;margin:30px 0 14px}
  .portfolio .achievement-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
  .portfolio .achievement{display:flex;gap:14px;align-items:center}
  .portfolio .contact{margin:64px 0;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:48px;padding:40px;background:var(--surface);border-radius:22px;border:1px solid var(--line)}
  .portfolio .contact p{color:var(--muted);max-width:52ch;margin:18px 0 24px}
  .portfolio .contact-links{display:grid;gap:9px}
  .portfolio .contact-links a{display:flex;align-items:center;gap:14px;min-width:0;padding:10px 14px;background:var(--surface-2);border:1px solid var(--line);border-radius:10px;font-weight:600;font-size:14px;overflow-wrap:anywhere}
  .portfolio .contact-links a:hover{border-color:var(--accent)}
  .portfolio .contact-links a svg{color:var(--accent);flex-shrink:0}
  .portfolio .contact-links a small{display:block;color:var(--muted);font-size:12px;font-weight:400}
  .portfolio .contact-links a span{min-width:0;flex:1}
  .portfolio .footer{border-top:1px solid var(--line);color:var(--muted);font-size:14px}
  .portfolio .footer-inner{padding:20px 0;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
  .portfolio .footer a{display:inline-flex;align-items:center;min-height:44px;font-weight:600}
  @media(max-width:900px){
    .portfolio .wrap{width:min(100% - 40px,1120px)}
    .portfolio .hero{gap:36px;grid-template-columns:minmax(0,1fr) minmax(0,280px);padding:64px 0}
    .portfolio .nav-links{gap:14px}
    .portfolio .skills-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  }
  @media(max-width:760px){
    .portfolio .nav-wrap{min-height:68px;position:relative}
    .portfolio .nav-links{display:none;position:absolute;top:100%;left:0;right:0;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:12px;flex-direction:column;align-items:stretch;gap:2px;box-shadow:0 12px 32px #0003}
    .portfolio .nav-links.open{display:flex}
    .portfolio .nav-links a{padding:6px 12px}
    .portfolio .menu-toggle{display:grid}
    .portfolio .hero,.portfolio .about-grid,.portfolio .contact{grid-template-columns:minmax(0,1fr)}
    .portfolio .hero{gap:30px;padding:48px 0}
    .portfolio .profile-card{max-width:420px;width:100%}
    .portfolio .section{padding:48px 0}
    .portfolio .about-grid{gap:22px}
    .portfolio .credentials-grid{grid-template-columns:1fr}
    .portfolio .contact{padding:24px;gap:26px;margin:48px 0}
  }
  @media(max-width:540px){
    .portfolio .wrap{width:calc(100% - 32px)}
    .portfolio .skills-grid,.portfolio .projects-grid,.portfolio .achievement-grid{grid-template-columns:minmax(0,1fr)}
    .portfolio .card,.portfolio .company{padding:20px}
    .portfolio .timeline{margin-left:13px;padding-left:20px}
    .portfolio .role::before{left:-26px}
    .portfolio .company-head{gap:12px}
    .portfolio .hero h1{font-size:clamp(36px,11vw,54px)}
    .portfolio .button-row .button{width:100%}
    .portfolio .socials{gap:16px}
    .portfolio .section-heading{gap:12px}
    .portfolio .contact h2{font-size:32px}
  }
  @media(prefers-reduced-motion:reduce){
    html{scroll-behavior:auto}
    .portfolio *, .portfolio *::before,.portfolio *::after{animation:none!important;transition:none!important}
  }
`;

export default App;
