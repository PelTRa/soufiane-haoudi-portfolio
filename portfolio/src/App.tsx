import { Hero } from "./Hero";
import { Portrait } from "./Portrait";
import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { Sun, Moon, ArrowUpRight, ArrowRight, Plus, Minus, X, Check, Layers, Lightbulb, Heart, Briefcase, Menu, MessageCircleMore, PenTool, FileText, Search, Headphones, PencilLine } from "lucide-react";

const BASE = import.meta.env.BASE_URL;
const EMAIL = "hello@soofiane.com";
const LOOP = "M694 413C738 353 760 312 812 312C869 312 914 356 914 413C914 470 869 514 812 514C760 514 738 473 694 413C650 353 628 312 576 312C519 312 474 356 474 413C474 470 519 514 576 514C628 514 650 473 694 413Z";

const navigation = [
  ["Work", "work", Layers], ["Approach", "approach", Lightbulb],
  ["About me", "about", Heart], ["Services", "services", Briefcase],
] as const;

function SectionLinks({ close }: { close?: () => void }) {
  const [active, setActive] = useState("work");
  useEffect(() => {
    const sections = navigation.map(([, id]) => document.getElementById(id)!);
    function update() {
      const current = sections.filter(section => section.getBoundingClientRect().top <= window.innerHeight * .35).pop();
      setActive(current?.id ?? "work");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return navigation.map(([label, id, Icon]) =>
    <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={close}>
      <Icon size={16} aria-hidden="true"/>{label}
    </a>
  );
}

function InfinityMark() {
  return (
    <svg className="infinity-mark" viewBox="430 268 528 290" width="32" height="18"
      fill="none" stroke="currentColor" strokeWidth="74" strokeLinecap="round" aria-hidden="true">
      <path d={LOOP} pathLength="1"/>
    </svg>
  );
}

function BrandArt({ footer = false }: { footer?: boolean }) {
  return (
    <svg className={footer ? "footer-art" : "brand-art"} viewBox="114 173 1940 395" width="150" height="31"
      fill="currentColor" fillRule="evenodd" aria-hidden="true" focusable="false">
      <g className="brand-ideas">
        <g style={{ animationDelay: "340ms" }}><path transform="translate(770 0)" d="M0 282H80V548H0ZM2 188H78V255H2Z"/></g>
        <g style={{ animationDelay: "420ms" }}><path transform="translate(875 0)" d="M276 188V548H199V517C182 542 152 555 118 555C48 555 0 499 0 415C0 332 47 275 117 275C150 275 179 288 196 310V188ZM196 415C196 367 175 339 139 339C103 339 81 368 81 415C81 462 103 491 139 491C175 491 196 463 196 415Z"/></g>
        <g style={{ animationDelay: "500ms" }}><path transform="translate(-600 0)" d="M2042 437H1855C1859 473 1878 492 1915 492C1937 492 1954 483 1961 467H2039C2026 523 1976 556 1912 556C1827 556 1771 503 1771 416C1771 334 1829 275 1909 275C1999 275 2047 339 2042 437ZM1856 386H1961C1958 356 1938 337 1909 337C1880 337 1861 354 1856 386Z"/></g>
        <g style={{ animationDelay: "580ms" }}><path transform="translate(246 0)" d="M1227 367C1230 305 1279 275 1356 275C1431 275 1478 304 1478 373V510Q1478 535 1486 548H1401Q1396 540 1396 516Q1367 555 1305 555C1246 555 1214 522 1214 473C1214 417 1259 398 1325 389C1378 382 1395 379 1395 359C1395 341 1380 331 1352 331C1326 331 1312 342 1309 367ZM1396 424C1367 440 1298 431 1298 466C1298 484 1310 494 1333 494C1373 494 1396 470 1396 438Z"/></g>
        <g style={{ animationDelay: "660ms" }}><path transform="translate(1747 0)" d="M243 361H166C163 341 147 331 123 331C100 331 87 339 87 352C87 369 112 372 144 378C197 388 250 399 250 462C250 521 200 555 124 555C47 555 3 521 0 462H80C83 487 101 498 129 498C155 498 170 489 170 474C170 458 150 454 111 447C56 437 8 426 8 368C8 308 55 275 126 275C196 275 239 309 243 361Z"/></g>
      </g>
      <g className="brand-name">
        <g style={{ animationDelay: "2110ms" }}><path d="M436 298H333C331 269 310 254 277 254C251 254 233 265 233 282C233 304 253 310 312 322C400 339 432 366 432 427C432 505 375 553 281 553C189 553 130 508 127 424H229C232 463 251 480 289 480C321 480 341 467 341 447C341 425 321 419 261 407C174 389 140 363 140 301C140 232 199 187 286 187C371 187 432 226 436 298Z"/></g>
        <g style={{ animationDelay: "2155ms" }}><path d="M961 548V345H940V282H961V271C961 202 1008 170 1080 188V246C1050 237 1040 250 1040 282H1101V345H1040V548Z"/></g>
        <g style={{ animationDelay: "2200ms" }}><path d="M1121 282H1201V548H1121ZM1123 188H1199V255H1123Z"/></g>
        <g style={{ animationDelay: "2245ms" }}><path d="M1227 367C1230 305 1279 275 1356 275C1431 275 1478 304 1478 373V510Q1478 535 1486 548H1401Q1396 540 1396 516Q1367 555 1305 555C1246 555 1214 522 1214 473C1214 417 1259 398 1325 389C1378 382 1395 379 1395 359C1395 341 1380 331 1352 331C1326 331 1312 342 1309 367ZM1396 424C1367 440 1298 431 1298 466C1298 484 1310 494 1333 494C1373 494 1396 470 1396 438Z"/></g>
        <g style={{ animationDelay: "2290ms" }}><path d="M1498 548V282H1575V315C1594 288 1625 275 1664 275C1720 275 1754 312 1754 376V548H1674V393Q1674 341 1631 341C1598 341 1578 365 1578 407V548Z"/></g>
        <g style={{ animationDelay: "2335ms" }}><path d="M2042 437H1855C1859 473 1878 492 1915 492C1937 492 1954 483 1961 467H2039C2026 523 1976 556 1912 556C1827 556 1771 503 1771 416C1771 334 1829 275 1909 275C1999 275 2047 339 2042 437ZM1856 386H1961C1958 356 1938 337 1909 337C1880 337 1861 354 1856 386Z"/></g>
      </g>
      <path className="brand-thread" d={LOOP} fill="none" pathLength="1" stroke="var(--blue)" strokeWidth="74" strokeLinecap="round"/>
    </svg>
  );
}

function Wordmark({ onHome }: { onHome: () => void }) {
  const link = useRef<HTMLAnchorElement>(null);
  const stroke = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const home = link.current!;
    const progress = stroke.current!;
    const hero = document.getElementById("home")!;
    const header = home.closest("header")!;
    if (!window.matchMedia) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");

    // Default to the finished artwork if session storage isn't available.
    try {
      const seen = sessionStorage.getItem("soofiane-intro-ideas");
      sessionStorage.setItem("soofiane-intro-ideas", "seen");
      if (!seen && motion.matches && !window.scrollY && (!location.hash || location.hash === "#home")) {
        home.classList.add("is-introducing");
      }
    } catch { /* Private browsing can block storage. */ }

    let frame = 0;
    function update() {
      frame = 0;
      header.classList.toggle("scrolled", window.scrollY > 4);
      const compact = motion.matches && hero.getBoundingClientRect().bottom <= header.offsetHeight;
      home.classList.toggle("is-compact", compact);
      if (!motion.matches || compact) home.classList.remove("is-introducing");
      if (!compact) return;

      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = Math.max(0, Math.min(1, window.scrollY / Math.max(1, distance)));
      progress.style.strokeDashoffset = String(1 - fraction);
    }
    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    // Release the animated layers as soon as the last letter settles.
    const lastLetter = home.querySelector(".brand-name > g:last-child")!;
    const finishIntro = () => home.classList.remove("is-introducing");
    lastLetter.addEventListener("animationend", finishIntro, { once: true });
    update();
    const resize = typeof ResizeObserver !== "undefined" ? new ResizeObserver(scheduleUpdate) : null;
    resize?.observe(document.body);
    resize?.observe(hero);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    motion.addEventListener?.("change", scheduleUpdate);
    return () => {
      lastLetter.removeEventListener("animationend", finishIntro);
      resize?.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      motion.removeEventListener?.("change", scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <a ref={link} href="#home" onClick={onHome} className="wordmark" aria-label="Soofiane — Infinite Ideas, home">
      <BrandArt/>
      <svg className="brand-progress" viewBox="430 268 528 290" width="48" height="27"
        fill="none" strokeWidth="74" strokeLinecap="round" aria-hidden="true" focusable="false">
        <path d={LOOP} stroke="var(--loop-track)"/>
        <path ref={stroke} d={LOOP} stroke="var(--loop-ink)" pathLength="1" strokeDasharray="1 1"/>
      </svg>
    </a>
  );
}

const projects = {
  veleray: {
    category: "Ad creative & strategy",
    name: "Veleray",
    client: "Veleray · Lung-care supplements",
    title: "A familiar memory.",
    subtitle: "52 ways to tell it.",
    label: "Creative development case study",
    summary: "Moroccan families described soaking honey and ginger overnight. That memory gave me a place to start.",
    tags: ["Research", "Ad concepts", "Creative strategy"],
    file: BASE + "work/veleray-case-study.pdf",
  },
  health: {
    category: "Funnel & conversion copy",
    name: "Health-coaching funnel",
    client: "Gut-health coaching · Sample funnel",
    title: "One reader.",
    subtitle: "Three questions.",
    label: "Self-initiated portfolio sample",
    summary: "Downloading a free journal is easy. Filling in the first page is harder. I wrote each piece around the next question that reader might ask.",
    tags: ["Email copy", "Booking page", "Sales page"],
    files: [
      { name: "Welcome email", image: "email", url: BASE + "work/health-welcome-email.pdf",
        question: "“Where do I start?”", copy: "The email offers the free journal, introduces its prompts and invites the reader to get help with the first entry." },
      { name: "Booking page", image: "landing", url: BASE + "work/health-landing-page.pdf",
        question: "“What happens on the call?”", copy: "The booking page shows how the coach would walk through the journal and help the reader choose which prompts to use." },
      { name: "Sales page", image: "sales", url: BASE + "work/health-sales-page.pdf",
        question: "“What if I want more help?”", copy: "The sales page connects those daily entries to weekly reviews and explains what the T.R.A.C.K. coaching offer includes." },
    ],
  },
};

function VelerayStory() {
  return <>
    <a className="text-link case-pdf" href={projects.veleray.file} target="_blank" rel="noreferrer">
      Read the full case study <span className="cap">PDF</span><ArrowUpRight size={18}/>
    </a>
    <img className="case-cover" src={BASE + "assets/veleray-cover.webp"} alt="Veleray ad concepts with a homemade remedy and a spoonful of syrup"/>
    <div className="case-copy">
      <div>
        <h3 className="cap">01 / The opening</h3>
        <p>Other brands led with “detox.” I chose the memory of a remedy your grandmother made. In the first ad, a jar of honey and ginger sits beside a single spoonful of Veleray syrup.</p>
      </div>
      <div>
        <h3 className="cap">02 / The variations</h3>
        <p>I used that same test of familiarity for each angle. Would a baker recognize the flour in the air? Would a family recognize a damp wall in winter? Those details shaped the headlines and visual briefs.</p>
      </div>
    </div>
    <img className="case-cover" src={BASE + "assets/veleray-angles.webp"} alt="Three ad angles showing a baker, a childhood memory and winter at home" loading="lazy"/>
    <section className="case-output">
      <h3 className="cap">03 / Creative output</h3>
      <div className="case-stats">
        <div><strong>8</strong><span className="cap">Creative angles</span></div>
        <div><strong>52</strong><span className="cap">Static ad executions</span></div>
      </div>
      <p>French and Darija copy, English adaptations, visual briefs, claim checks and a plan to test the angles.</p>
    </section>
    <p className="case-note">These counts describe the creative work produced. The test plan is a proposal. No live campaign performance is reported.</p>
  </>;
}

function CoachingStory() {
  return <>
    <p className="case-note">This self-initiated sample includes illustrative health claims and marked testimonial placeholders. It reports no verified results. The first-person story does not describe Soufiane’s medical history.</p>
    <ol className="health-gallery">
      {projects.health.files.map((file, i) => (
        <li key={file.url}>
          <h3 className="cap">0{i + 1} / {file.name}</h3>
          <a href={file.url} target="_blank" rel="noreferrer" className="sample-preview" aria-label={`Open ${file.name} PDF`}>
            <img src={`${BASE}assets/health-${file.image}.webp`} alt="" loading="lazy"/>
          </a>
          <h4>{file.question}</h4>
          <p>{file.copy}</p>
          <a href={file.url} target="_blank" rel="noreferrer" className="text-link">
            {file.name} <span className="cap">PDF</span><ArrowUpRight size={16}/>
          </a>
        </li>
      ))}
    </ol>
  </>;
}

const previews = [
  ["veleray", "veleray-cover", "Veleray ad concepts"],
  ["health", "health-landing", "Booking page"],
  ["veleray", "veleray-angles", "Veleray creative angles"],
  ["health", "health-email", "Welcome email"],
  ["health", "health-sales", "Sales page"],
] as const;

function ProjectStrip({ filter, onSelect }: { filter: string; onSelect: (key: keyof typeof projects) => void }) {
  const slides = previews.filter(([key]) => filter === "All work" || (filter === "Ads & strategy") === (key === "veleray"));
  // The case study buttons above are the keyboard and screen reader controls.
  const repeats = Math.ceil(6 / slides.length);
  return <div className="strip" aria-hidden="true">
    <div className="track" key={filter}>
      {[0,1].map(half => <div className="strip-half" key={half}>
        {Array.from({ length: repeats }, (_, group) => slides.map(([key, name, label]) =>
          <button key={group + name} tabIndex={-1} onClick={() => onSelect(key)} aria-label={label}>
            <img src={BASE + "assets/" + name + ".webp"} loading="lazy" alt=""/>
          </button>
        ))}
      </div>)}
    </div>
  </div>;
}

function SelectedWork({ onSelect }: { onSelect: (key: keyof typeof projects) => void }) {
  const [filter, setFilter] = useState("All work");

  return (
    <section id="work" className="sheet work">
      <div className="section-top cap"><span>Selected work</span><span>Infinite Ideas in practice</span></div>
      <div className="work-heading">
        <h2>Where do the <em>ideas come from?</em></h2>
        <p>A remedy your grandmother made. A journal you’ve just downloaded. See how each became a campaign idea.</p>
      </div>
      <div className="work-filters" role="group" aria-label="Filter selected work">
        {["All work", "Ads & strategy", "Funnels & copy"].map(item =>
          <button key={item} className={filter === item ? "active" : ""} aria-pressed={filter === item} onClick={() => setFilter(item)}>
            {item}{filter === item && <span/>}
          </button>
        )}
      </div>
      <div data-reveal className={`project-grid ${filter !== "All work" ? "is-filtered" : ""}`}>
        {(["veleray", "health"] as const).map(key => {
          const isAd = key === "veleray";
          if (filter === (isAd ? "Funnels & copy" : "Ads & strategy")) return null;
          const project = projects[key];
          return (
            <article className="project-card" key={key}>
              <button className={`project-image ${key}-frame`} onClick={() => onSelect(key)}
                aria-label={isAd ? "View Veleray creative case study" : "View health-coaching sample funnel"} aria-haspopup="dialog">
                {isAd ? <img src={BASE + "assets/veleray-cover.webp"} alt="Veleray ad concepts" width="1536" height="864"/> :
                  ["sales", "email"].map(page => (
                    <span key={page} className={`page-preview page-${page === "sales" ? "back" : "front"}`}>
                      <span className="browser-dots"><i/><i/><i/></span>
                      <img src={`${BASE}assets/health-${page}.webp`} alt="" loading="lazy"/>
                    </span>
                  ))}
                <span className="image-tag cap">{isAd ? "Meta ad creative" : "Email → Booking → Sales"}</span>
                <span className="round-arrow"><ArrowUpRight size={21}/></span>
              </button>
              <div className="project-meta cap"><span>{project.name}</span><span>{isAd ? "Creative output" : "Portfolio sample"}</span></div>
              <button className="project-title" onClick={() => onSelect(key)} aria-haspopup="dialog">
                {project.title}<br/><em>{project.subtitle}</em><ArrowUpRight/>
              </button>
              <p>{isAd
                ? "A memory of honey and ginger steeping overnight inspired eight angles and 52 static ads for Veleray."
                : "Follow one reader from a free journal through the welcome email, call booking page and T.R.A.C.K. sales page."}</p>
              <div className="project-specs cap">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            </article>
          );
        })}
      </div>
      <ProjectStrip filter={filter} onSelect={onSelect}/>
      <p className="work-footnote cap">Open a project to read the original work.</p>
    </section>
  );
}

function OpeningExamples() {
  return (
    <div className="openings" data-reveal>
      <figure>
        <svg viewBox="0 0 164 114" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
          <path d="M13 86h138M22 95h19m8 0h43m17 4h26M9 99h14M43 105h32" strokeWidth="1"/>
          <path d="M34 56a22 22 0 0 1 44 0M14 56h88M56 23V12M43 26l-4-9m-7 17-8-8m0 17-9-3m64-7 8-8M69 26l4-9m15 26 9-4"/>
          <path d="M21 62h59c-1 13-9 23-20 24H41c-10-2-18-12-20-24ZM79 64c19-6 18 15-5 13" fill="var(--panel)"/>
          <path d="M26 67h48M31 72c1 3 4 7 8 9M32 89h38M44 57c5-6-6-7 0-14m9 14c6-7-7-7 0-16m9 16c5-6-6-7 0-14" strokeWidth="1.3"/>
          <g fill="var(--panel)">
            <path d="M106 35v5c0 4-8 5-8 11v35q0 5 5 5h29q5 0 5-5V51c0-6-8-7-8-11v-5Z"/>
            <rect x="103" y="26" width="29" height="10" rx="2"/>
          </g>
          <path d="M108 29v4m5-4v4m5-4v4m5-4v4m5-4v4M98 54h39M98 80h39M102 84v2" strokeWidth="1.35"/>
          <path d={LOOP} transform="translate(117.5 67) scale(.049) translate(-694 -413)" strokeWidth="74"/>
        </svg>
        <figcaption>
          <h3>“Will I remember to take it?”</h3>
          <p>I’d open at the breakfast table. The bottle sits beside the mug the reader reaches for every morning.</p>
        </figcaption>
      </figure>
      <figure>
        <svg viewBox="0 0 164 114" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 25V10h16m114 0h16v15M9 89v15h16m114 0h16V89"/>
          <g transform="rotate(-8 80 60)">
            <path d="M50 12v7c0 7-14 8-14 20v51q0 7 7 7h60q7 0 7-7V39c0-12-14-13-14-20v-7M36 38h74M36 87h74"/>
            <rect x="46" y="4" width="54" height="11" rx="2"/>
            <path d="M51 7v5m6-5v5m6-5v5m6-5v5m6-5v5m6-5v5m6-5v5m6-5v5M48 59h42m-42 6h30m-30 6h39m-39 6h38" strokeWidth="1.25"/>
            <path d="M48 49h24" strokeWidth="4"/>
          </g>
          <path d="m123 74 21 19q4 4 0 8t-8-1l-19-22" fill="var(--panel)"/>
          <circle cx="104" cy="57" r="28" fill="var(--panel)" strokeWidth="3"/>
          <path d="M85 46q4-7 11-9m-9 19 31-4m-30 12 23-3m-18 10 23-3"/>
        </svg>
        <figcaption>
          <h3>“What’s actually in it?”</h3>
          <p>I’d start with a close-up of the label. A finger runs down the ingredient list, one line at a time.</p>
        </figcaption>
      </figure>
    </div>
  );
}

const snackOpenings = [
  "It’s 4 p.m. You reach into your bag. Your snack is still on the kitchen counter.",
  "You checked the ingredients on every bar in the aisle. What made you pick this one?",
  "You packed a snack for everyone in the back seat. How about the driver?",
];

function AboutMe() {
  const [angle, setAngle] = useState(0);
  return (
    <section id="about" className="idea-note" aria-labelledby="idea-author">
      <div className="idea-copy" data-reveal>
        <p className="cap">About me</p>
        <h2 id="idea-author">The mind behind <em>the ideas.</em></h2>
        <p>I turned the two o’s in Soofiane into an infinity sign. It’s my shorthand for Infinite Ideas. Change the reader and the same product tells a different story.</p>
        <div className="angle-example">
          <div className="cap">
            <span>One snack bar, three openings</span>
            <span>0{angle + 1} / 0{snackOpenings.length}</span>
          </div>
          <div className="angle-lines" id="angle-lines" aria-live="polite" aria-atomic="true">
            {snackOpenings.map((line, index) =>
              <p key={line} aria-hidden={index !== angle}>“{line}”</p>
            )}
          </div>
          <button className="cycle-angle" aria-controls="angle-lines"
            onClick={() => setAngle(current => (current + 1) % snackOpenings.length)}>
            <InfinityMark key={angle}/> Try another angle
          </button>
        </div>
      </div>
    </section>
  );
}

const services = [
  { title: "Ad creative & strategy", intro: "Give your next test a distinct idea.", body: "Research-led static concepts, video hooks, and editor-ready scripts. Each concept starts with one reader, one idea, and one clear action.", items: ["Static ad concepts & visual briefs", "Video hooks, scripts & storyboards", "Creative test plans & shot lists"] },
  {
    title: "Full funnels & email copy",
    intro: "From your first ad to the follow-up email.",
    body: "I build your full sales funnel. I map the steps your customer takes, write the copy and connect the pages, checkout and emails. Each step gives your reader a reason to take the next one.",
    items: ["Funnel strategy and setup", "Ads, landing pages and checkout copy", "Welcome, nurture and follow-up emails"],
  },
  {
    title: "Funnel audits & research",
    intro: "I find where you’re losing sales and what to fix first.",
    body: "Are people clicking your ad but leaving the page? Adding to their cart but never checking out? I review the numbers at each step alongside your copy and customer feedback to pinpoint where buyers drop off.",
    items: ["Drop-off analysis from ad to checkout", "Customer research and message review", "Prioritized fixes and copy recommendations"],
  },
];

export default function Home() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [activeProject, setActiveProject] = useState<keyof typeof projects | null>(null);
  const [night, setNight] = useState(document.documentElement.dataset.theme === "dark");
  function switchTheme() {
    const theme = night ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content",night ? "#ffffff" : "#0d0f17");
    try { localStorage.setItem("theme", theme); } catch {}
    setNight(!night);
  }
  const [contactOpen, setContactOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [draftRequested, setDraftRequested] = useState(false);
  const [selectedService, setSelectedService] = useState("Ad creative & strategy");
  const menuToggle = useRef<HTMLButtonElement>(null);
  const caseDialog = useRef<HTMLDialogElement>(null);
  const contactDialog = useRef<HTMLDialogElement>(null);
  const fallbackEmail = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!window.IntersectionObserver || !window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        // Replay the footer mark on re-entry, independently of the header intro.
        if (entry.target.getAttribute("data-reveal") === "wordmark") {
          entry.target.classList.toggle("is-introducing", entry.isIntersecting);
          continue;
        }
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        entry.target.classList.add("in-view");
      }
    });
    document.querySelectorAll("main [data-reveal]").forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  // A direct fragment link can arrive before React mounts its section.
  useLayoutEffect(() => {
    if (!location.hash || window.scrollY) return;
    const section = document.getElementById(location.hash.slice(1));
    if (section?.matches("main > section")) section.scrollIntoView();
  }, []);

  useEffect(() => { if(activeProject) caseDialog.current?.showModal(); else caseDialog.current?.close(); }, [activeProject]);
  useEffect(() => { if(contactOpen) contactDialog.current?.showModal(); else contactDialog.current?.close(); }, [contactOpen]);
  useEffect(() => { if (draftRequested) fallbackEmail.current?.focus(); }, [draftRequested]);
  useEffect(() => {
    if (!mobileMenu) return;
    const desktop = window.matchMedia?.("(min-width: 801px)");
    const closeMenu = () => setMobileMenu(false);
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeMenu();
        menuToggle.current?.focus();
      }
    }
    desktop?.addEventListener("change", closeMenu);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      desktop?.removeEventListener("change", closeMenu);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenu]);

  function openContact(service?: string) { if(service) setSelectedService(service); setDraftRequested(false); setContactOpen(true); }
  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Project inquiry — ${String(data.get("service") || "Copywriting")}`;
    const body = `Name: ${String(data.get("name") || "")}\nEmail: ${String(data.get("email") || "")}\nService: ${String(data.get("service") || "")}\n\n${String(data.get("message") || "")}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraftRequested(true);
  }
  const project = activeProject ? projects[activeProject] : null;
  return <>
    <a className="skip-link" href="#work" onClick={()=>setMobileMenu(false)}>Skip to work</a>
    <header className="nav">
      <Wordmark onHome={()=>setMobileMenu(false)}/>
      <nav aria-label="Main navigation" className="desktop-nav"><SectionLinks/></nav>
      <div className="utilities">
        <button className="theme" aria-label="Night mode" aria-pressed={night} title={night?"Switch to light mode":"Switch to night mode"} onClick={switchTheme}>{night?<Sun size={19}/>:<Moon size={19}/>}</button>
        <button className="nav-contact" onClick={() => openContact()}><MessageCircleMore size={17}/> Let’s talk</button>
        <button ref={menuToggle} className="menu-toggle" aria-expanded={mobileMenu} aria-label={mobileMenu ? "Close navigation" : "Open navigation"} onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X size={21}/> : <Menu size={21}/>}
        </button>
      </div>
    </header>
    {mobileMenu && <>
      <div className="scrim" onClick={() => setMobileMenu(false)}/>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        <SectionLinks close={() => setMobileMenu(false)}/>
        <a href="#contact" onClick={() => setMobileMenu(false)}><MessageCircleMore size={16}/>Contact</a>
      </nav>
    </>}
    <main inert={mobileMenu}>
      <Hero/>
      <button className="chat" aria-label="Let’s talk" onClick={() => openContact()}><MessageCircleMore size={22}/></button>
      <SelectedWork onSelect={setActiveProject}/>
      <section id="approach" className="sheet approach">
        <div className="section-top cap"><span>The approach</span><span>Listen first. Write second.</span></div>
        <div className="approach-top">
          <h2>Same product. <em>Different questions.</em></h2>
          <p className="approach-intro">Imagine two readers considering the same supplement. Here’s how I’d choose the opening shot for each ad.</p>
        </div>
        <OpeningExamples/>
        <div className="process-grid">{[{n:"01",title:"Listen closely.",text:"I read reviews and customer conversations to find the moment someone almost walked away. What gave them pause?"},{n:"02",title:"Explore angles.",text:"I try a story, a demonstration and a direct answer. Then I choose the angle your product can back up."},{n:"03",title:"Write the copy.",text:"I write each version for one reader, with a clear next step and a question your team can test."}].map(step=><div className="cord" key={step.n}><article className="glass-card"><span className="process-icon">{step.n === "01" ? <Headphones/> : step.n === "02" ? <Lightbulb/> : <PencilLine/>}</span><h3>{step.title}</h3><p>{step.text}</p></article></div>)}</div>
        <div className="language-line cap"><span>Built around your reader</span><span>English / French / Arabic & Darija</span></div>
      </section>
      <AboutMe/>
      <section id="services" className="sheet services">
        <div className="section-top cap"><span>Ways to work together</span><span>From idea to copy</span></div><div className="services-heading" data-reveal>
          <h2>One idea. <em>Many ways to use it.</em></h2>
          <p>I can write a single ad, build your full sales funnel or find where your existing funnel is costing you money.</p>
        </div>
        <div className="service-list">
          {services.map((service, i) => {
            const open = expanded === i;
            const Icon = [PenTool, FileText, Search][i];
            return (
              <article key={service.title} className={`service ${open ? "open" : ""}`}>
                <button className="service-toggle" aria-expanded={open} aria-controls={`service-${i}`}
                  onClick={() => setExpanded(open ? null : i)}>
                  <span className="service-icon"><Icon/></span>
                  <span className="service-title">{service.title}</span>
                  <span className="service-intro">{service.intro}</span>
                  {open ? <Minus/> : <Plus/>}
                </button>
                <div className="service-content" id={`service-${i}`} inert={!open}>
                  <div className="service-content-inner">
                    <p>{service.body}</p>
                    <button className="text-link" onClick={() => openContact(service.title)}>
                      Talk about your project <ArrowUpRight size={16}/>
                    </button>
                    <ul>{service.items.map(item => <li key={item}><ArrowUpRight size={12}/>{item}</li>)}</ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="service-bottom cap"><span>Focused projects or ongoing creative support</span><span>One clear brief to start.</span></div>
      </section>
      <section id="contact" className="sheet contact">
        <div className="section-top cap"><span>Contact</span><span>Infinite Ideas · One reader</span></div>
        <div className="contact-main">
          <h2>Got a product?<br/><em>Let’s find its angle.</em></h2>
          <div className="portrait-space"><Portrait/></div>
          <p>Tell me what you sell and one question <br/>your customers keep asking.</p>
          <button className="primary-button" onClick={()=>openContact()}>Start a project <ArrowUpRight size={19}/></button>
          <div className="contact-details">
            <a href={`mailto:${EMAIL}`}>{EMAIL} <ArrowUpRight size={14}/></a>
            <a href="tel:+212615481049">+212 615-481049 <ArrowUpRight size={14}/></a>
            <div className="social-links">
              <a href="https://x.com/Haoudi_Soufiane" target="_blank" rel="noopener noreferrer">
                X <ArrowUpRight size={14} aria-hidden="true"/>
              </a>
              <a href="https://www.instagram.com/soufiane.ha" target="_blank" rel="noopener noreferrer">
                Instagram <ArrowUpRight size={14} aria-hidden="true"/>
              </a>
            </div>
          </div>
          <span className="contact-small cap">A few details. A good starting point.</span>
        </div>
        <footer>
          <a href="#home" className="footer-name" data-reveal="wordmark" aria-label="Soofiane home">
            <BrandArt footer/><span>DR Copywriter &amp; Creative Strategist</span>
          </a>
          <p className="cap">© {new Date().getFullYear()} Soofiane</p>
          <a className="back-top cap" href="#home">Back to top <ArrowRight size={15}/></a>
        </footer>
      </section>
    </main>
    {/* A queued close event can arrive after a dialog has already reopened. */}
    <dialog ref={caseDialog} className="case-dialog" aria-labelledby="case-title"
      onCancel={() => setActiveProject(null)}
      onClose={event => { if (!event.currentTarget.open) setActiveProject(null); }}
      onClick={event => { if (event.target === event.currentTarget) setActiveProject(null); }}>
      {project && <div className="case-inner">
        <div className="dialog-header cap">
          <span>{project.label}</span>
          <button onClick={()=>setActiveProject(null)} aria-label="Close case study"><X size={22}/></button>
        </div>
        <div className="case-hero">
          <span className="cap">{project.client}</span>
          <h2 id="case-title">{project.title}<br/><em>{project.subtitle}</em></h2>
          <p>{project.summary}</p>
        </div>
        {activeProject === "veleray" ? <VelerayStory/> : <CoachingStory/>}
        <div className="case-cta">
          <p>Have a similar challenge?</p>
          <button className="primary-button" onClick={()=>{setActiveProject(null);openContact(project.category);}}>Let’s talk <ArrowUpRight size={18}/></button>
        </div>
      </div>}
    </dialog>
    <dialog ref={contactDialog} className="contact-dialog" aria-labelledby="inquiry-title"
      onCancel={() => setContactOpen(false)}
      onClose={event => { if (!event.currentTarget.open) setContactOpen(false); }}
      onClick={event => { if (event.target === event.currentTarget) setContactOpen(false); }}>
      <div className="dialog-header cap"><span>A new conversation</span><button onClick={()=>setContactOpen(false)} aria-label="Close project inquiry"><X size={22}/></button></div>
      {draftRequested ? <div className="form-success" role="status"><div className="success-mark"><Check size={30}/></div><h2 id="inquiry-title">Let’s start<br/><em>a conversation.</em></h2><p>If your email app opened, review the draft and send it when you’re ready. Nothing was sent automatically. If no draft appeared, email me at {EMAIL}.</p><a className="primary-button" ref={fallbackEmail} href={`mailto:${EMAIL}`}>Email Soufiane <ArrowUpRight size={18}/></a></div> : <><h2 id="inquiry-title">Tell me about<br/><em>your project.</em></h2><p className="form-intro">A little context goes a long way. Or <a href={`mailto:${EMAIL}`}>email me directly</a>.</p><form onSubmit={submitInquiry}>
        <div className="form-row"><label>Your name<input name="name" autoComplete="name" required maxLength={120} placeholder="What should I call you?"/></label><label>Email address<input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="you@company.com"/></label></div>
        <label>What do you need?<select name="service" value={selectedService} onChange={e=>setSelectedService(e.target.value)}>{[...services.map(s=>s.title),"Funnel & conversion copy","Not sure yet"].map(s=><option key={s}>{s}</option>)}</select></label>
        <label>A little about the project<textarea name="message" required minLength={20} maxLength={5000} rows={4} placeholder="What do you sell? What do people ask before they buy?"/></label>
        <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label><p className="form-privacy">This opens a draft in your email app. Review it and send when you’re ready.</p><button className="primary-button" type="submit">Open email draft <ArrowUpRight size={18}/></button>
      </form></>}
    </dialog>
  </>;
}
