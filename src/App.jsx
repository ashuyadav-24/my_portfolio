import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  ExternalLink, Terminal, Cpu, Database, Globe, Zap, Code2, Layers,
  ShieldCheck, Radio, ChevronRight, Command, Download, Activity
} from "lucide-react";

const resume = {
  name: "ASHUTOSH SINGH",
  role: "FULL-STACK DEVELOPER",
  email: "nitashu7@gmail.com",
  phone: "+91 8090370908",
  github: "https://github.com/ashuyadav-24",
  linkedin: "https://www.linkedin.com/",
};

const projects = [
  {
    id: "01",
    name: "ORDERMATE",
    kicker: "MISSION 01 / MERN",
    accent: "red",
    icon: <Globe />,
    description:
      "Collaborative ordering platform built for college hostels. Users pool nearby orders to reach minimum order values and reduce delivery charges.",
    details: [
      "JWT authentication and protected REST APIs",
      "React + Vite responsive interface",
      "MongoDB/Mongoose data modelling",
      "Join-request workflow with admin approval",
      "Real-time group chat and notifications",
      "Postman API testing and Git-based workflow"
    ],
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "JWT", "Socket.IO"],
    live: "https://ordermate.co.in",
    github: "https://github.com/ashuyadav-24"
  },
  {
    id: "02",
    name: "CHAT-KARE",
    kicker: "MISSION 02 / REAL-TIME",
    accent: "blue",
    icon: <Radio />,
    description:
      "Full-stack real-time chat application with authentication, Redis caching, REST APIs and Socket.IO communication.",
    details: [
      "Real-time bidirectional messaging",
      "Authentication and protected workflows",
      "Redis caching layer",
      "MongoDB persistence",
      "Scalable REST API structure"
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "Redis", "Socket.IO"],
    github: "https://github.com/ashuyadav-24"
  }
];

const skills = [
  ["C++", 88, "LANG"],
  ["Java", 82, "LANG"],
  ["JavaScript", 90, "LANG"],
  ["React.js", 92, "FRONTEND"],
  ["Node.js", 88, "BACKEND"],
  ["Express.js", 90, "BACKEND"],
  ["MongoDB", 88, "DATA"],
  ["MySQL", 76, "DATA"],
  ["Redis", 72, "DATA"],
  ["REST APIs", 91, "BACKEND"],
  ["JWT", 86, "SECURITY"],
  ["Socket.IO", 84, "REALTIME"]
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.12 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Particles() {
  const particles = useMemo(
    () => Array.from({ length: 55 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 5 + Math.random() * 9
    })),
    []
  );
  return <div className="particles" aria-hidden="true">
    {particles.map(p => <i key={p.id} style={{
      left: `${p.left}%`, top: `${p.top}%`,
      animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s`
    }} />)}
  </div>;
}

function App() {
  const [menu, setMenu] = useState(false);
  const [selected, setSelected] = useState(null);
  const [palette, setPalette] = useState(false);
  const [active, setActive] = useState("home");
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useReveal();

  useEffect(() => {
    const onMove = e => setMouse({
      x: (e.clientX / window.innerWidth - .5) * 18,
      y: (e.clientY / window.innerHeight - .5) * 12
    });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const onKey = e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault(); setPalette(v => !v);
      }
      if (e.key === "Escape") { setPalette(false); setSelected(null); setMenu(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const sections = ["home", "missions", "arsenal", "intel", "contact"];
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting && setActive(entry.target.id));
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const go = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenu(false);
  };

  return (
    <div className="app">
      <div className="noise" />
      <div className="web-grid" />
      <div className="cursor-glow" style={{ transform: `translate(${mouse.x * 2}px, ${mouse.y * 2}px)` }} />

      <header className="nav">
        <button className="brand" onClick={() => go("home")}>
          <span>AS</span> / SPIDER-SENSE
        </button>

        <nav className={`nav-links ${menu ? "open" : ""}`}>
          {["home", "missions", "arsenal", "intel", "contact"].map((id, i) =>
            <button key={id} className={active === id ? "active" : ""} onClick={() => go(id)}>
              {String(i + 1).padStart(2, "0")} / {id}
            </button>
          )}
        </nav>

        <div className="nav-actions">
          <button className="command" onClick={() => setPalette(true)} title="Command palette">
            <Command size={15} /> <span>CTRL K</span>
          </button>
          <button className="hire" onClick={() => go("contact")}>HIRE ME <ArrowUpRight size={16}/></button>
          <button className="menu-btn" onClick={() => setMenu(v => !v)}>{menu ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section id="home" className="hero section" ref={heroRef}>
          <Particles />
          <div className="scanline" />
          <div className="hero-bg" style={{ transform: `translate(${mouse.x}px, ${mouse.y}px) scale(1.05)` }} />
          <div className="hero-content reveal">
            <div className="eyebrow"><span className="live-dot"/> FRIENDLY NEIGHBORHOOD DEVELOPER / INDIA</div>
            <h1>
              BUILDING <span>FAST.</span><br/>
              THINKING <span>DEEP.</span><br/>
              SHIPPING <span>REAL.</span>
            </h1>
            <p className="hero-copy">
              MCA developer focused on full-stack engineering, real-time systems and interfaces that feel as powerful as the products behind them.
            </p>
            <div className="hero-cta">
              <button className="btn primary" onClick={() => go("missions")}>VIEW MISSIONS <ArrowDownRight/></button>
              <button className="btn outline" onClick={() => go("intel")}>ACCESS INTEL <ChevronRight/></button>
            </div>
            <div className="hero-stats">
              <div><b>100+</b><span>DSA PROBLEMS</span></div>
              <div><b>1041</b><span>CODEFORCES MAX</span></div>
              <div><b>7.4</b><span>MCA CGPA</span></div>
            </div>
          </div>
          <div className="hero-side">
            <span>01 — 05</span>
            <div className="side-line"/>
            <span>SCROLL TO EXPLORE</span>
          </div>
        </section>

        <section id="missions" className="section section-pad">
          <SectionTitle index="01" title="WEB OF WORK" sub="Selected missions / shipped systems / real-world builds" />
          <div className="project-grid">
            {projects.map((p, i) =>
              <article key={p.id} className={`project-card ${p.accent} reveal ${i === 0 ? "featured" : ""}`} onClick={() => setSelected(p)}>
                <div className="card-top">
                  <span>{p.kicker}</span><span>{p.id} / 02</span>
                </div>
                <div className="project-icon">{p.icon}</div>
                <div className="project-copy">
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <div className="chips">{p.stack.slice(0, 5).map(x => <span key={x}>{x}</span>)}</div>
                </div>
                <div className="card-arrow"><ArrowUpRight/></div>
                <div className="card-watermark">{p.id}</div>
              </article>
            )}
            <div className="project-side reveal">
              <span className="mini-label">MISSION STATUS</span>
              <div className="status"><i/> AVAILABLE FOR OPPORTUNITIES</div>
              <p>Interested in building scalable web products, backend systems or real-time experiences.</p>
              <button className="text-btn" onClick={() => go("contact")}>START A CONVERSATION <ArrowUpRight size={17}/></button>
            </div>
          </div>
        </section>

        <section id="arsenal" className="section section-pad arsenal">
          <SectionTitle index="02" title="THE ARSENAL" sub="Languages / frameworks / infrastructure / engineering tools" />
          <div className="arsenal-grid">
            <div className="skill-panel reveal">
              <div className="panel-head"><span>SKILL MATRIX</span><Activity size={17}/></div>
              <div className="skill-list">
                {skills.map(([name, value, type]) =>
                  <div className="skill-row" key={name}>
                    <div className="skill-meta"><span>{name}</span><small>{type}</small><b>{value}%</b></div>
                    <div className="segments">
                      {Array.from({length: 10}, (_, i) => <i key={i} className={i < Math.round(value / 10) ? "on" : ""}/>)}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="stack-panel reveal">
              <div className="orbit">
                <div className="orbit-ring ring-1"/><div className="orbit-ring ring-2"/>
                <div className="core"><Code2 size={35}/><span>FULL<br/>STACK</span></div>
                <span className="orb-label l1">REACT</span><span className="orb-label l2">NODE</span>
                <span className="orb-label l3">MONGO</span><span className="orb-label l4">JWT</span>
              </div>
              <div className="stack-caption"><span>01</span><b>ENGINEERING MODE</b><small>BUILD / TEST / DEPLOY / ITERATE</small></div>
            </div>
          </div>
        </section>

        <section id="intel" className="section section-pad">
          <SectionTitle index="03" title="INTEL FILES" sub="Education / achievements / leadership / technical identity" />
          <div className="intel-grid">
            <InfoCard icon={<Cpu/>} title="EDUCATION">
              <div className="timeline-item"><b>MCA</b><span>National Institute of Technology, Jamshedpur</span><small>2024 — 2027 / CGPA 7.4</small></div>
              <div className="timeline-item"><b>B.Sc.</b><span>Chhatrapati Shahu Ji Maharaj University, Kanpur</span><small>2020 — 2023 / 70%</small></div>
            </InfoCard>
            <InfoCard icon={<Zap/>} title="ACHIEVEMENTS">
              <div className="achievement"><b>1041</b><span>Codeforces maximum rating</span></div>
              <div className="achievement"><b>100+</b><span>DSA problems solved across platforms</span></div>
              <div className="achievement"><b>50+</b><span>Students led in ArtBeat drama competition</span></div>
            </InfoCard>
            <InfoCard icon={<ShieldCheck/>} title="LEADERSHIP">
              <ul className="clean-list">
                <li>Hostel Captain / Inter-Hostel Tournament</li>
                <li>Event Head / ArtBeat</li>
                <li>URJA Official / event operations</li>
              </ul>
            </InfoCard>
            <InfoCard icon={<Layers/>} title="TECH PROFILE">
              <div className="tech-cloud">
                {["C++","Java","C","JavaScript","React","Vite","Node","Express","REST","JWT","MongoDB","MySQL","Redis","Git","Postman","Socket.IO"].map(x => <span key={x}>{x}</span>)}
              </div>
            </InfoCard>
          </div>
        </section>

        <section id="contact" className="section contact section-pad">
          <div className="contact-inner reveal">
            <div>
              <div className="eyebrow">04 / TRANSMISSION CHANNEL</div>
              <h2>LET'S BUILD<br/><span>THE NEXT THING.</span></h2>
              <p>Have a product, internship or engineering opportunity? Send the signal.</p>
            </div>
            <div className="contact-actions">
              <a className="contact-btn red" href={`mailto:${resume.email}`}><Mail/> EMAIL ME <ArrowUpRight/></a>
              <a className="contact-btn blue" href={resume.github} target="_blank" rel="noreferrer"><Github/> GITHUB <ExternalLink/></a>
              <a className="contact-btn yellow" href={resume.linkedin} target="_blank" rel="noreferrer"><Linkedin/> LINKEDIN <ExternalLink/></a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} ASHUTOSH SINGH</span>
        <span>BUILT WITH REACT / VITE / CSS</span>
        <button onClick={() => go("home")}>BACK TO TOP <ArrowUpRight size={15}/></button>
      </footer>

      {selected && <ProjectModal project={selected} close={() => setSelected(null)} />}
      {palette && <CommandPalette close={() => setPalette(false)} go={go} />}
    </div>
  );
}

function SectionTitle({index, title, sub}) {
  return <div className="section-title reveal">
    <div className="section-index">{index}</div>
    <div><h2>{title}</h2><p>{sub}</p></div>
    <div className="title-rule"/>
  </div>
}

function InfoCard({icon, title, children}) {
  return <article className="info-card reveal">
    <div className="info-head">{icon}<span>{title}</span></div>
    <div className="info-body">{children}</div>
  </article>
}

function ProjectModal({project, close}) {
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && close()}>
    <div className={`modal ${project.accent}`}>
      <button className="modal-close" onClick={close}><X/></button>
      <div className="modal-kicker">{project.kicker}</div>
      <h2>{project.name}</h2>
      <p>{project.description}</p>
      <div className="modal-grid">
        <div><span>CAPABILITIES</span><ul>{project.details.map(x => <li key={x}>{x}</li>)}</ul></div>
        <div><span>STACK</span><div className="chips big">{project.stack.map(x => <b key={x}>{x}</b>)}</div></div>
      </div>
      <div className="modal-actions">
        {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="btn primary">LIVE PROJECT <ExternalLink/></a>}
        <a href={project.github} target="_blank" rel="noreferrer" className="btn outline">SOURCE CODE <Github/></a>
      </div>
    </div>
  </div>
}

function CommandPalette({close, go}) {
  const items = [
    ["01", "HOME", "home"], ["02", "MISSIONS", "missions"],
    ["03", "ARSENAL", "arsenal"], ["04", "INTEL", "intel"], ["05", "CONTACT", "contact"]
  ];
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && close()}>
    <div className="command-palette">
      <div className="palette-head"><Command size={18}/> QUICK NAVIGATION <span>ESC</span></div>
      {items.map(([n, label, id]) => <button key={id} onClick={() => {go(id); close()}}>
        <span>{n}</span><b>{label}</b><ArrowUpRight size={17}/>
      </button>)}
    </div>
  </div>
}

export default App;
