import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// import "./index.css";

gsap.registerPlugin(ScrollTrigger);

/* ─── DATA ─── */
const SKILLS = [
  { name: "React", cat: "Frontend", cls: "half accent-block" },
  { name: "JavaScript", cat: "Language", cls: "half" },
  { name: "Python", cat: "Language · Flask", cls: "third" },
  { name: "Google Gemini", cat: "GenAI / LLM", cls: "third" },
  { name: "HTML / CSS", cat: "Frontend", cls: "third" },
  { name: "ASP.NET / C#", cat: "Backend", cls: "third" },
  { name: "Node.js", cat: "Backend", cls: "third" },
  { name: "REST APIs", cat: "Integration", cls: "third" },
  { name: "SQL Server", cat: "Database", cls: "half" },
  { name: "Power BI", cat: "Dashboards", cls: "half" },
];

const EXPERIENCES = [
  {
    period: "2024 — Now",
    role: "Data Analyst",
    company: "Executive Ship Management (Maritime Company)",
    desc: "Built 3 GenAI document tools with Google Gemini (invoice extraction, ticket extraction and document Q&A) used by 50+ staff, cutting invoice entry from 5–7 minutes to under 30 seconds. Also built live KPI dashboards, Python data pipelines and a year-end forecasting module.",
    chips: ["React", ".NET", "Python", "SQL Server", "Google Gemini", "Power BI"],
  },
  {
    period: "2021 — 2023",
    role: "Associate Analyst — Frontend Developer",
    company: "Merkle (dentsu group)",
    desc: "Built Python automation that scraped website traffic data for 3 regions straight into one reporting table, replacing the campaign team's manual copy-paste. Designed and built web pages for 4+ departments and automated product-page document classification, saving 10+ hours a week.",
    chips: ["JavaScript", "Python", "SQL"],
  },
  {
    period: "2019 — 2020",
    role: "Graduate Trainee Engineer",
    company: "Carnival Cinemas",
    desc: "Managed and optimized SQL databases, designed internal data systems and generated sales and customer analytics reports to support daily operations and business decision-making.",
    chips: ["SQL"],
  },
];

// Work projects are internal tools: no public link and no company data shown.
const PROJECTS = [
  {
    num: "01",
    name: "GenAI Invoice Extraction",
    desc: "LLM-powered tool that reads scanned invoices and fills in the fields automatically, cutting data entry from 5–7 minutes to under 30 seconds per invoice. Resumes on its own after API rate limits, so large batches run unattended. Used by 50+ staff.",
    tags: ["React", ".NET", "Python", "Google Gemini", "SQL Server"],
    work: true,
  },
  {
    num: "02",
    name: "Document Q&A Assistant",
    desc: "Ask questions in plain English across company documents and get answers from an LLM, instead of searching files by hand. One of three GenAI tools I built and run in production.",
    tags: ["React", "Python", "Flask", "Google Gemini"],
    work: true,
  },
  {
    num: "03",
    name: "PSC Inspection Dashboard",
    desc: "Python pipelines that collect port state control inspection records from 3 maritime regulator databases into an interactive Power BI dashboard, covering 15,000+ records. Replaced over a week of manual, error-prone data gathering with 3 clicks.",
    tags: ["Python", "pandas", "Power BI"],
    work: true,
  },
  {
    num: "04",
    name: "SM Agro Inspection App",
    desc: "Multi-step inspection form that collects 100+ images including live photos, compiles them into a final report and exports as PDF or Excel. Delivered as a pro bono project for a client.",
    tags: ["React", "Node.js", "SQL"],
    year: "2025",
    link: "https://fresh-inspect.vercel.app/",
  },
  {
    num: "05",
    name: "Luxury Realty Website",
    desc: "Real estate website with property listings, trending blogs and an EMI calculator, built with reusable React components.",
    tags: ["React", "JavaScript", "CSS"],
    year: "2025",
    link: "https://kirloskar-real-estate.vercel.app/",
  },
  {
    num: "06",
    name: "Apple Pro Website",
    desc: "Interactive product showcase with smooth GSAP scroll animations, dynamic React components and engaging visual transitions.",
    tags: ["GSAP", "React"],
    year: "2025",
    link: "https://macbook-prom4.vercel.app/",
  },
  {
    num: "07",
    name: "Mood Melody",
    desc: "Hackathon project: a GenAI music generator that produces personalised song outputs based on the user's mood and preferences.",
    tags: ["React", "Python", "GenAI"],
    year: "2024",
    link: "https://devpost.com/software/mood-melody-mgl7a0?ref_content=my-projects-tab&ref_feature=my_projects",
  },
];

const MARQUEE_ITEMS = [
  "React", "JavaScript", "GenAI", "Python", "SQL",
  "ASP.NET", "Power BI", "REST APIs", "CSS", "Git",
];

/* ─── PRELOADER ─── */
function Preloader({ done }) {
  const ref = useRef();
  const numRef = useRef();

  useEffect(() => {
    let val = 0;
    const interval = setInterval(() => {
      val += Math.floor(Math.random() * 12) + 4;
      if (val >= 100) { val = 100; clearInterval(interval); }
      if (numRef.current) numRef.current.textContent = String(val).padStart(3, "0");
    }, 60);

    const timeout = setTimeout(() => {
      gsap.to(ref.current, {
        y: "-100%",
        duration: 0.9,
        ease: "power4.inOut",
        onComplete: done,
      });
    }, 1800);

    return () => { clearInterval(interval); clearTimeout(timeout); };
  }, []);

  return (
    <div id="preloader" ref={ref}>
      <div className="pre-count">
        <span ref={numRef}>000</span>
        <span style={{ color: "var(--accent)" }}>%</span>
      </div>
      <div className="pre-tagline">
        <span>You Design</span>
        <span style={{ color: "var(--accent)" }}>I Develop</span>
      </div>
    </div>
  );
}

/* ─── CURSOR ─── */
function Cursor() {
  useEffect(() => {
    const dot = document.getElementById("cursor");
    const ring = document.getElementById("cursor-ring");
    if (!dot || !ring) return;
    const onMove = (e) => {
      gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.08 });
      gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.25 });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return (
    <>
      <div id="cursor" />
      <div id="cursor-ring" />
    </>
  );
}

/* ─── NAV ─── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };
  return (
    <nav className={`main-nav ${scrolled ? "scrolled" : ""} ${open ? "menu-open" : ""}`}>
      <div className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        sonali
      </div>

      <button
        className="nav-toggle"
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(prev => !prev)}
      >
        <span />
        <span />
        <span />
      </button>

      <div className="nav-right">
        {["about", "skills", "experience", "projects", "contact"].map(s => (
          <span key={s} className="nav-link" onClick={() => go(s)}>{s}</span>
        ))}
        <button className="nav-cta" onClick={() => go("contact")}>Hire Me</button>
      </div>
    </nav>
  );
}

/* ─── HERO ─── */
function Hero() {
  const nameRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline({ delay: 2.0 });

    // Char split for the big name
    const lines = nameRef.current.querySelectorAll(".word");
    tl.fromTo(lines,
      { y: "110%", skewY: 6 },
      { y: "0%", skewY: 0, duration: 1, stagger: 0.08, ease: "power4.out" }
    )
    .fromTo(".hero-inline-tags .hero-tag",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: "power3.out" }, "-=0.5"
    )
    .fromTo(".hero-descriptor",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.4"
    )
    .fromTo(".hero-scroll-hint",
      { opacity: 0 },
      { opacity: 1, duration: 0.5 }, "-=0.2"
    );
  }, []);

  const allItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section id="hero">
      <div className="hero-main">
        <div className="hero-left">
          <div className="hero-name" ref={nameRef}>
            <span className="line"><span className="word">Sonali</span></span>
            <span className="line">
              <span className="word accent-word">Karangutkar</span>
            </span>
            {/* <span className="line"><span className="word">gutkar</span></span> */}
          </div>
          <div className="hero-inline-tags">
            {["Frontend Developer", "React · JS", "GenAI · Python · SQL"].map(t => (
              <span key={t} className="hero-tag">{t}</span>
            ))}
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-descriptor">
            <p>Based in <strong>India</strong></p>
            <p>Shipping <strong>GenAI tools</strong> in production</p>
            <p>React &amp; <strong>modern stack</strong></p>
            <p>Data &amp; <strong>dashboards</strong></p>
          </div>
          <div className="hero-scroll-hint">
            <div className="scroll-line-h" />
            <span>scroll to explore</span>
          </div>
        </div>
      </div>

      <div className="hero-marquee-row">
        <div className="marquee-track fwd">
          {allItems.map((item, i) => (
            <span key={i} className={`marquee-item ${i % 5 === 0 ? "hi" : ""}`}>
              {item} <span style={{ color: "var(--accent)", marginLeft: 4 }}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── ABOUT ─── */
function About() {
  const ref = useRef();
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".about-headline, .about-body, .stat-box",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 80%" }
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref}>
      <div className="container">
        <div className="about-eyebrow">01 — Simply About</div>
        <div className="about-grid">
          <div>
            <h2 className="about-headline">
              Clean UI.<br />
              <em>Smart Tools.</em><br />
              Real Impact.
            </h2>
            <div className="about-stats">
              {[
                { num: "6+", lbl: "Years in Software" },
                { num: "3", lbl: "GenAI Tools in Production" },
                { num: "50+", lbl: "Staff Using My Tools" },
                { num: "15K+", lbl: "Records Automated" },
              ].map(s => (
                <div key={s.lbl} className="stat-box">
                  <div className="num">{s.num}</div>
                  <div className="lbl">{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="about-body">
            <p>
              I'm <strong>Sonali Karangutkar</strong>, a Frontend Developer who builds <strong>production GenAI and data tools</strong>.
            </p>
            <br />
            <p>
              I specialize in <strong>React</strong>, building interfaces that are fast, accessible and easy to use. At work I've shipped LLM-powered document tools with <strong>Google Gemini</strong> (invoice extraction, ticket extraction and document Q&amp;A) used by 50+ staff, plus live KPI dashboards that replaced manual Excel reporting.
            </p>
            <br />
            <p>
              On the backend I work with <strong>ASP.NET</strong>, <strong>Python</strong>, <strong>Node.js</strong> and <strong>SQL Server</strong>, so I can own a product end to end, from the business problem to the deployed tool.
            </p>
            <br />
            <p style={{ color: "var(--text)" }}>
              Looking for someone who ships on time, communicates clearly and cares about the details? <strong style={{ color: "var(--accent)" }}>That's me.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── SKILLS ─── */
function Skills() {
  const ref = useRef();
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".skill-block",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: "power3.out",
          scrollTrigger: { trigger: ".skills-bento", start: "top 80%" }
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={ref}>
      <div className="container">
        <div className="skills-eyebrow">02 — Tech Stack</div>
        <h2 className="skills-title">What I Build With</h2>
        <div className="skills-bento">
          {SKILLS.map((s, i) => (
            <div key={i} className={`skill-block ${s.cls}`}>
              <div>
                <div className="skill-name">{s.name}</div>
                <div className="skill-cat">{s.cat}</div>
              </div>
            </div>
          ))}
          <div className="skill-block full" style={{ background: "#101010", padding: "28px 32px", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: "var(--ff-mono)", fontSize: ".62rem", letterSpacing: ".18em", textTransform: "uppercase", color: "var(--muted)" }}>
              Also comfortable with: · Git · Flask · Streamlit · pandas · Postman · VS Code · GitHub Actions
            </span>
            <span style={{ fontFamily: "var(--ff-display)", fontSize: ".75rem", fontWeight: 800, color: "var(--accent)", letterSpacing: ".06em" }}>
              Always learning →
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── EXPERIENCE ─── */
function Experience() {
  const ref = useRef();
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".exp-row",
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.7, stagger: 0.15, ease: "power3.out",
          scrollTrigger: { trigger: ".exp-list", start: "top 80%" }
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={ref}>
      <div className="container">
        <div className="exp-eyebrow">03 — Work History</div>
        <h2 className="exp-title">Where I've Worked</h2>
        <div className="exp-list">
          {EXPERIENCES.map((e, i) => (
            <div key={i} className="exp-row">
              <div className="exp-period">{e.period}</div>
              <div className="exp-main">
                <div className="exp-role">{e.role}</div>
                <div className="exp-company">{e.company}</div>
                <div className="exp-desc">{e.desc}</div>
                <div className="exp-chips">
                  {e.chips.map(c => <span key={c} className="exp-chip">{c}</span>)}
                </div>
              </div>
              <div className="exp-arrow">↗</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PROJECTS ─── */
function Projects() {
  const ref = useRef();
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".proj-item",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: ".proj-list", start: "top 80%" }
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={ref}>
      <div className="container">
        <div className="proj-header">
          <div>
            <div className="proj-eyebrow">04 — Selected Work</div>
            <h2 className="proj-title">Projects</h2>
          </div>
          <div className="proj-count-badge">{PROJECTS.length} projects</div>
        </div>
        <div className="proj-list">
          {PROJECTS.map((p, i) => (
            <div key={i} className="proj-item">
              <div className="proj-num">{p.num}</div>
              <div className="proj-info">
                <div className="proj-name">{p.name}</div>
                <div className="proj-desc">{p.desc}</div>
                <div className="proj-tags">
                  {p.tags.map(t => <span key={t} className="proj-tag">{t}</span>)}
                  <span className="proj-tag" style={{ borderColor: "var(--accent)", color: "var(--accent)" }}>{p.work ? "Work · Internal tool" : p.year}</span>
                </div>
              </div>
              {p.link
                ? <a href={p.link} className="proj-link" target="_blank" rel="noreferrer">View ↗</a>
                : <span className="proj-link proj-link-static">In production</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT ─── */
function Contact() {
  const ref = useRef();
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".contact-big .word",
        { y: "110%" },
        { y: "0%", duration: 1, stagger: 0.1, ease: "power4.out",
          scrollTrigger: { trigger: ".contact-big", start: "top 85%" }
        }
      );
      gsap.fromTo(".contact-form-section",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ".contact-form-section", start: "top 85%" }
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);


const handleSend = () => {
  const to = "sonalikarangutkar9398@gmail.com";

  const subject = name
    ? `Portfolio Contact from ${name}`
    : "Portfolio Contact";

  const body = `
Name: ${name || ""}
Company / City: ${from || ""}
Message: ${msg || ""}
`;

  const gmailUrl =
    `https://mail.google.com/mail/?view=cm&fs=1` +
    `&to=${encodeURIComponent(to)}` +
    `&su=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  window.open(gmailUrl, "_blank", "noopener,noreferrer");
};

  // const handleSend = () => {
  //   if (!name || !from) return;
  //   setSent(true);
  //   gsap.fromTo(".sent-msg", { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" });
  // };

  return (
    <section id="contact" ref={ref}>
      <div className="container">
        <div className="contact-eyebrow">05 — Get In Touch</div>
        <div className="contact-big">
          <span className="line"><span className="word">let's</span></span>
          <span className="line"><span className="word">build</span> <span className="word"><em>things</em></span></span>
          <span className="line"><span className="word">together.</span></span>
        </div>

        <div className="contact-form-section">
          {sent ? (
            <div className="sent-msg" style={{ padding: "48px 0" }}>
              <div style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(1.5rem,3vw,2.5rem)", fontWeight: 900, marginBottom: 16 }}>
                Done! <span style={{ color: "var(--accent)" }}>✓</span>
              </div>
              <p style={{ color: "var(--muted)", fontSize: "1rem", marginBottom: 24 }}>
                Thanks {name}! I'll reach out to you soon.
              </p>
              <button className="btn-send" onClick={() => setSent(false)}>Send Another</button>
            </div>
          ) : (
            <div className="contact-form-copy">
              {/* fill-in-blank style like the reference */}
              <div className="contact-sentence">
                Hi, my name is{" "}
                <input
                  className="form-inline-input"
                  placeholder="your name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </div>
              <div className="contact-sentence">
                and I am from{" "}
                <input
                  className="form-inline-input wide"
                  placeholder="company / city"
                  value={from}
                  onChange={e => setFrom(e.target.value)}
                />
              </div>
              <div className="contact-sentence">
                In short,{" "}
                <input
                  className="form-inline-input wide"
                  placeholder="your message..."
                  value={msg}
                  onChange={e => setMsg(e.target.value)}
                />
              </div>
              <div className="contact-submit-row">
                <button className="btn-send" onClick={handleSend}>
                  send a message →
                </button>
              </div>
              <div className="avail-strip">
                <div className="avail-dot" />
                Available for opportunities — 2027
              </div>
            </div>
          )}

          <div className="contact-links-col">
            {[
              { label: "Email", val: "sonalikarangutkar9398@gmail.com", href: "mailto:sonalikarangutkar9398@gmail.com" },
              { label: "LinkedIn", val: "https://in.linkedin.com/in/sonali-karangutkar", href: "https://in.linkedin.com/in/sonali-karangutkar" },
              { label: "GitHub", val: "https://github.com/sonali9398", href: "https://github.com/sonali9398" },
              { label: "Resume", val: "Download PDF →", href: "/Sonali_Karangutkar_Resume.pdf" },
            ].map(l => (
              <a href={l.href} key={l.label} className="contact-link-item" target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                <span className="cli-label">{l.label}</span>
                <span className="cli-val">{l.val} <span className="arrow">↗</span></span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-logo">sonali</div>
          <div className="footer-copy">© 2027 Sonali Karangutkar — Frontend &amp; GenAI Developer</div>
          <div className="footer-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Back to top ↑
          </div>
        </div>
      </footer>
    </section>
  );
}

/* ─── ROOT ─── */
export default function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (loaded) {
      // Reveal nav after preloader
      gsap.fromTo("nav.main-nav",
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.2 }
      );
    }
  }, [loaded]);

  return (
    <>
      <div className="noise" />
      <Cursor />
      {!loaded && <Preloader done={() => setLoaded(true)} />}
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
