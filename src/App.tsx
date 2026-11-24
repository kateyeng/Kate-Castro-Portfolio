import { FormEvent, useEffect, useState } from "react";

type Project = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  categories: string[];
  description: string;
  problem?: string;
  objectives?: string;
  process?: string;
  toolsDetail?: string;
  screenshots?: string;
  reflection?: string;
  contributions: string[];
  achievement?: string;
  externalUrl?: string;
  repositoryUrl?: string;
  theme: "feature" | "wine" | "paper" | "space" | "future";
  role: string;
  team: string;
  tools: string[];
  outcome: string;
};

const projects: Project[] = [
  {
    id: "salba",
    number: "01",
    title: "SALBA",
    subtitle: "AI-Assisted Emergency Reporting Platform",
    categories: ["Capstone", "Project Management", "UI/UX", "Development"],
    description:
      "An emergency reporting and rescue coordination platform for one-tap, GPS-enabled incident reporting and coordinated response.",
    problem:
      "Emergency reporting in Malaybalay City relies on phone calls, texts, and walk-in reports, with vague locations, limited tracking, and disconnected agency coordination.",
    objectives:
      "Build an integrated AI-assisted platform for reporting, incident classification, agency coordination, and response tracking, then evaluate it through testing and ISO/IEC 25010:2023.",
    process:
      "SALBA used a developmental research design and four Agile sprints over 12 weeks, covering planning, data gathering, design, development, testing, and evaluation with 90 UAT participants.",
    toolsDetail:
      "React Native, React.js, Node.js, Express, Socket.io, MongoDB, Firebase, Python, scikit-learn, XGBoost, Leaflet, OpenStreetMap, OSRM, Figma, Postman, and GitHub.",
    screenshots:
      "Chapter 4 figures can show citizen tracking, responder and admin maps, one-tap reporting, and AI triage. Personal names and contact details should be removed.",
    reflection:
      "This project strengthened my understanding of designing emergency tools for people under stress, maintaining human verification for AI-assisted decisions, and considering privacy throughout development.",
    role: "Project Lead",
    team: "Multidisciplinary capstone team",
    tools: ["Figma", "React", "Agile", "QA"],
    outcome: "All 8 modules completed. UAT showed Very High Approval overall (4.77); ISO/IEC 25010 characteristics scored 4.55–4.75.",
    contributions: [
      "Project leadership",
      "Agile coordination",
      "Requirements organization",
      "Task tracking",
      "UI/UX wireframing",
      "QA and feature testing",
      "Development team coordination",
    ],
    theme: "feature",
  },
  {
    id: "valor",
    number: "02",
    title: "VALOR",
    subtitle: "Smart Governance Platform",
    categories: ["Hackathon", "Innovation", "UI/UX", "Pitching"],
    achievement: "Champion — InnoVa Hackathon 2026",
    description:
      "A smart governance concept that centralizes incident reports and uses AI, geospatial clustering, and heatmaps to support LGU response.",
    problem:
      "Citizens report incidents through fragmented channels, while manual sorting and duplicate reports can cause data silos, lost reports, and delayed LGU responses.",
    objectives:
      "Centralize incident reporting, classify and route submissions to the right department, and help LGUs prioritize verified incidents with better accountability.",
    process:
      "Citizens submit evidence and location data, then AI-assisted photo analysis suggests incident details and a department. Duplicate detection and geospatial clustering organize reports for verification and action.",
    toolsDetail:
      "Figma and presentation tools were used for the hackathon concept. AI photo analysis, duplicate detection, geospatial clustering, and heatmaps are verified solution concepts.",
    screenshots:
      "No original application screenshots were supplied. The project video and presentation visuals are available, but presentation slides should not be presented as live-product captures.",
    reflection:
      "As a Team INNOTION member, I learned how to communicate a complex smart-governance concept clearly, support collaborative design decisions, and present technology around real community needs.",
    role: "Team Member",
    team: "Team INNOTION",
    tools: ["Figma", "Presentation", "UI/UX"],
    outcome: "Champion — InnoVa Hackathon 2026. The presentation claims digital tracking for 216k+ residents across 31 barangays; validate these as claims before publication.",
    contributions: [
      "Concept evaluation",
      "Design direction",
      "UI/UX",
      "Pitch development",
      "Presentation",
      "Team collaboration",
    ],
    theme: "wine",
  },
  {
    id: "vamary",
    number: "03",
    title: "VA.MARY",
    subtitle: "Website Redesign",
    categories: ["Freelance", "Web Design", "UI/UX"],
    description: "A website redesign based on the client's branding guidelines and requirements.",
    role: "Freelance Web Designer",
    team: "Client collaboration",
    tools: ["Figma", "Responsive design"],
    outcome: "Placeholder — add the verified project outcome.",
    contributions: [
      "Client communication",
      "Figma UI/UX design",
      "Responsive layout planning",
      "Design refinement",
    ],
    theme: "paper",
  },
  {
    id: "nasabukid",
    number: "04",
    title: "NASABUKID",
    subtitle: "NASA Space Apps Challenge 2026",
    categories: ["Hackathon", "NASA Space Apps", "Team Project"],
    achievement: "Top 5 — Valencia City, Bukidnon",
    description:
      "An agricultural decision-support prototype that helps Bukidnon farmers plan crops and recovery using NASA data and local field information.",
    problem:
      "Farmers face climate shifts, drought, extreme weather, soil degradation, and limited access to practical field-level guidance. Existing weather tools may not turn climate, soil, and crop information into localized farming plans.",
    objectives:
      "Help farmers identify planting periods, maintenance needs, suitable crop rotations, and recovery actions through an accessible, location-based decision-support tool.",
    process:
      "Our team mapped the challenge and target users, then built a field-outlining interface and a rule-based planning engine using NASA weather and imagery alongside soil, elevation, and crop information.",
    toolsDetail:
      "TypeScript, React, Vite, Tailwind CSS, Leaflet, OpenStreetMap, NASA POWER and GIBS data, SoilGrids, Open-Meteo, FAO crop guidance, and Google Gemini.",
    role: "Designer / Guide",
    team: "NASABUKID team",
    tools: ["Figma", "React", "TypeScript", "Presentation"],
    outcome: "Top 5 — Valencia City, Bukidnon. The prototype provides crop planning and recovery guidance, but agronomy claims and recommendations require further field validation.",
    contributions: [
      "Team participation",
      "Collaborative problem-solving",
      "UI/UX design",
      "Project guidance",
      "Hackathon presentation",
    ],
    externalUrl: "https://nasabukid-4367.vercel.app/",
    repositoryUrl: "https://github.com/kaya0s/NASABUKID",
    theme: "space",
  },
];

const experiences = [
  {
    date: "2025—PRESENT",
    role: "Project Lead",
    name: "SALBA",
    org: "BukSU Capstone",
    copy: "Coordinates a multidisciplinary team through planning, UI/UX, QA, and feature evaluation.",
    projectId: "salba",
  },
  {
    date: "2026",
    role: "Team Member",
    name: "VALOR / TEAM INNOTION",
    org: "InnoVa Hackathon · Champion",
    copy: "Shaped the platform concept, interface, and pitch.",
    projectId: "valor",
  },
  {
    date: "2026",
    role: "Designer / Guide for lower years",
    name: "NASABUKID",
    org: "NASA Space Apps · Valencia City, Bukidnon · Top 5",
    copy: "Built and presented a team solution that placed Top 5.",
    projectId: "nasabukid",
  },
  {
    date: "2023—PRESENT",
    role: "Project Coordinator",
    name: "ACADEMIC IT PROJECTS",
    org: "Bukidnon State University",
    copy: "Coordinates planning, design reviews, testing, and bug tracking.",
  },
  {
    date: "FREELANCE",
    role: "Web Designer",
    name: "VA.MARY REDESIGN",
    org: "Client Project",
    copy: "Turned client requirements into responsive Figma interface concepts.",
    projectId: "vamary",
  },
  {
    date: "2025",
    role: "CRM Data Assistant",
    name: "GHL APPRENTICESHIP",
    org: "Remote",
    copy: "Cleaned CRM records and maintained accurate pipeline information.",
  },
  {
    date: "2025—2026",
    role: "Admin / Operations Officer",
    name: "PROJECT MICHELANGELO",
    org: "BukSU",
    copy: "Supported scheduling, task distribution, and administrative tracking.",
  },
];

const skillGroups = [
  {
    number: "A",
    title: "Project management & coordination",
    skills: [
      "Agile / Scrum Coordination",
      "Requirements Scoping",
      "Task Management",
      "Sprint Planning",
      "Stakeholder Communication",
      "Project Documentation",
    ],
  },
  {
    number: "B",
    title: "UI/UX & design",
    skills: [
      "Figma",
      "Figma Make",
      "Google Stitch",
      "Wireframing",
      "Prototyping",
      "User Journey Mapping",
      "Responsive Design",
      "Canva",
    ],
  },
  {
    number: "C",
    title: "Quality assurance & data",
    skills: ["QA Testing", "Bug Tracking", "CRM Data Management", "Excel", "Google Sheets"],
  },
  {
    number: "D",
    title: "Development & technical",
    skills: [
      "GitHub",
      "Visual Studio Code",
      "GoHighLevel",
      "Basic Web Development",
      "Basic IT Architecture",
      "Networking",
    ],
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  );
}

function Placeholder({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <div
      className={`placeholder ${dark ? "placeholder-dark" : ""}`}
      role="img"
      aria-label={`${label} placeholder`}
    >
      <span className="crop crop-tl" />
      <span className="crop crop-br" />
      <div className="placeholder-mark">KC</div>
      <p>{label}</p>
      <small>Replace with Kate’s original asset</small>
    </div>
  );
}

function SectionHeading({
  title,
  accent,
}: {
  title: string;
  accent?: string;
}) {
  return (
    <header className="section-heading reveal">
      <h2>
        {title} {accent && <em>{accent}</em>}
      </h2>
    </header>
  );
}

function Nav({
  open,
  setOpen,
  activeSection,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  activeSection: string;
}) {
  const links = ["Home", "About", "Experience", "Projects", "Contact"];
  return (
    <header className="nav-wrap">
      <a className="monogram" href="#home" aria-label="Kate Castro, home">
        K8<span>.</span>
      </a>
      <nav className={`nav-links ${open ? "is-open" : ""}`} aria-label="Main navigation">
        <div className="mobile-nav-top">
          <span>INDEX / 2026</span>
          <button onClick={() => setOpen(false)} aria-label="Close menu">
            CLOSE
          </button>
        </div>
        {links.map((link, i) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className={activeSection === link.toLowerCase() ? "active" : undefined}
            aria-current={activeSection === link.toLowerCase() ? "true" : undefined}
            onClick={() => setOpen(false)}
          >
            <span>0{i + 1}</span>
            {link}
          </a>
        ))}
        <a
          className="resume-link"
          href="/kate-castro-resume.pdf"
          download
          onClick={() => setOpen(false)}
        >
          Résumé <ArrowIcon />
        </a>
        <p className="mobile-nav-note">
          The creative side
          <br />
          of technology.
        </p>
      </nav>
      <button
        className="menu-button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
      >
        <span />
        <span />
      </button>
    </header>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.id === "salba") {
    return (
      <div className="salba-visual">
        <div className="browser-mock">
          <div className="browser-bar">
            <i />
            <i />
            <i />
            <span>salba / interface preview</span>
          </div>
          <img
            className="project-image"
            src="/assets/projects/salba/dashboard.png"
            alt="SALBA dashboard interface"
          />
        </div>
        <div className="phone-mock">
          <img
            src="/assets/projects/salba/mobile.jpeg"
            alt="SALBA mobile interface"
          />
        </div>
        <span className="tape tape-one" />
      </div>
    );
  }
  if (project.id === "valor") {
    return (
      <div className="valor-visual">
        <div className="map-grid">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="valor-ui">
          <video
            src="/assets/projects/valor/valor.mp4"
            controls
            muted
            preload="metadata"
            aria-label="VALOR project video"
          />
        </div>
        <div className="award-stamp">
          CHAMPION
          <br />
          <span>INNOVA ’26</span>
        </div>
      </div>
    );
  }
  if (project.id === "vamary") {
    return (
      <div className="before-after">
        <div>
          <span>LIGHT MODE</span>
          <img
            className="vamary-image"
            src="/assets/projects/vamary/vamary-lightmode.jpeg"
            alt="VA.MARY redesign in light mode"
          />
        </div>
        <div>
          <span>DARK MODE</span>
          <img
            className="vamary-image"
            src="/assets/projects/vamary/vamary-darkmode.jpeg"
            alt="VA.MARY redesign in dark mode"
          />
        </div>
      </div>
    );
  }
  if (project.id === "nasabukid") {
    return (
      <div className="space-visual">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="space-stars" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <video
          className="space-video"
          src="/assets/projects/nasabukid/NASABukid VideoRecord.mp4"
          poster="/assets/projects/nasabukid/NASA-bukid.png"
          controls
          muted
          preload="metadata"
          aria-label="NASABUKID project video"
        />
        <div className="top-five-stamp">
          TOP
          <br />
          <b>5</b>
        </div>
        <span className="space-caption">TEAM PROJECT / REPOSITORY AVAILABLE</span>
      </div>
    );
  }
  return (
    <div className="film-placeholder" aria-label="Future projects placeholder">
      {[1, 2, 3].map((item) => (
        <div key={item}>
          <span>0{item}</span>
          <b>{item === 2 ? "YOUR NEXT PROJECT" : "IN DEVELOPMENT"}</b>
        </div>
      ))}
    </div>
  );
}

function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handler);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.classList.remove("modal-open");
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-title"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <article className="case-study">
        <button className="modal-close" onClick={onClose}>
          CLOSE <span>×</span>
        </button>
        <header>
          <span className="case-number">CASE FILE {project.number}</span>
          <h2 id="case-title">{project.title}</h2>
          <p>{project.subtitle}</p>
          <div className="tag-row">
            {project.categories.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          {project.externalUrl && (
            <a
              className="case-external-link"
              href={project.externalUrl}
              target="_blank"
              rel="noreferrer"
            >
              View NASA BUKID <ArrowIcon />
            </a>
          )}
          {project.repositoryUrl && (
            <a
              className="case-external-link"
              href={project.repositoryUrl}
              target="_blank"
              rel="noreferrer"
            >
              View GitHub Repository <ArrowIcon />
            </a>
          )}
        </header>
        <ProjectVisual project={project} />
        <div className="case-grid">
          <section>
            <h3>Project overview</h3>
            <p>{project.description}</p>
          </section>
          <section>
            <h3>Problem</h3>
            <p>{project.problem || "Project problem statement — add verified details here."}</p>
          </section>
          <section>
            <h3>Objectives</h3>
            <p>{project.objectives || "Project objectives — add verified details here."}</p>
          </section>
          <section>
            <h3>My role</h3>
            <p>{project.contributions.join(" · ")}</p>
          </section>
          <section>
            <h3>Process</h3>
            <p>{project.process || "Research, planning, design, and development process — add project documentation here."}</p>
          </section>
          <section>
            <h3>Contributions</h3>
            <ul>
              {project.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h3>Tools & technologies</h3>
            <p>{project.toolsDetail || "Add only the tools and technologies verified for this project."}</p>
          </section>
          <section>
            <h3>Outcome</h3>
            <p>{project.achievement || "Add a verified project outcome when available."}</p>
          </section>
        </div>
      </article>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [certificate, setCertificate] = useState<string | null>(null);
  const [formState, setFormState] = useState<"idle" | "loading" | "ready">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const certificateImages: Record<string, string> = {
    "Entrepreneurship and Project Management":
      "/assets/certificates/Wadwhani-cert.png",
    "CCNA Routing and Switching":
      "/assets/certificates/CCNA-cert.png",
    "Introduction to AI Literacy and Responsible Use":
      "/assets/certificates/IntroToAI-cert.png",
    "NASA Space Apps Challenge":
      "/assets/certificates/NASA-cert.jpeg",
  };

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) => entry.isIntersecting && entry.target.classList.add("is-visible"),
        ),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }),
      { rootMargin: "-35% 0px -55%", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nextErrors: Record<string, string> = {};
    if (!String(data.get("name") || "").trim()) nextErrors.name = "Please enter your name.";
    const email = String(data.get("email") || "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Please enter a valid email.";
    if (String(data.get("message") || "").trim().length < 10)
      nextErrors.message = "Please share at least 10 characters.";
    setErrors(nextErrors);
    if (!Object.keys(nextErrors).length) {
      setFormState("loading");
      window.setTimeout(() => setFormState("ready"), 450);
    }
  };

  const certificates = [
    [
      "Entrepreneurship and Project Management",
      "Wadhwani Foundation / Ignite Philippines",
      "42 Hours · December 2025",
    ],
    ["CCNA Routing and Switching", "Cisco Networking Academy", "January 2026"],
    [
      "Introduction to AI Literacy and Responsible Use",
      "Mapua University / ACHIEVE (CHED)",
      "September 2026",
    ],
    [
      "NASA Space Apps Challenge",
      "NASA International Space Apps Challenge",
      "Top 5 · Valencia City, Bukidnon · 2026",
    ],
  ];

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Nav open={menuOpen} setOpen={setMenuOpen} activeSection={activeSection} />
      <main id="main-content">
        <section className="hero" id="home">
          <div className="hero-left">
            <div className="hero-title">
              <p className="hand-note">Hello, I’m</p>
              <h1>
                KATE
                <span>CASTRO</span>
              </h1>
            </div>
            <div className="hero-statement">
              <p>
                I’m interested in the intersection of <strong>technology, design, and people.</strong>{" "}
                I enjoy turning ideas into organized, meaningful digital experiences.
              </p>
              <div className="hero-actions">
                <a className="button button-red" href="#projects">
                  Explore my work <ArrowIcon />
                </a>
                <a className="text-link" href="/kate-castro-resume.pdf" download>
                  Download résumé <span>↗</span>
                </a>
              </div>
            </div>
          </div>
          <div className="hero-collage">
            <div className="portrait-frame">
              <img
                className="hero-portrait"
                src="/assets/profile/kate-castro-campus.jpg"
                alt="Kate Alysabelle S. Castro"
              />
            </div>
            <span className="portrait-outline" />
            <div className="interest-label label-one">UI / UX</div>
            <div className="interest-label label-two">PROJECTS</div>
            <div className="interest-label label-three">QUALITY</div>
          </div>
          <div className="hero-social">
            <a href="https://github.com/kateyeng" target="_blank" rel="noreferrer">
              GITHUB ↗
            </a>
            <a
              href="https://linkedin.com/in/kate-castro-2955a4416"
              target="_blank"
              rel="noreferrer"
            >
              LINKEDIN ↗
            </a>
          </div>
          <div className="hero-manifesto">
            <span>TECHNOLOGY</span>
            <em>meets</em>
            <span>CREATIVITY.</span>
          </div>
        </section>

        <section className="about section" id="about">
          <SectionHeading
            title="PEOPLE, PROJECTS,"
            accent="PURPOSE."
          />
          <div className="about-grid">
            <div className="about-photo reveal">
              <div className="photo-paper">
                <img
                  src="/assets/profile/people-purpose-projects.jpg"
                  alt="Kate Alysabelle S. Castro"
                />
              </div>
              <div className="photo-caption">
                <p className="hand-note">learning as I go →</p>
              </div>
              <span className="paperclip" />
            </div>
            <div className="about-copy reveal">
              <p className="lead">
                I’m Kate Alysabelle S. Castro, a Bachelor of Science in Information Technology
                student at Bukidnon State University.
              </p>
              <div className="copy-columns">
                <p>
                  I coordinate projects and turn requirements into clear, usable digital experiences.
                </p>
                <p>
                  My work connects project planning, UI/UX design, quality assurance, and web development.
                </p>
              </div>
              <div className="quick-facts">
                <span>
                  <b>BASED IN</b>Malaybalay City, Bukidnon, PH
                </span>
                <span>
                  <b>STUDYING</b>BS Information Technology
                </span>
                <span>
                  <b>GRADUATING</b>June 2027
                </span>
              </div>
            </div>
          </div>
          <div className="what-i-do">
            {[
              [
                "COORDINATE",
                "Plan scope, tasks, and deadlines with clear ownership.",
              ],
              [
                "DESIGN",
                "Create wireframes and interfaces grounded in user needs.",
              ],
              [
                "BUILD & TEST",
                "Test functionality, track issues, and improve reliability.",
              ],
            ].map((item, i) => (
              <article className={`service-card reveal service-${i + 1}`} key={item[0]}>
                <h3>{item[0]}</h3>
                <p>{item[1]}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section" id="experience">
          <div className="experience-title reveal">
            <div>
              <h2>
                SELECTED
                <br />
                <em>EXPERIENCE.</em>
              </h2>
            </div>
          </div>
          <div className="timeline">
            {experiences.map((item) => (
              <article className="experience-row reveal" key={item.name}>
                <div className="experience-date">{item.date}</div>
                <div className="experience-main">
                  <span>{item.role}</span>
                  {item.projectId ? (
                    <h3>
                      <a
                        className="experience-project-link"
                        href={`#project-${item.projectId}`}
                        aria-label={`View ${item.name} project`}
                      >
                        {item.name}
                      </a>
                    </h3>
                  ) : (
                    <h3>{item.name}</h3>
                  )}
                  <p className="org">{item.org}</p>
                </div>
                <p className="experience-copy">{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <SectionHeading
            title="PROJECTS WITH"
            accent="PURPOSE."
          />
          <p className="projects-intro">
            Selected projects planned, designed, tested, and brought to life.
          </p>
          <div className="project-list">
            {projects.map((project) => (
              <article
                className={`project-card project-${project.theme} reveal`}
                id={`project-${project.id}`}
                key={project.id}
              >
                <div className="project-top">
                  <span>CASE FILE {project.number}</span>
                  <span>{project.categories.join(" · ")}</span>
                </div>
                <ProjectVisual project={project} />
                <div className="project-info">
                  <div>
                    <h3>{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                    {project.achievement && <p className="achievement">{project.achievement}</p>}
                  </div>
                  <div>
                    <p>{project.description}</p>
                    <dl className="project-facts">
                      <div><dt>Role</dt><dd>{project.role}</dd></div>
                      <div><dt>Team</dt><dd>{project.team}</dd></div>
                      <div><dt>Tools</dt><dd>{project.tools.join(" / ")}</dd></div>
                      <div><dt>Outcome</dt><dd>{project.outcome}</dd></div>
                    </dl>
                    <div className="project-actions">
                      <button className="case-button" onClick={() => setActiveProject(project)}>
                        View project <ArrowIcon />
                      </button>
                      {project.externalUrl && (
                        <a
                          className="project-external-link"
                          href={project.externalUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View NASA BUKID ↗
                        </a>
                      )}
                      {project.repositoryUrl && (
                        <a
                          className="project-external-link"
                          href={project.repositoryUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View GitHub Repository ↗
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="skills-head reveal">
            <h2>
              MY <em>TOOLKIT</em>
            </h2>
            <p>
              Practical tools for coordination, interface design, testing, and web work.
            </p>
          </div>
          <div className="tool-photo reveal">
            <img
              src="https://images.unsplash.com/photo-1706735733956-deebaf5d001c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=900"
              alt="Laptop on a creative workspace, photographed by Sheraz Abdul Ghafoor"
            />
          </div>
          <div className="skill-grid">
            {skillGroups.map((group) => (
              <article className="skill-group reveal" key={group.number}>
                <div className="skill-title">
                  <h3>{group.title}</h3>
                </div>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="education section" id="education">
          <SectionHeading
            title="EDUCATION"
            accent="& CREDENTIALS."
          />
          <div className="education-grid">
            <div className="edu-column reveal">
              <p className="column-label">FORMAL EDUCATION</p>
              <article>
                <span>2023—2027</span>
                <h3>Bachelor of Science in Information Technology</h3>
                <p>Bukidnon State University</p>
                <i>Expected graduation: June 2027</i>
              </article>
              <article>
                <span>2021—2023</span>
                <h3>Senior High School — STEM</h3>
                <p>Bukidnon National High School</p>
                <i>High Honors</i>
              </article>
            </div>
            <div className="certificate-stack reveal">
              {certificates.map((cert, i) => (
                <button
                  key={cert[0]}
                  style={{ "--i": i } as React.CSSProperties}
                  onClick={() => setCertificate(cert[0])}
                >
                  <b>{cert[0]}</b>
                  <em>{cert[1]}</em>
                  <i>{cert[2]}</i>
                  <u>VIEW DOCUMENT ↗</u>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-heading reveal">
            <h2>
              LET’S
              <br />
              MAKE
              <br />
              SOMETHING
              <br />
              <em>MEANINGFUL.</em>
            </h2>
            <p>
              I’m always open to learning opportunities, collaborations, freelance projects, and
              conversations with people building interesting things.
            </p>
          </div>
          <div className="contact-grid">
            <div className="contact-info reveal">
              <a href="mailto:katecastro12.kc@gmail.com">
                <small>EMAIL</small>katecastro12.kc@gmail.com <span>↗</span>
              </a>
              <a href="tel:+639171890101">
                <small>PHONE</small>0917-189-0101 <span>↗</span>
              </a>
              <a
                href="https://linkedin.com/in/kate-castro-2955a4416"
                target="_blank"
                rel="noreferrer"
              >
                <small>LINKEDIN</small>linkedin.com/in/kate-castro-2955a4416 <span>↗</span>
              </a>
              <a href="https://github.com/kateyeng" target="_blank" rel="noreferrer">
                <small>GITHUB</small>github.com/kateyeng <span>↗</span>
              </a>
            </div>
            <form className="contact-form reveal" onSubmit={submitForm} noValidate>
              {formState === "loading" ? (
                <div className="form-success form-loading" role="status" aria-live="polite">
                  <span>CHECKING MESSAGE</span>
                  <h3>One moment…</h3>
                  <p>Validating your details before preparing the email handoff.</p>
                </div>
              ) : formState === "ready" ? (
                <div className="form-success">
                  <span>MESSAGE READY</span>
                  <h3>Thanks for reaching out.</h3>
                  <p>
                    This portfolio doesn’t have an email service connected yet, so nothing was sent.
                    Please email Kate directly to deliver your message.
                  </p>
                  <a className="button button-cream" href="mailto:katecastro12.kc@gmail.com">
                    Open email app <ArrowIcon />
                  </a>
                  <button type="button" onClick={() => setFormState("idle")}>
                    Write another message
                  </button>
                </div>
              ) : (
                <>
                  <p className="form-label">
                    Have an idea or opportunity in mind? I’d love to hear from you.
                  </p>
                  <label>
                    <span>NAME</span>
                    <input
                      name="name"
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                    {errors.name && <small id="name-error" role="alert">{errors.name}</small>}
                  </label>
                  <label>
                    <span>EMAIL</span>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    {errors.email && <small id="email-error" role="alert">{errors.email}</small>}
                  </label>
                  <label>
                    <span>SUBJECT <em>(OPTIONAL)</em></span>
                    <input name="subject" autoComplete="off" />
                  </label>
                  <label>
                    <span>MESSAGE</span>
                    <textarea
                      name="message"
                      rows={4}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                    {errors.message && <small id="message-error" role="alert">{errors.message}</small>}
                  </label>
                  <button className="button button-cream" type="submit">
                    Send message <ArrowIcon />
                  </button>
                  <p className="form-disclaimer">
                    No email service is connected. After validation, you’ll be directed to email
                    Kate.
                  </p>
                </>
              )}
            </form>
          </div>
          <footer>
            <div className="footer-brand">
              <a className="monogram footer-mark" href="#home" aria-label="Kate Castro, home">
                K8<span>.</span>
              </a>
              <small className="footer-pronunciation">K8, pronounced Kate.</small>
            </div>
            <p className="hand-note">designed and built with intention</p>
            <div className="footer-right">
              <p>© 2026 KATE ALYSABELLE S. CASTRO</p>
              <a href="#home">BACK TO TOP ↑</a>
            </div>
          </footer>
        </section>
      </main>

      {activeProject && (
        <CaseStudy project={activeProject} onClose={() => setActiveProject(null)} />
      )}
      {certificate && (
        <div
          className="modal-backdrop cert-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${certificate} certificate`}
          onMouseDown={(e) => e.target === e.currentTarget && setCertificate(null)}
        >
          <div className="certificate-view">
            <button className="modal-close" onClick={() => setCertificate(null)}>
              CLOSE <span>×</span>
            </button>
            {certificateImages[certificate] ? (
              <img
                className="certificate-image"
                src={certificateImages[certificate]}
                alt={`${certificate} certificate`}
              />
            ) : (
              <Placeholder label={`${certificate} certificate image`} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
