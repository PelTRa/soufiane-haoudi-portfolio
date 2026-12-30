import { useEffect, useState } from "react";
import { ArrowDown, FileText, PenTool, Sparkle, Mail, Search, Megaphone, MessageCircle } from "lucide-react";

const roles = [
  { label: "Direct response copywriter", icon: PenTool, tone: "lilac",
    text: <>I write ads, emails and landing pages for <strong>DTC and wellness brands.</strong></> },
  { label: "Creative strategist", icon: Sparkle, tone: "sky",
    text: <>I start with what your customer is thinking <strong>just before they buy.</strong></> },
  { label: "Sales funnels & audits", icon: FileText, tone: "peach",
    text: <>I build full sales funnels and find <strong>where you’re losing money.</strong></> },
];

function Roles() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    if (paused || manual || !window.matchMedia) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const timer = window.setInterval(() => {
      if (motion.matches && !document.hidden && scrollY < innerHeight) setActive(i => (i + 1) % roles.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, manual]);
  return <>
    <div className="roles" role="group" aria-label="Copywriting, creative strategy and sales funnels"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setManual(true)}>
      {[-1, 0, 1].map(offset => {
        const index = (active + offset + roles.length) % roles.length;
        const { label, icon: Icon, tone } = roles[index];
        return <button key={offset} className={tone} aria-pressed={!offset}
          title={label} aria-label={offset ? label : label + ", show next role"}
          onClick={() => { setManual(true); setActive(offset ? index : (active + 1) % roles.length); }}>
          <Icon size={18} aria-hidden="true"/>{!offset && <span key={label}>{label}</span>}
        </button>;
      })}
    </div>
    <div className="summary" aria-live={manual ? "polite" : "off"}>
      {roles.map((role, i) => <p key={role.label} aria-hidden={i !== active}>{role.text}</p>)}
    </div>
  </>;
}

const tools = [FileText, Search, Mail, PenTool, Megaphone, MessageCircle, Sparkle];
function ToolIcons() {
  return <div className="hero-edge" aria-hidden="true">
    <div className="tools">{[...tools,...tools].map((Icon,i) =>
      <span key={i} className={["sky","peach","lilac","mint"][i%4]}
        style={{animationDelay: (1.1 + (i*3 % 7)*.13) + "s"}}><Icon/></span>)}</div>
  </div>;
}

export function Hero() {
  return <section id="home" className="hero">
    <div className="intro">
      <p className="greeting"><span aria-hidden="true">👋</span> I’m Soufiane.</p>
      <h1 className="headline"><span>Infinite ideas.</span>{" "}<span>One reader.</span></h1>
      <Roles/>
      <div className="actions"><a href="#work"><ArrowDown size={18}/>Explore my work</a></div>
    </div>
    <ToolIcons/>
  </section>;
}
