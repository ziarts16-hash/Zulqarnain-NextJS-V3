"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Search,
  List,
  LayoutGrid,
  ArrowUpRight,
  ArrowUp,
  Plus,
  Minus,
  Download,
  Menu,
  X,
  Sun,
  Moon,
  Globe2,
  MoveHorizontal,
  Check,
  Copy,
  Mail,
  MessageCircle,
} from "lucide-react";
import { contact, projects, skills, experience } from "./content";

import archive from "./archive.json";
const links = ["Work", "Archive", "About", "Expertise"];
const asset = (path) => path;
function Mark() {
  return (
    <a href="#home" className="brand" aria-label="Zulqarnain Imran home">
      <svg viewBox="0 0 56 38" aria-hidden="true">
        <path
          fill="currentColor"
          d="M10 1h41l-3 9-27 18h18l-3 9H0l3-9L30 10H7z"
        />
        <path fill="var(--blue)" d="M44 28h10l-3 9H41z" />
      </svg>
    </a>
  );
}
function Socials() {
  return (
    <div className="socials">
      {["behance", "linkedin", "instagram"].map((s) => (
        <a
          key={s}
          href={contact[s]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s}
          title={s}
        >
          {s === "behance" ? (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M0 5h6.9c3.8 0 5.5 4.5 2.4 6.1 3.9 1.2 2.8 7.9-2.1 7.9H0V5zm3 2.4v3.1h3c2.2 0 2.3-3.1 0-3.1zm0 5.3v3.9h3.3c2.7 0 2.8-3.9 0-3.9zM14.4 5h7v1.8h-7zM23.3 14.6h-7.7c0 2.9 3.8 3.5 4.8 1.5h2.7c-1.3 4.9-10.3 4.6-10.3-2.2 0-7.2 10.8-7.6 10.5.7zM15.6 12.8h4.8c-.4-3.2-4.4-3.2-4.8 0z"
                fillRule="evenodd"
              />
            </svg>
          ) : s === "linkedin" ? (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2zm1.5 8h3v10.5h-3zM6 4a1.8 1.8 0 1 0 .01 3.6A1.8 1.8 0 0 0 6 4zm4 5h3v1.4c.7-1 1.7-1.7 3.4-1.7 3 0 3.9 1.9 3.9 4.7v6.1H17V14c0-1.6-.3-2.6-1.8-2.6s-2 1-2 2.6v5.5H10z"
              />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.2"
              fill="none"
            >
              <rect x="2" y="2" width="20" height="20" rx="5.8" />
              <circle cx="12" cy="12" r="4.7" />
              <circle cx="18" cy="6" r=".6" />
            </svg>
          )}
        </a>
      ))}
    </div>
  );
}
function Header() {
  const [menu, setMenu] = useState(false),
    [light, setLight] = useState(false),
    [at, setAt] = useState("Home");
  useEffect(() => {
    setLight(document.documentElement.dataset.theme === "light");
    function scroll() {
      let active = "Home";
      for (let item of [...links, "Contact"]) {
        if (
          document.getElementById(item.toLowerCase())?.getBoundingClientRect()
            .top <= 145
        )
          active = item;
      }
      setAt(active);
    }
    function esc(e) {
      if (e.key === "Escape") setMenu(false);
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", esc);
    };
  }, []);
  function toggle() {
    document.documentElement.classList.add("switching");
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        document.documentElement.classList.remove("switching"),
      ),
    );
    document.documentElement.dataset.theme = light ? "dark" : "light";
    setLight(!light);
    try {
      localStorage.setItem("zi-theme", light ? "dark" : "light");
    } catch {}
  }
  return (
    <header>
      <div
        className="wrap nav"
        onClick={(e) => {
          if (e.target.closest("a")) setMenu(false);
        }}
      >
        <div className="identity">
          <Mark />
          <span className="available">
            <i />
            Available for work
          </span>
        </div>
        <nav className={menu ? "open" : ""} id="navlinks">
          {links.map((item) => (
            <a
              key={item}
              aria-current={at === item ? "location" : undefined}
              href={"#" + item.toLowerCase()}
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="right">
          <button
            onClick={toggle}
            className="circle"
            aria-label={light ? "Use dark mode" : "Use light mode"}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <a className="button inverse" href="#contact">
            Let’s talk <ArrowUpRight />
          </a>
          <button
            className="mobile circle"
            aria-expanded={menu}
            aria-label="Toggle menu"
            aria-controls="navlinks"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
function Ribbon() {
  const canvas = useRef(null),
    [live, setLive] = useState(false);
  useEffect(() => {
    const el = canvas.current;
    let stop,
      cancelled = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const near = new IntersectionObserver(
      ([item]) => {
        if (!item.isIntersecting) return;
        near.disconnect();
        if (!el.getContext("webgl2", { alpha: true, antialias: true })) return;
        import("./sculpture")
          .then(({ mount }) => {
            if (!cancelled) {
              stop = mount(el);
              setLive(true);
            }
          })
          .catch(() => setLive(false));
      },
      { rootMargin: "700px" },
    );
    near.observe(el);
    return () => {
      near.disconnect();
      cancelled = true;
      stop?.();
    };
  }, []);
  return (
    <div className="art">
      <img
        src={asset("/ribbon.webp")}
        alt=""
        loading="lazy"
        style={{ visibility: live ? "hidden" : "visible" }}
      />
      <canvas
        ref={canvas}
        tabIndex={live ? 0 : -1}
        aria-label="3D ribbon Z. Drag or use the left and right arrow keys to rotate."
      />
      {live && (
        <span className="drag">
          <MoveHorizontal size={17} /> Drag to rotate
        </span>
      )}
    </div>
  );
}
function Location() {
  const [time, set] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Karachi",
      hour: "2-digit",
      minute: "2-digit",
    });
    let tick = () => set(formatter.format(new Date()));
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="location">
      <Globe2 size={17} /> Rawalpindi, PK <span>{time}</span>
    </span>
  );
}
const photo = (f) => asset("/work/" + f);
const external = { target: "_blank", rel: "noopener noreferrer" };
const groupNames = [
  "All",
  "UI/UX",
  "Branding",
  "Social media",
  "Print & covers",
  "Illustration & art",
];
function Bloom() {
  return (
    <svg aria-hidden="true" viewBox="0 0 160 160" className="bloom">
      <defs>
        <linearGradient id="gloss" x1="0" x2="1" y1=".18" y2=".67">
          {[
            "#101b9a",
            "#233bff",
            "#4565ff",
            "#d5f5ff",
            "#5678ff",
            "#2448ff",
            "#1427bd",
            "#07106e",
            "#254cff",
            "#759aff",
          ].map((c, i) => (
            <stop key={c} stopColor={c} offset={i / 9} />
          ))}
        </linearGradient>
      </defs>
      <g>
        {Array.from({ length: 20 }, (_, i) => (
          <g key={i} transform={"rotate(" + i * 18 + " 80 80)"}>
            <path
              d="M72 67 C39 36 57 -4 87 5 C104 10 122 42 94 72 Q90 75 86 69 C108 38 95 12 81 15 C63 18 59 40 76 63 Z"
              fill="url(#gloss)"
              stroke="#b3d5ff"
              strokeWidth=".35"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
function Waves() {
  return (
    <svg
      className="waves"
      viewBox="0 0 1440 600"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {Array.from({ length: 48 }, (_, i) => (
        <path
          key={i}
          d={`M-20 ${420 + i * 5} C490 ${720 - i * 9} 775 ${-100 + i * 18} 1460 ${100 + i * 4}`}
        />
      ))}
    </svg>
  );
}
function shine(e) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget,
    box = el.getBoundingClientRect();
  el.style.setProperty("--x", e.clientX - box.left + "px");
  el.style.setProperty("--y", e.clientY - box.top + "px");
}
function Hero() {
  return (
    <section className="wrap mast">
      <h1 aria-label="Zulqarnain Imran">
        <span>Zulqarnain</span>
        <Bloom />
        <span>Imran</span>
      </h1>
      <div className="mastBase">
        <div className="personal">
          <img src={photo("portrait.webp")} alt="Zulqarnain Imran" />
          <p>
            UI/UX &amp; Brand Designer
            <br />
            <span>Front-end Developer</span>
          </p>
        </div>
        <a className="jump label" href="#work">
          <ArrowDown />
          Selected work
        </a>
        <Location />
      </div>
    </section>
  );
}
function Case({ entry, close, next }) {
  const box = useRef(null);
  useEffect(() => {
    const el = box.current;
    el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      aria-labelledby="project-title"
      ref={box}
      onCancel={close}
      onClick={(e) => {
        if (e.target === box.current) close();
      }}
    >
      <article>
        <div className="dialogTop">
          <span className="label">{entry.discipline}</span>
          <button
            type="button"
            onClick={close}
            className="circle"
            aria-label="Close project"
          >
            <X />
          </button>
        </div>
        <div className="detailText">
          <h2 id="project-title">{entry.title}</h2>
          <h3>{entry.brief}</h3>
          <p>{entry.body}</p>
          <a className="button primary" href={entry.link} {...external}>
            Visit live site <ArrowUpRight />
          </a>
        </div>
        <div className="gallery">
          {entry.art.map(([file, caption]) => (
            <figure key={file}>
              <img src={photo(file)} alt={caption} loading="lazy" />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
        <button className="nextCase" onClick={next}>
          Next project <ArrowRight />
        </button>
      </article>
    </dialog>
  );
}
function Work() {
  const [current, show] = useState(null);
  return (
    <section className="wrap features" id="work" aria-label="Selected work">
      {projects.map((p, i) => (
        <button
          key={p.title}
          className={"card c" + i}
          aria-label={"Explore " + p.title}
          aria-haspopup="dialog"
          onClick={() => show(i)}
        >
          <span className="surface" onPointerMove={shine}>
            <img
              src={photo(p.cover)}
              alt=""
              loading={i < 2 ? "eager" : "lazy"}
            />
            {i === 2 && (
              <img className="badge" src={photo("teez.webp")} alt="" />
            )}
            <span className="cardTop">
              <span>{p.category}</span>
              <span>
                <ArrowUpRight />
              </span>
            </span>
            <span className="overlay">
              <strong>{p.title}</strong>
              <span>{p.scope}</span>
            </span>
          </span>
        </button>
      ))}
      {current !== null && (
        <Case
          key={current}
          entry={projects[current]}
          close={() => show(null)}
          next={() => show((current + 1) % projects.length)}
        />
      )}
    </section>
  );
}
function Archive() {
  const [category, change] = useState("All"),
    [qty, more] = useState(9),
    [list, layout] = useState(false),
    [query, search] = useState("");
  const hits = archive.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      (p.title + " " + p.slug.replaceAll("-", " "))
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  const picked = hits.slice(0, qty);
  const [open, toggle] = useState(false);
  return (
    <section id="archive" className="wrap block">
      <div className="archiveHead">
        <div>
          <span className="label">
            <i />
            Behance collection
          </span>
          <h2>
            Project archive<sup>({archive.length})</sup>
          </h2>
        </div>
        <div className="views">
          <button
            className="circle"
            aria-label="Search projects"
            aria-expanded={open}
            onClick={() => {
              toggle(!open);
              search("");
              more(9);
            }}
          >
            <Search />
          </button>
          <button
            className="circle"
            aria-label={list ? "Grid view" : "List view"}
            onClick={() => layout(!list)}
          >
            {list ? <LayoutGrid /> : <List />}
          </button>
        </div>
      </div>
      {open && (
        <input
          aria-label="Search the archive"
          className="search"
          type="search"
          placeholder="Search project names and disciplines"
          autoFocus
          value={query}
          onChange={(e) => {
            search(e.target.value);
            more(9);
          }}
        />
      )}
      <div className="filters">
        {groupNames.map((c) => (
          <button
            key={c}
            aria-pressed={category === c}
            onClick={() => {
              change(c);
              more(9);
            }}
          >
            {c}{" "}
            <sup>
              {c === "All"
                ? archive.length
                : archive.filter((p) => p.category === c).length}
            </sup>
          </button>
        ))}
      </div>
      <div className={list ? "indexRows" : "indexGrid"}>
        {picked.map((p) => (
          <a
            key={p.slug}
            className="entry"
            href={"https://www.behance.net/gallery/" + p.slug}
            {...external}
            aria-label={p.title + " on Behance"}
          >
            <span className="thumb">
              {p.cover ? (
                <img loading="lazy" src={photo(p.cover)} alt="" />
              ) : (
                <span className="textLink">
                  {p.title}
                  <small>Open on Behance ↗</small>
                </span>
              )}
            </span>
            <span className="entryName">{p.title}</span>
            <span className="tag">{p.category}</span>
            <ArrowUpRight />
          </a>
        ))}
      </div>
      {!hits.length && (
        <div className="empty">
          No matching projects.{" "}
          <button
            onClick={() => {
              change("All");
              search("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      <div className="pages">
        <span className="label" aria-live="polite">
          {picked.length} of {hits.length}
        </span>
        {hits.length > qty ? (
          <button className="button inverse" onClick={() => more(qty + 15)}>
            View more <Plus />
          </button>
        ) : qty > 9 ? (
          <button
            className="button inverse"
            onClick={() => {
              more(9);
              document.getElementById("archive").scrollIntoView();
            }}
          >
            Show less <Minus />
          </button>
        ) : null}
        <a className="download" href={contact.behance} {...external}>
          Behance <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
function About() {
  return (
    <section id="about" className="blue">
      <Waves />
      <div className="wrap">
        <div className="blueTop">
          <span className="label">About me</span>
          <a
            className="download"
            href={asset(contact.cv)}
            download="Zulqarnain-Imran-CV.pdf"
          >
            Download CV <Download />
          </a>
        </div>
        <p className="statement">
          I design the <em>brand,</em> the interface and the way they work
          together.
        </p>
        <div className="aboutText">
          <img
            src={photo("portrait.webp")}
            loading="lazy"
            alt="Zulqarnain Imran"
          />
          <p>
            I’m Zulqarnain, a designer and front-end developer in Rawalpindi,
            Pakistan. I started with identity and campaign work. Today I design
            mobile apps, web products and stores, and build the interfaces in
            code.
          </p>
          <p>
            One day I’m working out how a pilot finds a mission. The next, I’m
            figuring out how someone spots their favourite snack on a crowded
            shelf. Both start with watching what people need to do.
          </p>
        </div>
        <div className="stats">
          {[
            ["4+", "Years in design"],
            ["100+", "Websites designed or redesigned"],
            ["6+", "Client regions"],
          ].map(([count, label]) => (
            <div key={label}>
              <strong>{count}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <a className="bigLink" href="#contact">
          Start a project <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
function Lab() {
  return (
    <section className="lab">
      <div className="wrap">
        <div className="labCopy">
          <span className="label">
            <i />
            AI &amp; front-end
          </span>
          <h2>From Figma to a live build.</h2>
          <p>
            I use AI to try layout variations, turn static screens into working
            prototypes and test interactions before handoff. For RIFT, I took
            the storefront from Figma through VS Code and GitHub to a live
            Vercel deployment.
          </p>
          <a href={projects[3].link} {...external} className="button primary">
            Explore RIFT <ArrowUpRight />
          </a>
        </div>
        <Ribbon />
      </div>
    </section>
  );
}
function Expertise() {
  const [opened, open] = useState(0);
  return (
    <>
      <section className="wrap block split" id="expertise">
        <div>
          <h2>
            What I do<span>.</span>
          </h2>
          <p className="aside">
            I use Figma to design the interface and AI-assisted code to put a
            working prototype in your hands early.
          </p>
        </div>
        <div>
          {skills.map(([title, desc, tools], i) => (
            <div key={title} className="skill">
              <button
                aria-controls={"skill" + i}
                aria-expanded={opened === i}
                onClick={() => open(opened === i ? -1 : i)}
              >
                <small>0{i + 1}</small>
                {title}
                {opened === i ? <Minus /> : <Plus />}
              </button>
              <div hidden={opened !== i} id={"skill" + i}>
                <p>{desc}</p>
                <p className="tools">{tools}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap process">
        <span className="label">Process</span>
        <h3>How I work</h3>
        <div>
          {[
            [
              "Research",
              "I start with the brief, the audience and the task they need to finish. I review the current experience and compare similar products.",
            ],
            [
              "Map & design",
              "I sketch user flows and wireframes, then build the visual language, screen layouts and reusable components in Figma.",
            ],
            [
              "Prototype & test",
              "I connect screens and use AI tools to try interactions early. I walk through key tasks, gather feedback and refine the details.",
            ],
            [
              "Build & launch",
              "I prepare developer-ready files or build the front end myself. I check layouts on different screens, track changes in GitHub and deploy to Vercel.",
            ],
          ].map(([title, body], i) => (
            <div key={title}>
              <small>0{i + 1}</small>
              <h4>{title}</h4>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
function Background() {
  return (
    <section className="wrap resume">
      <div className="split history">
        <h3>Experience</h3>
        <div>
          {experience.map(([date, role, place, body]) => (
            <div className="job" key={date}>
              <small>{date}</small>
              <h4>{role}</h4>
              <strong>{place}</strong>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="split history">
        <h3>Education &amp; training</h3>
        <div>
          <h4>BBA · Virtual University of Pakistan</h4>
          <p>ICS / F.Sc in Computer Science · Matriculation in Science</p>
          <p>
            Courses in UI/UX Design, Digital Marketing and government-certified
            Graphic Designing.
          </p>
          <a
            className="download"
            href={asset(contact.cv)}
            download="Zulqarnain-Imran-CV.pdf"
          >
            Download CV <Download />
          </a>
        </div>
      </div>
    </section>
  );
}
function Contact() {
  const [method, setMethod] = useState("Email"),
    [status, setStatus] = useState(""),
    [copied, copy] = useState(false);
  function submit(event) {
    event.preventDefault();
    const fd = new FormData(event.currentTarget),
      name = fd.get("name").trim(),
      message = fd.get("message").trim();
    if (fd.get("phone") && fd.get("phone").replace(/[^0-9]/g, "").length < 8) {
      setStatus("Include your country code and WhatsApp number.");
      return;
    }
    if (!name || !message) {
      setStatus("Please enter your name and project details.");
      return;
    }
    const subject = fd.get("service") + " enquiry from " + name;
    const reply = fd.get("phone")?.trim();
    const body = encodeURIComponent(
      "Hi Zulqarnain,\n\n" +
        message +
        "\n\nProject type: " +
        fd.get("service") +
        "\n" +
        name +
        "\n" +
        fd.get("email") +
        (reply ? "\nPlease reply on WhatsApp at " + reply : ""),
    );
    if (method === "WhatsApp") {
      window.open(
        "https://wa.me/" + contact.whatsapp + "?text=" + body,
        "_blank",
        "noopener,noreferrer",
      );
      setStatus("Review the message in WhatsApp and press Send.");
    } else {
      window.location.href =
        "mailto:" +
        contact.email +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        body;
      setStatus(
        "Press Send in your email app. If it didn’t open, copy my email address and send your brief directly.",
      );
    }
  }
  return (
    <section id="contact" className="wrap block split">
      <div>
        <h2>
          Let’s talk<span>.</span>
        </h2>
        <p className="aside">
          Tell me what you’re building, what needs work and when you’d like to
          launch.
        </p>
        <div className="address">
          <a href={"mailto:" + contact.email}>{contact.email}</a>
          <button
            aria-label="Copy email address"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(contact.email);
                copy(true);
                setTimeout(() => copy(false), 2300);
              } catch {
                setStatus("Select the email address to copy it manually.");
              }
            }}
          >
            {copied ? <Check /> : <Copy />}
          </button>
        </div>
        {contact.whatsapp && (
          <a
            className="download"
            href={"https://wa.me/" + contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp <ArrowUpRight />
          </a>
        )}
      </div>
      <form onSubmit={submit}>
        <div className="fields">
          <label>
            Your name
            <input
              required
              autoComplete="name"
              name="name"
              maxLength={75}
              placeholder="Full name"
            />
          </label>
          <label>
            Your email
            <input
              required
              name="email"
              type="email"
              autoComplete="email"
              maxLength={100}
              placeholder="you@company.com"
            />
          </label>
        </div>
        <label>
          What do you need?
          <select name="service">
            {[
              "Website design",
              "UI/UX & product design",
              "Front-end development",
              "Branding & packaging",
              "Print & social media",
              "AI-assisted prototype",
              "Something else",
            ].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          Project details
          <textarea
            required
            name="message"
            rows="4"
            maxLength={750}
            placeholder="A short brief, timeline or budget…"
          />
        </label>
        {!contact.whatsapp && (
          <label>
            WhatsApp for a reply (optional)
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder="Include your country code"
              maxLength={22}
              pattern="[+]?[0-9 ]{8,21}"
              title="Enter digits and spaces, with an optional leading +"
            />
          </label>
        )}
        {contact.whatsapp && (
          <div className="methods">
            {["Email", "WhatsApp"].map((m) => (
              <button
                type="button"
                key={m}
                className="chip"
                aria-pressed={method === m}
                onClick={() => {
                  setMethod(m);
                  setStatus("");
                }}
              >
                {m === "Email" ? <Mail /> : <MessageCircle />}
                {m}
              </button>
            ))}
          </div>
        )}
        <button className="button primary" type="submit">
          Continue to {method === "Email" ? "email" : method} <ArrowUpRight />
        </button>
        <p className="status" aria-live="polite">
          {status ||
            "Review your message in " +
              (method === "Email" ? "your email app" : "WhatsApp") +
              " before sending."}
        </p>
      </form>
    </section>
  );
}
export default function Page() {
  return (
    <div id="home">
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Header />
      <main>
        <Hero />
        <Work />
        <Archive />
        <About />
        <Expertise />
        <Lab />
        <Background />
        <Contact />
      </main>
      <footer>
        <Waves />
        <div className="wrap">
          <div className="footTop">
            <Mark />
            <Socials />
            <a href="#home">
              Back to top <ArrowUp />
            </a>
          </div>
          <a className="signature" href="#contact">
            LET’S TALK
            <ArrowUpRight />
          </a>
          <div className="footEnd">
            <span>© {new Date().getFullYear()} Zulqarnain Imran</span>
            <Location />
          </div>
        </div>
      </footer>
    </div>
  );
}
