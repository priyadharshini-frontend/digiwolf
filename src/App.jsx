import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Check, ChevronDown, Clock3, Code2,
  GraduationCap, Laptop, Menu, Moon, Palette, Play, Rocket,
  Search, ShieldCheck, Sparkles, Sun, Users, X, Zap, BriefcaseBusiness,
  Megaphone, Gift, BookOpen, Globe2, MousePointerClick
} from "lucide-react";

const paymentUrl = ""; // Add your real payment/checkout URL here.
const brandName = "LearnSpace";

const agenda = [
  {
    time: "30 MIN",
    title: "Landing Page Blueprint & AI Copywriting",
    description: "ஒரு landing page-ல என்னென்ன sections இருக்கணும்? AI prompts வச்சு catchy headlines, offers, copywriting-ஐ சில நிமிஷத்துல எப்படி generate பண்றது?",
    icon: Sparkles,
    tone: "purple",
  },
  {
    time: "45 MIN",
    title: "Build Without Coding",
    description: "AI tools பயன்படுத்தி modern, mobile-friendly landing page-ஐ zero-ல இருந்து எப்படி design பண்றது?",
    icon: MousePointerClick,
    tone: "orange",
  },
  {
    time: "25 MIN",
    title: "Polish & Live Publish",
    description: "Colors, fonts, buttons எல்லாம் clean-ஆ set பண்ணி, client-க்கு காட்டுற மாதிரி live link-ஆ எப்படி publish பண்றது?",
    icon: Globe2,
    tone: "teal",
  },
  {
    time: "20 MIN",
    title: "₹30K–₹50K Freelancing Roadmap",
    description: "முதல் client-ஐ எங்க தேடுறது? எவ்வளவு charge பண்றது? DM / proposal messages அனுப்பி எப்படி steady-ஆ freelance income உருவாக்குறது?",
    icon: Rocket,
    tone: "gold",
  },
];

const audiences = [
  {
    title: "Students & Freshers",
    description: "காலேஜ் படிக்கும்போதே சொந்தமா income start பண்ண நினைக்கிறவங்களுக்கு.",
    icon: GraduationCap,
  },
  {
    title: "Working Professionals",
    description: "வழக்கமான வேலைக்கு நடுவுல part-time / weekend-ல extra income பார்க்க நினைக்கிறவங்களுக்கு.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Freelancers & Designers",
    description: "ஏற்கனவே work பண்றவங்க, இன்னும் வேகமா projects முடிச்சு அதிக clients எடுக்க நினைக்கிறவங்களுக்கு.",
    icon: Palette,
  },
  {
    title: "Non-Tech Beginners",
    description: "Coding சுத்தமா தெரியாது, ஆனா digital skill கத்துக்கணும்னு ஆசைப்படுற எல்லாருக்கும்.",
    icon: Laptop,
  },
];

const bonuses = [
  { title: "Ready-to-Use AI Landing Page Prompts", value: "Worth ₹999", icon: Sparkles },
  { title: "Client Outreach & Pricing Guide", value: "Worth ₹799", icon: BookOpen },
  { title: "Full Workshop Recording — Lifetime Access", value: "Free", icon: Play },
];

const faqs = [
  {
    q: "Coding கட்டாயம் தெரியணுமா?",
    a: "இல்லவே இல்ல. இந்த workshop-ல AI tools பயன்படுத்தி landing page உருவாக்குற முறையை step-by-step கத்துக்கொடுக்கப்படும். Coding தெரிந்திருக்க வேண்டிய அவசியம் இல்லை.",
  },
  {
    q: "Laptop கண்டிப்பா இருக்கணுமா?",
    a: "Session பார்க்க mobile போதும். ஆனா கூடவே practice பண்ண laptop இருந்தா இன்னும் நல்லா இருக்கும்.",
  },
  {
    q: "எந்த மொழியில நடக்கும்?",
    a: "புரியுற மாதிரி எளிமையான Tamil + English கலந்து தான் சொல்லித் தருவோம்.",
  },
  {
    q: "Recording கிடைக்குமா?",
    a: "கண்டிப்பா கிடைக்கும். Live session-க்கு அப்புறமும் எப்ப வேணாலும் பார்த்துக்கலாம்.",
  },
];

function CheckoutButton({ children, className = "", full = false }) {
  const classes = `button button-primary ${full ? "button-full" : ""} ${className}`;
  if (paymentUrl) {
    return <a className={classes} href={paymentUrl} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={18} /></a>;
  }
  return (
    <a className={classes} href="#register" onClick={(e) => {
      e.preventDefault();
      document.querySelector("#register")?.scrollIntoView({ behavior: "smooth" });
    }}>
      {children}<ArrowUpRight size={18} />
    </a>
  );
}

function ThemeToggle({ theme, setTheme }) {
  const isDark = theme === "dark";
  return (
    <button className="theme-toggle" onClick={() => setTheme(isDark ? "light" : "dark")} aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}>
      {isDark ? <Sun size={17} /> : <Moon size={17} />}
      <span>{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}

function Navbar({ theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["Workshop", "#agenda"],
    ["Who should join", "#audience"],
    ["Bonuses", "#bonuses"],
    ["FAQ", "#faq"],
  ];
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a href="#top" className="brand" aria-label={`${brandName} home`}>
          <span className="brand-mark"><Zap size={19} fill="currentColor" /></span>
          <span>{brandName}<i>.</i></span>
        </a>
        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <div className="mobile-nav-actions">
            <ThemeToggle theme={theme} setTheme={setTheme} />
            <CheckoutButton>Book your seat</CheckoutButton>
          </div>
        </nav>
        <div className="nav-actions">
          <ThemeToggle theme={theme} setTheme={setTheme} />
          <a href="#register" className="button button-small button-primary">Register <ArrowRight size={16} /></a>
        </div>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function HeroPreview() {
  return (
    <div className="hero-visual" aria-label="Illustration of an AI landing page builder">
      <div className="visual-glow" />
      <div className="floating-chip chip-top"><span className="status-dot" /> AI-powered workflow</div>
      <div className="browser-card">
        <div className="browser-top">
          <div className="browser-dots"><i /><i /><i /></div>
          <div className="browser-address"><ShieldCheck size={11} /> yourbrand.site</div>
          <div className="browser-menu">•••</div>
        </div>
        <div className="mock-page">
          <div className="mock-nav">
            <div className="mock-logo"><span /> BRANDLY</div>
            <div className="mock-nav-items"><i /><i /><b /></div>
          </div>
          <div className="mock-content">
            <div className="mock-copy">
              <span className="mock-eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
              <div className="mock-heading">Turn your<br /><em>ideas</em> into<br />something big.</div>
              <div className="mock-lines"><i /><i /></div>
              <div className="mock-cta">Get started <ArrowUpRight size={10} /></div>
            </div>
            <div className="mock-art">
              <div className="art-orbit orbit-one" />
              <div className="art-orbit orbit-two" />
              <div className="art-core"><Sparkles size={35} /></div>
              <div className="art-card art-card-one"><Zap size={14} /> AI MAGIC</div>
              <div className="art-card art-card-two"><Check size={13} /> Live & ready</div>
            </div>
          </div>
          <div className="mock-bottom"><span /> <span /> <span /></div>
        </div>
      </div>
      <div className="floating-chip chip-bottom"><span className="chip-icon"><Rocket size={15} /></span><span><b>Ready to publish</b><small>Your page is almost live</small></span><Check size={17} className="chip-check" /></div>
      <div className="visual-sticker"><Sparkles size={20} /></div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow-pill"><span className="eyebrow-sparkle">✦</span> 2 மணி நேர Live Practical Workshop <span className="eyebrow-divider" /> Tamil + English Mix</div>
          <h1>Coding இல்லாம AI வச்சு <span className="gradient-text">High-Converting Landing Page</span> உருவாக்கலாம்…</h1>
          <p className="hero-subtitle">ஒரு Skill வச்சு மாசம் ₹30,000 முதல் ₹50,000 வரை Freelancing-ல சம்பாதிக்கலாம்!</p>
          <p className="hero-description">வெறும் 2 மணி நேரத்துல ஒரு complete, client-ready landing page-ஐ AI tools வச்சு எப்படி create பண்ணி live-ஆ publish பண்றதுனு step-by-step கத்துக்கலாம். Tech background தேவையில்லை, design degree தேவையில்லை.</p>
          <div className="hero-cta-row">
            <CheckoutButton>₹499-க்கு Seat Book பண்ணுங்க</CheckoutButton>
            <div className="price-stack"><span className="old-price">₹2,999</span><span className="price-note">Workshop access</span></div>
          </div>
          <div className="trust-row">
            <span><span className="trust-flame">🔥</span> Limited Seats Only</span>
            <span><Check size={14} /> Hands-on Live Session</span>
            <span><Check size={14} /> Lifetime Recording</span>
          </div>
        </div>
        <HeroPreview />
      </div>
      <div className="hero-bottom-glow" />
    </section>
  );
}

function StatsStrip() {
  return (
    <section className="stats-section">
      <div className="container stats-grid">
        <div className="stat-item"><span className="stat-icon purple"><Clock3 /></span><div><b>2 Hours</b><small>Practical workshop</small></div></div>
        <div className="stat-item"><span className="stat-icon orange"><Laptop /></span><div><b>Build & Publish</b><small>Learn by doing</small></div></div>
        <div className="stat-item"><span className="stat-icon teal"><Users /></span><div><b>Beginner Friendly</b><small>No tech background needed</small></div></div>
        <div className="stat-item"><span className="stat-icon gold"><Play /></span><div><b>Lifetime Access</b><small>Workshop recording</small></div></div>
      </div>
    </section>
  );
}

function SectionHeading({ kicker, title, description, centered = true }) {
  return (
    <div className={`section-heading ${centered ? "centered" : ""}`}>
      {kicker && <span className="section-kicker">{kicker}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function WhySection() {
  const problems = [
    "Freelancing ஆரம்பிக்கணும்னு ஆசை இருக்கு, ஆனா எந்த skill கத்துக்கிறதுனு குழப்பமா இருக்கா?",
    "Traditional web development கத்துக்க 6 மாசம் முதல் 1 வருஷம் ஆகும்னு தயங்குறீங்களா?",
    "AI வந்த பிறகு நமக்கு வேலை இருக்குமா இல்லையானு யோசிக்கிறீங்களா?",
  ];
  return (
    <section className="section why-section" id="why">
      <div className="container">
        <SectionHeading kicker="THE OPPORTUNITY" title={<>இன்னும் "எனக்கு Coding தெரியாது"-னு சொல்லி <span className="gradient-text">வாய்ப்பை தவற விடுறீங்களா?</span></>} description="ஒரு practical digital skill-ஐ கத்துக்கிட்டு, உங்களுக்கான freelancing வாய்ப்புகளை ஆராய ஆரம்பிங்க." />
        <div className="problem-grid">
          {problems.map((p, i) => <div className="problem-card" key={p}><span className="problem-number">0{i + 1}</span><p>{p}</p><ArrowUpRight className="problem-arrow" size={18} /></div>)}
        </div>
        <div className="truth-card">
          <div className="truth-icon"><Sparkles size={25} /></div>
          <div className="truth-content">
            <span className="truth-label">THE BIG PICTURE</span>
            <h3>உண்மை என்னனா:</h3>
            <p>இப்போ businesses-க்கு complicated code எழுதுறவங்களை விட, வேகமா result கொடுக்குற <strong>AI Landing Page Creators</strong> தேவைப்படலாம். ஒரு நல்ல landing page-க்கு clients சாதாரணமா <strong>₹5,000 முதல் ₹15,000</strong> வரை pay பண்ணலாம். மாசம் வெறும் 4–5 clients கிடைச்சா, <strong>₹30K–₹50K</strong> வருமான இலக்கை அடைய முயற்சி செய்யலாம்.</p>
            <small>Client pricing and income are illustrative possibilities, not guaranteed results. Actual earnings depend on skill, portfolio, client demand and sales effort.</small>
          </div>
          <div className="income-visual">
            <div className="income-circle"><span>MONTHLY<br />GOAL</span><b>₹30–50K</b></div>
            <span className="income-caption">Freelancing target</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function AgendaSection() {
  return (
    <section className="section agenda-section" id="agenda">
      <div className="container">
        <SectionHeading kicker="YOUR 2-HOUR GAME PLAN" title={<>இந்த 2 மணி நேரத்துல <span className="gradient-text">என்னவெல்லாம் கத்துப்பீங்க?</span></>} description="Idea-ல இருந்து live landing page வரை — practical-ஆ ஒவ்வொரு step-ஆவும் கத்துக்கலாம்." />
        <div className="agenda-grid">
          {agenda.map((item, index) => {
            const Icon = item.icon;
            return <article className={`agenda-card tone-${item.tone}`} key={item.title}>
              <div className="agenda-card-top"><span className="agenda-icon"><Icon size={21} /></span><span className="agenda-time">{item.time}</span></div>
              <span className="agenda-step">STEP 0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="agenda-progress"><span style={{ width: `${[50, 75, 42, 33][index]}%` }} /></div>
            </article>;
          })}
        </div>
        <div className="total-time"><Clock3 size={17} /> <strong>Total duration: 120 minutes</strong><span>Focused. Practical. Actionable.</span></div>
      </div>
    </section>
  );
}

function AudienceSection() {
  return (
    <section className="section audience-section" id="audience">
      <div className="container">
        <SectionHeading kicker="MADE FOR YOU" title={<>யாருக்கெல்லாம் இது <span className="gradient-text">ரொம்ப Useful-ஆ இருக்கும்?</span></>} description="இந்த workshop-ஐ தொடங்க முன் coding experience அல்லது design degree தேவையில்லை." />
        <div className="audience-grid">
          {audiences.map((item, i) => {
            const Icon = item.icon;
            return <article className="audience-card" key={item.title}>
              <span className={`audience-icon audience-${i}`}><Icon size={23} /></span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="audience-check"><Check size={14} /></span>
            </article>;
          })}
        </div>
      </div>
    </section>
  );
}

function BonusesSection() {
  return (
    <section className="section bonuses-section" id="bonuses">
      <div className="container">
        <div className="bonus-shell">
          <div className="bonus-heading">
            <span className="bonus-icon"><Gift size={26} /></span>
            <div><span className="section-kicker">EXTRA VALUE FOR YOU</span><h2>இன்னைக்கு Register பண்றவங்களுக்கு <span>Free Bonuses!</span></h2></div>
          </div>
          <div className="bonus-grid">
            {bonuses.map((bonus, i) => {
              const Icon = bonus.icon;
              return <div className="bonus-card" key={bonus.title}>
                <div className="bonus-card-top"><span>0{i + 1}</span><Icon size={21} /></div>
                <h3>{bonus.title}</h3>
                <span className="bonus-value">{bonus.value}</span>
                <span className="bonus-included"><Check size={13} /> Included with registration</span>
              </div>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="section final-cta-section" id="register">
      <div className="container">
        <div className="final-cta">
          <div className="cta-orb cta-orb-one" /><div className="cta-orb cta-orb-two" />
          <div className="cta-content">
            <span className="section-kicker">YOUR NEXT STEP STARTS HERE</span>
            <h2>₹499 Investment…<br /><span className="gradient-text">ஒரு Strong Freelancing Skill!</span></h2>
            <p>இந்த ₹499 வெறும் 2 மணி நேர session-க்கான கட்டணம் இல்ல. நீங்க கத்துக்கிற skill வச்சு ஒரே ஒரு client project முடிச்சாலே, இந்த தொகையை பல மடங்கா திருப்பி எடுக்க வாய்ப்பு இருக்கலாம்.</p>
            <div className="final-price"><strong>₹499</strong><span className="old-price">₹2,999</span><span className="offer-tag">SPECIAL WORKSHOP PRICE</span></div>
            <CheckoutButton className="cta-large">₹499 Pay பண்ணி Workshop-ல Join பண்ணுங்க</CheckoutButton>
            <div className="cta-trust"><ShieldCheck size={15} /> Secure registration <span /> Instant confirmation after payment setup</div>
          </div>
          <div className="cta-side-art"><div className="cta-ring ring-a" /><div className="cta-ring ring-b" /><div className="cta-center"><Zap size={46} fill="currentColor" /><span>START<br />BUILDING</span></div><div className="cta-float float-a"><Sparkles /></div><div className="cta-float float-b"><Rocket /></div></div>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-container">
        <SectionHeading kicker="GOT QUESTIONS?" title={<>உங்களுக்கான <span className="gradient-text">கேள்விகள் & பதில்கள்</span></>} description="Workshop-ல் join ஆகும் முன் தெரிஞ்சுக்க வேண்டிய விஷயங்கள்." />
        <div className="faq-list">
          {faqs.map((faq, i) => <article className={`faq-item ${openIndex === i ? "faq-open" : ""}`} key={faq.q}>
            <button className="faq-question" onClick={() => setOpenIndex(openIndex === i ? -1 : i)} aria-expanded={openIndex === i}>
              <span><b>0{i + 1}</b>{faq.q}</span><ChevronDown size={19} />
            </button>
            {openIndex === i && <div className="faq-answer"><p>{faq.a}</p></div>}
          </article>)}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <a href="#top" className="brand"><span className="brand-mark"><Zap size={19} fill="currentColor" /></span><span>{brandName}<i>.</i></span></a>
          <p>Learn a practical skill. Build something real. Take your next step with AI.</p>
        </div>
        <div className="footer-links"><b>Explore</b><a href="#agenda">Workshop agenda</a><a href="#audience">Who should join</a><a href="#bonuses">Free bonuses</a></div>
        <div className="footer-links"><b>Need help?</b><a href="#faq">FAQs</a><a href="#register">Register</a><a href="mailto:hello@example.com">Contact support</a></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {brandName}. All rights reserved.</span><span>Made for curious minds <Sparkles size={13} /></span></div>
    </footer>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("workshop-theme") || "dark");
  const updateTheme = (nextTheme) => {
    setTheme(nextTheme);
    localStorage.setItem("workshop-theme", nextTheme);
  };
  return (
    <div className="app-shell" data-theme={theme}>
      <div className="announcement"><span>✦</span> 2 மணி நேர Live Practical Workshop <i /> Tamil + English Mix <a href="#agenda">Explore workshop <ArrowUpRight size={13} /></a></div>
      <Navbar theme={theme} setTheme={updateTheme} />
      <main>
        <Hero />
        <StatsStrip />
        <WhySection />
        <AgendaSection />
        <AudienceSection />
        <BonusesSection />
        <FinalCTA />
        <FAQSection />
      </main>
      <Footer />
      <a href="#register" className="mobile-sticky-cta"><span><b>₹499</b><small>Workshop seat</small></span><strong>Book Your Seat <ArrowRight size={17} /></strong></a>
    </div>
  );
}