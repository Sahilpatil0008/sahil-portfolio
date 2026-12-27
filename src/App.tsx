import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { internships, person, projectOrder, projects, skills, type ProjectId } from "./content";
import { RobotSlot, RobotStage, useRobot } from "./robot/RobotStage";
import CodeCheck from "./demos/CodeCheck";
import Screens, { fifaShots, moniShots } from "./demos/Screens";

gsap.registerPlugin(ScrollTrigger);

function ThemeButton() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme ?? "light");
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      className="theme"
      aria-label={`Switch to ${next} theme`}
      onClick={() => {
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem("theme", next);
        } catch {
          /* private mode: the choice lasts until reload */
        }
        setTheme(next);
      }}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
      </svg>
    </button>
  );
}

function Header() {
  return (
    <header className="header">
      <a className="header-name" href="#top">
        {person.name}
      </a>
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#skills">Skills</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <ThemeButton />
    </header>
  );
}

function Hero() {
  const { hold } = useRobot();
  return (
    <section className="hero" id="top">
      <h1 className="hero-name">
        <span>Sahil</span> <span>Patil</span>
      </h1>
      <RobotSlot className="hero-robot" />
      <div className="hero-intro">
        <p>
          I build AI applications end to end, from the model to the page you click on. Final-year AI/ML student in Pune, looking for an
          internship.
        </p>
        <div className="actions">
          <a className="button" href={person.resume} download="Sahil-Patil-Resume.pdf">
            Download resume
          </a>
          <a className="button button-quiet" href="#contact">
            Contact me
          </a>
        </div>
      </div>
      <ul className="shelf">
        {projectOrder.map((id) => {
          const p = projects[id];
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                data-project={id}
                onPointerEnter={() => hold(p.face)}
                onPointerLeave={() => hold(null)}
                onFocus={() => hold(p.face)}
                onBlur={() => hold(null)}
              >
                <b>{p.name}</b>
                <span>{p.short}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Project({ id, children }: { id: ProjectId; children: ReactNode }) {
  const p = projects[id];
  return (
    <article className="project" id={id} data-project={id} aria-labelledby={`${id}-title`}>
      <div className="project-in">
        <div className="project-text">
          <h3 id={`${id}-title`}>{p.name}</h3>
          <p className="project-what">{p.what}</p>
          <ul className="project-points">
            {p.points.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className="project-stack">{p.stack.join(", ")}</p>
          {p.links.length > 0 && (
            <div className="actions">
              {p.links.map((l, i) => (
                <a key={l.href} className={i ? "button button-quiet" : "button"} href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="project-demo">{children}</div>
      </div>
    </article>
  );
}

function Skills() {
  const [pick, setPick] = useState<ProjectId | null>(null);
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="section-head">
        <h2 id="skills-title">Skills</h2>
        <div className="picks" role="group" aria-label="Highlight the skills used in a project">
          <span>Used in</span>
          {projectOrder.map((id) => (
            <button key={id} data-project={id} aria-pressed={pick === id} onClick={() => setPick(pick === id ? null : id)}>
              {projects[id].name}
            </button>
          ))}
        </div>
      </div>
      <dl className="skills" data-pick={pick ?? undefined}>
        {skills.map((g) => (
          <div key={g.group}>
            <dt>{g.group}</dt>
            <dd>
              <ul>
                {g.items.map(([name, used]) => (
                  <li key={name} data-on={pick ? used.includes(pick) : undefined}>
                    {name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <img src={person.photo} alt="Sahil Patil, smiling, in a navy pinstripe jacket" width={720} height={810} loading="lazy" />
      <div className="about-text">
        <h2 id="about-title">About me</h2>
        <p className="about-lead">
          I like the whole job: training the model, putting an API in front of it, and building the page people actually use.
        </p>
        <p>
          I’m in the final year of a B.Tech in Artificial Intelligence and Machine Learning at JSPM University, Pune (2023 to 2027). My
          projects run from a code-analysis platform to a multimodal assistant, and I’m looking for an AI/ML or software engineering internship.
        </p>
        <h3>Virtual internships</h3>
        <dl className="internships">
          {internships.map((x) => (
            <div key={x.name}>
              <dt>{x.name}</dt>
              <dd>{x.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
    } catch {
      // Embedded pages (Streamlit) may not use the clipboard API, so copy the old way
      const box = document.createElement("textarea");
      box.value = person.email;
      box.style.cssText = "position:fixed;opacity:0";
      document.body.append(box);
      box.select();
      const ok = document.execCommand("copy");
      box.remove();
      if (!ok) return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact-in">
        <div className="contact-text">
          <h2 id="contact-title">Have an internship open? Say hello.</h2>
          <a className="contact-mail" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <div className="actions">
            <button className="button" onClick={copy}>
              <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
            </button>
            <a className="button button-quiet" href={person.resume} download="Sahil-Patil-Resume.pdf">
              Download resume
            </a>
          </div>
          <ul className="contact-links">
            <li>
              <a href={person.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={person.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={person.phoneHref}>{person.phone}</a>
            </li>
          </ul>
        </div>
        <RobotSlot className="contact-robot" wave />
      </div>
    </section>
  );
}

export default function App() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // The name stretches out to full width as the robot lands
      gsap.fromTo(".hero-name", { "--wdth": 50 }, { "--wdth": 125, duration: 1.1, ease: "power4.out" });
      // Project panels rise over one another as you scroll
      gsap.utils.toArray<HTMLElement>(".project-demo").forEach((el) => {
        gsap.from(el, {
          y: 90,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "top 45%", scrub: 0.6 },
        });
      });
    });
    return () => mm.revert();
  }, []);

  // Inside Streamlit's frame, "#work" links would load the outer page, so scroll by hand
  useEffect(() => {
    if (window.self === window.top) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      e.preventDefault();
      document.getElementById(link.getAttribute("href")!.slice(1))?.scrollIntoView();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return (
    <RobotStage>
      <div ref={root}>
        <a className="skip" href="#work">
          Skip to work
        </a>
        <Header />
        <main>
          <Hero />
          <section id="work" aria-label="Work">
            <Project id="codeguardian">
              <CodeCheck />
            </Project>
            <Project id="fifa">
              <Screens shots={fifaShots} />
            </Project>
            <Project id="moni">
              <Screens shots={moniShots} />
            </Project>
          </section>
          <Skills />
          <About />
          <Contact />
        </main>
      </div>
    </RobotStage>
  );
}
