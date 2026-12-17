"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const LINKEDIN = "https://www.linkedin.com/in/ali-hassan-rajpoot/";

const roles = [
  {
    title: "Full Stack Engineer at Xaibridge",
    when: "Oct 2024 – Present",
    meta: "2 yrs 3 mos · Current",
    summary:
      "Web products for SaaS, fintech, CRM/ERP, and ecommerce, with APIs and AI sitting inside the workflow.",
    points: [
      "Web applications in React, Next.js, and Node.js.",
      "APIs and automation in Python and Node.js.",
      "OpenAI and AI bots wired into business workflows.",
      "SaaS, fintech, CRM/ERP, and ecommerce projects."
    ],
    tags: ["React", "Next.js", "Node.js", "Python", "OpenAI"]
  },
  {
    title: "Full Stack Engineer at Tkxel",
    when: "Jan 2021 – Oct 2024",
    meta: "3 yrs 10 mos · Full-time · Lahore",
    summary:
      "Fintech, CRM, and AI agent work, including payment gateway integrations.",
    points: [
      "Fintech projects, including payment gateway integrations.",
      "CRM solutions.",
      "AI agents, workflows, and an agentic OS."
    ],
    tags: ["FinTech", "Payments", "CRM", "AI agents"]
  }
];

const services = [
  {
    title: "SaaS & web apps",
    text: "The product around a business process: the app, the API, and an interface a team will actually use. React, Next.js, and Node.js."
  },
  {
    title: "FinTech & prop firms",
    text: "Platforms where accounts, payments, and rules have to stay correct. Includes payment gateway integrations and prop-firm product work."
  },
  {
    title: "CRM, ERP & ecommerce",
    text: "Admin tools and storefronts that pull a scattered process into one place: customers, stock, orders, and the people who run them."
  },
  {
    title: "AI bots & automation",
    text: "OpenAI features and bots inside the workflow, so a repeated reply or handoff does not need a person every time."
  }
];

const projects = [
  {
    kicker: "Xaibridge · SaaS",
    title: "SaaS applications",
    text: "Web applications a business can sign into and run. Built with React, Next.js, and Node.js.",
    tags: ["React", "Next.js", "Node.js"]
  },
  {
    kicker: "Tkxel · FinTech",
    title: "Payment gateways",
    text: "Fintech work that includes payment gateway integrations, so money moves through the product instead of around it.",
    tags: ["FinTech", "Payments", "APIs"]
  },
  {
    kicker: "Tkxel & Xaibridge · CRM",
    title: "CRM and ERP",
    text: "CRM solutions and ERP-style admin systems: one place for the records a team used to keep in separate tools.",
    tags: ["CRM", "ERP", "Dashboards"]
  },
  {
    kicker: "Xaibridge · Commerce",
    title: "Ecommerce websites",
    text: "Storefronts and the admin behind them, as part of the ecommerce projects at Xaibridge.",
    tags: ["Ecommerce", "Next.js", "Node.js"]
  },
  {
    kicker: "Xaibridge · AI",
    title: "AI bots",
    text: "OpenAI and AI bots placed inside business workflows, not bolted on as a separate chat window.",
    tags: ["OpenAI", "Python", "Node.js"]
  },
  {
    kicker: "Tkxel · Agents",
    title: "AI agents & workflows",
    text: "AI agents, workflows, and an agentic OS: software that carries a task forward instead of waiting for the next manual step.",
    tags: ["AI agents", "Automation", "Python"]
  },
  {
    kicker: "Product work",
    title: "Prop firm platforms",
    text: "Prop-firm platforms are part of the work I take on: accounts, rules, and the product around them.",
    tags: ["FinTech", "SaaS", "React"]
  },
  {
    kicker: "Xaibridge · APIs",
    title: "APIs & automation",
    text: "REST APIs and automation in Python and Node.js, so two systems stop needing a person in the middle.",
    tags: ["REST APIs", "Python", "Node.js"]
  }
];

const tools = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "JavaScript",
  "Python",
  "C#",
  "REST APIs",
  "OpenAI",
  "NoSQL",
  "MEAN",
  "Chatbots",
  "Automation",
  "Claude Code"
];

const results = [
  {
    title: "Full-stack delivery at Xaibridge since Oct 2024",
    detail: "SaaS, fintech, CRM/ERP, ecommerce, and AI bots on the same stack."
  },
  {
    title: "Payment gateway integrations at Tkxel",
    detail: "Fintech projects, Jan 2021 – Oct 2024."
  },
  {
    title: "CRM systems and AI agents at Tkxel",
    detail: "Workflows and an agentic OS, alongside the CRM work."
  },
  {
    title: "OpenAI inside real business workflows",
    detail: "Bots and API features at Xaibridge, not a demo that only runs once."
  }
];

const certs = [
  { title: "Claude Code in Action", by: "Anthropic · Dec 2026" },
  { title: "AI Fluency for builders", by: "Anthropic · Dec 2026" },
  { title: "Claude Academy: Claude 101", by: "Anthropic · Dec 2026" },
  { title: "Software Engineering", by: "Commonwealth Bank · Dec 2026" }
];

const dock = [
  ["About", "#about"],
  ["Career", "#career"],
  ["Services", "#services"],
  ["Work", "#projects"],
  ["Study", "#study"],
  ["Talk", "#talk"]
];

function LahoreClock() {
  const [label, setLabel] = useState("PKT, UTC+5");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        timeZone: "Asia/Karachi"
      }).format(new Date());
    setLabel(`${format()} in Lahore`);
    const id = setInterval(() => setLabel(`${format()} in Lahore`), 30000);
    return () => clearInterval(id);
  }, []);

  return <span>{label}</span>;
}

export default function Site() {
  const [theme, setTheme] = useState("dark");
  const [openRole, setOpenRole] = useState(0);
  const [project, setProject] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") setTheme(saved);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  }

  const current = projects[project];

  function step(delta) {
    setProject((i) => (i + delta + projects.length) % projects.length);
  }

  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>

      <header className="header">
        <a className="brand" href="#top" aria-label="Ali Hassan, home">
          <Image src="/ali.jpg" alt="" width={36} height={36} className="brand-photo" />
          <span>
            <strong>Ali Hassan</strong>
            <small>Full Stack Engineer</small>
          </span>
        </a>
        <nav className="header-nav" aria-label="Sections">
          <a href="#about">About</a>
          <a href="#career">Experience</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#talk">Contact</a>
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="theme"
            onClick={toggleTheme}
            aria-pressed={theme === "dark"}
            aria-label={theme === "dark" ? "Dark theme" : "Light theme"}
          >
            {theme === "dark" ? "Dark" : "Light"}
          </button>
          <a className="btn btn-primary" href="#talk">
            Let’s talk
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <p className="eyebrow">Lahore, Pakistan</p>
          <h1 id="hero-title">
            Ali
            <br />
            Hassan.
          </h1>
          <p className="lede">
            I’m a full-stack engineer in Lahore. I build{" "}
            <em>SaaS, fintech, and the admin tools around them</em>, and I put AI in the
            workflow when a person shouldn’t have to do the same step twice.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={LINKEDIN} target="_blank" rel="noreferrer">
              Message me
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </a>
            <a className="icon-btn" href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              in
            </a>
          </div>
          <a className="scroll" href="#about">
            Scroll to About
          </a>
        </section>

        <section className="logos" aria-label="Companies I've worked with">
          <p>Companies I’ve worked with</p>
          <ul>
            <li>Xaibridge</li>
            <li>Tkxel</li>
          </ul>
        </section>

        <section className="block" id="about" aria-labelledby="about-title">
          <p className="eyebrow">How I got here</p>
          <h2 id="about-title">My background.</h2>
          <div className="about-grid">
            <figure>
              <Image
                src="/ali.jpg"
                alt="Portrait of Ali Hassan"
                width={800}
                height={800}
                priority
              />
            </figure>
            <div>
              <h3>Hey, I’m Ali.</h3>
              <p>
                I build web products that take a manual, scattered process and turn it into
                software a team can run.
              </p>
              <p>
                I’m a full-stack engineer at Xaibridge, on SaaS, fintech, CRM/ERP, dashboards,
                and ecommerce. Before that I spent nearly four years at Tkxel in Lahore, on
                fintech including payment gateways, CRM, and AI agents.
              </p>
              <p>
                The stack is React, Next.js, Node.js, and Python, plus OpenAI where a workflow
                should answer on its own. I care about clean code, an interface people can use,
                and automation that removes a repeated task.
              </p>
              <p className="about-meta">
                <span>Full Stack Engineer @ Xaibridge</span>
                <span>Lahore, Pakistan</span>
              </p>
            </div>
          </div>
        </section>

        <section className="block" id="career" aria-labelledby="career-title">
          <p className="eyebrow">Where I’ve worked</p>
          <h2 id="career-title">Experience.</h2>
          <ol className="roles">
            {roles.map((role, index) => {
              const open = openRole === index;
              return (
                <li key={role.title}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenRole(open ? -1 : index)}
                  >
                    <span>
                      <strong>{role.title}</strong>
                      <small>
                        {role.when}
                        <span> · {role.meta}</span>
                      </small>
                    </span>
                    <i aria-hidden="true">{open ? "–" : "+"}</i>
                  </button>
                  {open && (
                    <div className="role-body">
                      <p>{role.summary}</p>
                      <ul>
                        {role.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                      <div className="tags">
                        {role.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>

        <section className="block" id="services" aria-labelledby="services-title">
          <p className="eyebrow">What I take on</p>
          <h2 id="services-title">Services.</h2>
          <p className="intro">
            Four kinds of work. They share one idea: a business process becomes software,
            and the repetitive part can be handled without a person in the middle.
          </p>
          <ol className="cards">
            {services.map((service, index) => (
              <li key={service.title}>
                <span>0{index + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="block" id="projects" aria-labelledby="projects-title">
          <p className="eyebrow">Things I’ve built</p>
          <h2 id="projects-title">Projects.</h2>
          <p className="intro">
            Use the arrows, or pick any project below. These are the systems from my roles.
            Named public case studies aren’t listed on my profile yet.
          </p>
          <article className="project" aria-roledescription="carousel" aria-label="Projects">
            <div className="project-visual" aria-hidden="true">
              <span>
                {String(project + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </span>
              <strong>{current.title}</strong>
            </div>
            <div className="project-copy">
              <div className="project-nav">
                <button type="button" onClick={() => step(-1)} aria-label="Previous project">
                  ←
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next project">
                  →
                </button>
              </div>
              <p className="kicker">{current.kicker}</p>
              <h3>{current.title}</h3>
              <p>{current.text}</p>
              <div className="tags">
                {current.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a className="text-link" href={LINKEDIN} target="_blank" rel="noreferrer">
                Profile on LinkedIn
              </a>
            </div>
          </article>
          <ul className="project-index">
            {projects.map((item, index) => (
              <li key={item.title}>
                <button
                  type="button"
                  aria-current={index === project ? "true" : undefined}
                  onClick={() => setProject(index)}
                >
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="tools" aria-label="Tools I use">
          <p>Tools I use</p>
          <div className="marquee">
            <ul>
              {[...tools, ...tools].map((tool, index) => (
                <li key={`${tool}-${index}`}>{tool}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="block" id="study" aria-labelledby="study-title">
          <p className="eyebrow">Academic background</p>
          <h2 id="study-title">Education.</h2>
          <article className="edu">
            <h3>BS Computer Science</h3>
            <p>University of Central Punjab, Lahore</p>
            <p className="muted">2023 – 2027</p>
          </article>

          <div className="subhead">
            <p className="eyebrow">Results</p>
            <h2>Selected work.</h2>
          </div>
          <ol className="results">
            {results.map((item, index) => (
              <li key={item.title}>
                <span>0{index + 1}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="subhead">
            <p className="eyebrow">Courses & credentials</p>
            <h2>Certifications.</h2>
          </div>
          <ul className="certs">
            {certs.map((cert) => (
              <li key={cert.title}>
                <h3>{cert.title}</h3>
                <p>{cert.by}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="block talk" id="talk" aria-labelledby="talk-title">
          <p className="eyebrow">Let’s connect</p>
          <h2 id="talk-title">Get in touch.</h2>
          <p className="intro">
            Send me the product idea, or the process you want out of spreadsheets. I’ll tell
            you what I’d build first. If it’s outside the work I do, I’ll say so.
          </p>
          <a className="btn btn-primary" href={LINKEDIN} target="_blank" rel="noreferrer">
            Message on LinkedIn
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </a>
          <ul className="contact">
            <li>
              <span>Site</span>
              <a href="https://alihassanrajpoot.com">alihassanrajpoot.com</a>
            </li>
            <li>
              <span>LinkedIn</span>
              <a href={LINKEDIN} target="_blank" rel="noreferrer">
                /in/ali-hassan-rajpoot
              </a>
            </li>
            <li>
              <span>Location</span>
              <p>
                Lahore, Pakistan · <LahoreClock />
              </p>
            </li>
            <li>
              <span>Now</span>
              <p>Full Stack Engineer at Xaibridge</p>
            </li>
          </ul>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#top">
          <Image src="/ali.jpg" alt="" width={36} height={36} className="brand-photo" />
          <span>
            <strong>Ali Hassan</strong>
            <small>Lahore · Full Stack</small>
          </span>
        </a>
        <p>© {new Date().getFullYear()} Ali Hassan</p>
        <a href="#top">Back to top ↑</a>
      </footer>

      <nav className="dock" aria-label="Sections">
        {dock.map(([label, href]) => (
          <a key={label} href={href}>
            {label}
          </a>
        ))}
      </nav>
    </>
  );
}
