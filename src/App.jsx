import { useEffect } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import {
  Code2,
  Gamepad2,
  Cpu,
  GraduationCap,
  Mail,
  GitBranch,
  MessageCircle,
  Sparkles,
  Layers,
  ArrowUpRight,
} from 'lucide-react';

/* ---------- Config ---------- */
const WA_NUMBER = '8264902867';
const WA_MSG = encodeURIComponent(
  'Hi Mahir! I visited your portfolio and want to discuss a Website / Software / Roblox project.'
);
const EMAIL = 'lodhiamahir@gmail.com';
const GITHUB = 'https://github.com/Mahir3008';

const waLink = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`;
const mailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent('Project inquiry from your portfolio')}`;

/* ---------- Content ---------- */
const coreSkills = [
  'HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap',
  'C#', 'Python', 'SQL', 'Lua (Roblox Studio)',
];

const currentlyLearning = [
  'Advanced Python & AI Assistants',
  'Node.js',
  'PHP & Laravel',
];

const services = [
  {
    icon: Code2,
    tone: 'cyan',
    title: 'Responsive Web Development',
    desc: 'Modern, fast, and colorful UI websites built with React.js, HTML, CSS, JavaScript, and Bootstrap.',
  },
  {
    icon: Cpu,
    tone: 'gold',
    title: 'Custom Software & Python AI',
    desc: 'Desktop tools in C# & Python, SQL-backed apps, and custom voice/text Python AI assistants.',
  },
  {
    icon: Gamepad2,
    tone: 'emerald',
    title: 'Roblox Game Development',
    desc: 'Complete Lua scripting, custom game mechanics, combat/arena hubs, and UI systems (4 games created).',
  },
];

const education = [
  {
    title: 'College (IT)',
    school: 'Dr. V. R. Godhaniya IT College',
    detail: 'Near Airport, Porbandar, Gujarat',
  },
  { title: 'Class 12th (HSC)', detail: 'Details to be updated soon.' },
  { title: 'Class 10th (SSC)', detail: 'Details to be updated soon.' },
];

const marqueeItems = [...coreSkills, ...currentlyLearning];

/* ==========================================================================
   Hooks — pointer FX, scroll progress, reveal-on-scroll
   ========================================================================== */
function useInteractiveCards() {
  useEffect(() => {
    const cards = document.querySelectorAll('.glass-card');
    const cleanups = [];

    cards.forEach((card) => {
      let raf = 0;
      const onMove = (e) => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const r = card.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          card.style.setProperty('--mx', `${x}px`);
          card.style.setProperty('--my', `${y}px`);
          card.style.setProperty('--rx', `${((y / r.height) - 0.5) * -4}deg`);
          card.style.setProperty('--ry', `${((x / r.width) - 0.5) * 4}deg`);
        });
      };
      const onLeave = () => {
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      };
      card.addEventListener('pointermove', onMove, { passive: true });
      card.addEventListener('pointerleave', onLeave);
      cleanups.push(() => {
        card.removeEventListener('pointermove', onMove);
        card.removeEventListener('pointerleave', onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);
}

function useScrollProgress() {
  useEffect(() => {
    const bar = document.querySelector('.scroll-progress');
    if (!bar) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      bar.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}

function useScrollReveal() {
  useEffect(() => {
    const sections = document.querySelectorAll('.reveal-section');
    if (!sections.length) return;

    document.body.classList.add('reveal-init');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    sections.forEach((s) => io.observe(s));

    const safety = setTimeout(() => {
      sections.forEach((s) => s.classList.add('revealed'));
    }, 3000);

    return () => {
      clearTimeout(safety);
      io.disconnect();
      document.body.classList.remove('reveal-init');
    };
  }, []);
}

/* ==========================================================================
   App
   ========================================================================== */
export default function App() {
  useInteractiveCards();
  useScrollProgress();
  useScrollReveal();

  return (
    <>
      <div className="prism-rail" aria-hidden="true" />

      {/* ---------- Navbar ---------- */}
      <nav className="navbar">
        <div className="container nav-content">
          <a href="#" className="logo">
            <span className="logo-mark" aria-hidden="true" />
            <span className="logo-text">
              Mahir<span className="logo-dot">.</span>dev
            </span>
          </a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
            <a href="#contact" className="nav-cta">
              Hire Me
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="scroll-progress" aria-hidden="true" />
      </nav>

      {/* ---------- Hero ---------- */}
      <header className="hero container">
        <div className="hero-beam" aria-hidden="true" />
        <div className="badge">
          <span className="badge-dot" aria-hidden="true" />
          Available for Freelance &amp; Custom Projects
        </div>
        <h1>
          Software, Web &amp; <span>Roblox Game</span> Developer
        </h1>
        <p>
          Hi, I&apos;m <strong>Mahir Lodhia</strong> — building responsive web
          apps, Python AI assistants, and engaging Roblox experiences. Need a
          website, custom software, or a Roblox game? Let&apos;s build it.
        </p>
        <div className="btn-group">
          <a href={waLink} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
            <MessageCircle size={18} aria-hidden="true" />
            <span>WhatsApp Me</span>
            <ArrowUpRight size={14} className="btn-arrow" aria-hidden="true" />
          </a>
          <a href={mailLink} className="btn btn-email">
            <Mail size={18} aria-hidden="true" />
            <span>Email Me</span>
            <ArrowUpRight size={14} className="btn-arrow" aria-hidden="true" />
          </a>
          <a href={GITHUB} target="_blank" rel="noreferrer" className="btn btn-github">
            <GitBranch size={18} aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight size={14} className="btn-arrow" aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* ---------- Ticker ---------- */}
      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee">
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map(
              (item, i) => (
                <span className="marquee-item" key={i}>
                  {item}
                  <span className="marquee-sep">✦</span>
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* ---------- Services ---------- */}
      <section id="services" className="container reveal-section">
        <div className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-num">01</span>
            <span className="eyebrow-div" aria-hidden="true">/</span>
            <span className="eyebrow-text">Services</span>
          </p>
          <h2 className="section-title">
            <Layers size={24} className="section-title-icon" aria-hidden="true" />
            What I Can Build For You
          </h2>
        </div>
        <div className="grid">
          {services.map((item) => (
            <div className="glass-card" key={item.title}>
              <div className={`card-icon card-icon--${item.tone}`}>
                <item.icon size={26} aria-hidden="true" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Skills ---------- */}
      <section id="skills" className="container reveal-section">
        <div className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-num">02</span>
            <span className="eyebrow-div" aria-hidden="true">/</span>
            <span className="eyebrow-text">Skills</span>
          </p>
          <h2 className="section-title">
            <Sparkles size={24} className="section-title-icon" aria-hidden="true" />
            Tech Stack &amp; Skills
          </h2>
        </div>
        <div className="grid">
          <div className="glass-card">
            <h3>Core Technologies</h3>
            <p>
              Languages &amp; frameworks I use to ship websites, software, and
              Roblox games:
            </p>
            <div className="skill-tags">
              {coreSkills.map((skill) => (
                <span className="tag" key={skill}>{skill}</span>
              ))}
            </div>
          </div>
          <div className="glass-card">
            <h3>Currently Leveling Up</h3>
            <p>Backend &amp; AI technologies I am actively mastering:</p>
            <div className="skill-tags">
              {currentlyLearning.map((item) => (
                <span className="tag learning" key={item}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Education ---------- */}
      <section id="education" className="container reveal-section">
        <div className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-num">03</span>
            <span className="eyebrow-div" aria-hidden="true">/</span>
            <span className="eyebrow-text">Education</span>
          </p>
          <h2 className="section-title">
            <GraduationCap size={24} className="section-title-icon" aria-hidden="true" />
            Education
          </h2>
        </div>
        <div className="grid">
          {education.map((item) => (
            <div className="glass-card" key={item.title}>
              <h3>{item.title}</h3>
              {item.school && <p className="edu-school">{item.school}</p>}
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section id="contact" className="container reveal-section">
        <div className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-num">04</span>
            <span className="eyebrow-div" aria-hidden="true">/</span>
            <span className="eyebrow-text">Contact</span>
          </p>
        </div>
        <div className="glass-card contact-card">
          <h2>Want to Create a Website, Software, or Roblox Game?</h2>
          <p>
            Reach out directly via WhatsApp or Email with your idea, or check out
            my repositories on GitHub.
          </p>
          <div className="btn-group">
            <a href={waLink} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
              <MessageCircle size={18} aria-hidden="true" />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight size={14} className="btn-arrow" aria-hidden="true" />
            </a>
            <a href={mailLink} className="btn btn-email">
              <Mail size={18} aria-hidden="true" />
              <span>Send an Email</span>
              <ArrowUpRight size={14} className="btn-arrow" aria-hidden="true" />
            </a>
            <a href={GITHUB} target="_blank" rel="noreferrer" className="btn btn-github">
              <GitBranch size={18} aria-hidden="true" />
              <span>View GitHub</span>
              <ArrowUpRight size={14} className="btn-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          © {new Date().getFullYear()} Mahir Lodhia • Built with React &amp; Vite
        </div>
      </footer>
      <SpeedInsights />
    </>
  );
}