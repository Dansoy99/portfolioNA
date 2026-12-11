import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  ArrowDown,
  Code2,
  Terminal,
  Copy,
  Check,
  ExternalLink,
  Award,
  Menu,
  X,
  GitBranch,
  Database,
  Layers,
  Download,
  Search,
  MapPin,
  Quote,
} from 'lucide-react';
import { certs, commands } from './data';
import './style.css';
import {
  email,
  linkedin,
  location,
  nav,
  projects,
  expertise,
  experience,
  testimonials,
} from './src/data/portfolio';
import Hero from './src/components/Hero';
import useDialogAccessibility from './src/hooks/useDialogAccessibility';

function App() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('home');
  const [modal, setModal] = useState(null);
  const [copied, setCopied] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.04, rootMargin: '0px 0px -6% 0px' }
    );
    const nodes = document.querySelectorAll('.reveal');
    nodes.forEach((e) => observer.observe(e));
    // Anything already on screen at load reveals immediately.
    const initial = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            initial.unobserve(e.target);
          }
        }),
      { threshold: 0 }
    );
    nodes.forEach((e) => initial.observe(e));
    return () => {
      observer.disconnect();
      initial.disconnect();
    };
  }, [category]);

  useDialogAccessibility(modal);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
      }),
      { rootMargin: '-20% 0px -60% 0px' }
    );
    document.querySelectorAll('section[id]').forEach((e) => observer.observe(e));
    return () => observer.disconnect();
  }, []);

  async function copy(t) {
    try {
      await navigator.clipboard.writeText(t);
      setCopied(t);
      setTimeout(() => setCopied(''), 2000);
    } catch {
      setCopied('Could not copy');
    }
  }

  const filters = ['All', 'Marketplace', 'Education', 'Management'];
  const shown = projects.filter(
    (p) => category === 'All' || p.type.toLowerCase() === category.toLowerCase()
  );

  return (
    <>
      <a className="skip-link" href="#work">Skip to projects</a>

      <header className="site-header">
        <a className="logo" href="#home" aria-label="Nathaniel Alvarez home">
          Nathaniel<span className="logo-dot">.</span>
        </a>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={menu ? 'expanded' : ''}
        >
          {nav.map((n, i) => (
            <a
              key={n.id}
              className={active === n.id ? 'selected' : ''}
              href={'#' + n.id}
              onClick={() => setMenu(false)}
            >
              <small>0{i + 1}</small>
              <span className="slashes">//</span> {n.label}
            </a>
          ))}
        </nav>

        <button
          className="menu-button icon"
          aria-label="Toggle navigation"
          aria-expanded={menu}
          aria-controls="main-navigation"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <Hero />

        {/* 01 — EXPERTISE */}
        <section className="section expertise" id="expertise">
          <div className="section-top reveal">
            <span className="eyebrow">
              <b>01 /</b> MY EXPERTISE
            </span>
            <span className="side-note">BUILT ON CURIOSITY.</span>
          </div>

          <div className="expertise-grid">
            {expertise.map((e) => (
              <article className="expertise-card reveal" key={e.num}>
                <span className="card-num">{e.num}</span>
                <h3>{e.title}</h3>
                <p>{e.body}</p>
                <div className="tool-chips">
                  {e.tools.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="quote-band reveal">
            <Quote size={22} aria-hidden="true" />
            <blockquote>
              Sometimes the best way to solve a problem is to help others.
            </blockquote>
            <cite>— Uncle Iroh, &lsquo;Avatar: The Last Airbender&rsquo;</cite>
          </div>
        </section>

        {/* 02 — WORK */}
        <section className="section work" id="work">
          <div className="section-top reveal">
            <span className="eyebrow">
              <b>02 /</b> MY WORK
            </span>
            <span className="side-note">DEPLOYED. LIVE. REAL USERS.</span>
          </div>

          <div className="work-intro reveal">
            <p className="work-lead">
              Deployed web applications across marketplace, education, and
              management — shipped, hosted, and usable in the browser.
            </p>
            <a className="featured-link" href="#work-grid">
              Featured Project
              <strong>AniConnect</strong>
              <span className="pill">Live Project</span>
            </a>
          </div>

          <div className="filter-row reveal">
            <span className="filter-label">Filter by</span>
            {filters.map((f) => (
              <button
                key={f}
                className={category === f ? 'active' : ''}
                aria-pressed={category === f}
                onClick={() => setCategory(f)}
              >
                {f}
                {f === 'All' && <span className="filter-count">03</span>}
              </button>
            ))}
          </div>

          <div className="project-grid" id="work-grid">
            {shown.map((p) => (
              <article
                className="project-card reveal"
                key={p.num}
                style={{ '--accent': p.color }}
              >
                <a
                  className="project-shot"
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={'Open ' + p.name + ' live project'}
                >
                  <div className="browser-bar">
                    <span className="dots">● ● ●</span>
                    <span className="host">{new URL(p.url).hostname}</span>
                    <ExternalLink size={10} />
                  </div>
                  <img
                    src={'/images/' + p.image + '.jpg'}
                    alt={p.name + ' application preview'}
                    loading="lazy"
                  />
                  <span className="shot-overlay">
                    View live <ArrowUpRight size={16} />
                  </span>
                </a>
                <div className="project-meta">
                  <span className="project-type">{p.type}</span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <ul className="project-features">
                    {p.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <div className="project-links">
                    <a href={p.url} target="_blank" rel="noreferrer">
                      View Project <ArrowUpRight size={15} />
                    </a>
                    <button onClick={() => setModal(p)}>Show project</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 03 — EXPERIENCE */}
        <section className="section experience" id="experience">
          <div className="section-top reveal">
            <span className="eyebrow">
              <b>03 /</b> PROFESSIONAL EXPERIENCE
            </span>
            <span className="side-note">REMOTE. HANDS-ON. SHIPPED.</span>
          </div>

          <div className="exp-heading reveal">
            <h2>
              Where I&rsquo;ve<br />
              <span>built things.</span>
            </h2>
            <p>
              From library systems developed and improvised on the ground, to
              remote client work delivered from the Philippines across Africa.
            </p>
          </div>

          <div className="exp-list">
            {experience.map((e) => (
              <article className="exp-item reveal" key={e.num}>
                <div className="exp-bar">
                  <span className="exp-role">{e.role}</span>
                  <span className="exp-org">@ {e.org}</span>
                  <span className="exp-period">{e.period}</span>
                </div>
                <div className="exp-body">
                  <div className="exp-location">
                    <MapPin size={14} /> {e.location}
                  </div>
                  <p className="exp-summary">{e.body}</p>
                  <ul>
                    {e.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <div className="tool-chips">
                    {e.tools.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="testimonials reveal">
            {testimonials.map((t) => (
              <figure className="testimonial" key={t.name}>
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption>
                  <span className="avatar" aria-hidden="true">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <strong>{t.name}</strong>
                    <small>{t.role}</small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 04 — STACK & GIT */}
        <section className="section stack" id="stack">
          <div className="section-top reveal">
            <span className="eyebrow">
              <b>04 /</b> TOOLKIT &amp; WORKFLOW
            </span>
            <span className="side-note">THE RIGHT TOOLS. NO HYPE.</span>
          </div>

          <div className="stack-grid">
            {[
              {
                icon: <Layers />,
                label: '01 / THE INTERFACE',
                title: 'Frontend',
                tools: [
                  ['N', 'Next.js'],
                  ['V', 'Vite'],
                  ['⚛', 'React'],
                  ['5', 'HTML'],
                  ['#', 'CSS'],
                  ['JS', 'JavaScript'],
                ],
              },
              {
                icon: <Code2 />,
                label: '02 / THE LOGIC',
                title: 'Programming',
                tools: [
                  ['Py', 'Python'],
                  ['C#', 'C#'],
                  ['JS', 'JavaScript'],
                  ['TS', 'TypeScript · learning'],
                ],
              },
              {
                icon: <Database />,
                label: '03 / THE FOUNDATION',
                title: 'Data & workflow',
                tools: [
                  ['≋', 'MySQL'],
                  ['Pg', 'PostgreSQL · learning'],
                  ['M', 'MongoDB'],
                  ['ϟ', 'Supabase'],
                  ['⑂', 'Git'],
                ],
              },
              {
                icon: <Code2 />,
                label: '04 / EXPANDING MY TOOLKIT',
                title: 'APIs & Mobile',
                tools: [
                  ['API', 'API development · learning'],
                  ['Dart', 'Dart · learning'],
                  ['Flutter', 'Flutter · learning'],
                ],
              },
            ].map((g) => (
              <article className="stack-card reveal" key={g.title}>
                <div className="stack-card-top">
                  {g.icon}
                  <ArrowUpRight size={16} />
                </div>
                <span className="eyebrow">{g.label}</span>
                <h3>{g.title}</h3>
                <div className="tool-list">
                  {g.tools.map(([icon, name]) => (
                    <span key={name}>
                      <b>{icon}</b>
                      {name}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="git-strip reveal">
            <div className="terminal-icon">
              <Terminal size={25} />
            </div>
            <div>
              <h3>Good code has a history.</h3>
              <p>My everyday Git commands, one quick reference away.</p>
            </div>
            <button onClick={() => setModal('git')}>
              Open command sheet <ArrowUpRight size={17} />
            </button>
            <span className="git-decoration">git commit -m "keep building"</span>
          </div>
        </section>

        {/* 05 — CREDENTIALS */}
        <section className="section credentials" id="credentials">
          <div className="section-top reveal">
            <span className="eyebrow">
              <b>05 /</b> ALWAYS LEARNING
            </span>
            <span className="side-note">CREDENTIALS FROM CISCO NETWORKING ACADEMY.</span>
          </div>

          <div className="exp-heading reveal">
            <h2>
              Curiosity,
              <br />
              <span>certified.</span>
            </h2>
            <p>
              A Computer Science foundation from Central Philippine University,
              kept sharp with industry certifications.
            </p>
          </div>

          <div className="credential-list">
            {certs.map((c, i) => (
              <article className="credential reveal" key={c.name}>
                <span className="cert-num">0{i + 1}</span>
                <div className="award-icon">
                  <Award size={26} strokeWidth={1.4} />
                </div>
                <div className="cert-name">
                  <span>CISCO NETWORKING ACADEMY</span>
                  <h3>{c.name}</h3>
                </div>
                <span className="cert-date">{c.date}</span>
                <a
                  className="cert-open"
                  href={'/certificates/' + c.file}
                  target="_blank"
                  rel="noreferrer"
                >
                  View certificate <ArrowUpRight size={18} />
                </a>
                <a
                  className="icon cert-download"
                  href={'/certificates/' + c.file}
                  download
                  aria-label={'Download ' + c.name}
                >
                  <Download size={17} />
                </a>
              </article>
            ))}
          </div>

          <a
            className="badge-link"
            href="/certificates/credentials.png"
            target="_blank"
            rel="noreferrer"
          >
            View the original badge collection <ArrowUpRight size={14} />
          </a>
        </section>

        {/* CONTACT */}
        <section className="contact section" id="contact">
          <div className="contact-top reveal">
            <span className="eyebrow">
              <i className="live-dot" /> AVAILABLE FOR SELECT OPPORTUNITIES
            </span>
            <span className="contact-star">✳</span>
          </div>

          <h2 className="reveal">
            Let&rsquo;s make
            <br />
            <span>something matter.</span>
          </h2>

          <div className="contact-bottom reveal">
            <p>
              Have a project in mind, a role to fill, or just want to say hello?
              <br />
              I&rsquo;d love to hear from you.
            </p>
            <div className="contact-links">
              <a href={'mailto:' + email}>
                {email} <ArrowUpRight size={17} />
              </a>
              <a href={linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight size={17} />
              </a>
              <span className="contact-loc">
                <MapPin size={14} /> {location}
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="logo" href="#home">
          Nathaniel<span className="logo-dot">.</span>
        </a>
        <span>© {new Date().getFullYear()} Nathaniel C. Alvarez</span>
        <div>
          <a href={linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight size={13} />
          </a>
          <a href={'mailto:' + email}>
            Email <ArrowUpRight size={13} />
          </a>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      {modal && (
        <div className="overlay" onClick={() => setModal(null)}>
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={modal === 'git' ? 'Git command sheet' : modal.name}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close icon"
              onClick={() => setModal(null)}
              aria-label="Close dialog"
            >
              <X />
            </button>

            {modal === 'git' ? (
              <>
                <span className="eyebrow accent-text">THE DEVELOPER REFERENCE</span>
                <h2>Commit to the process.</h2>
                <p>Everyday Git commands. Click any command to copy.</p>
                <label className="search">
                  <Search size={17} />
                  <input
                    placeholder="Find a command..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </label>
                <div className="command-list">
                  {commands
                    .filter((c) => c.join(' ').toLowerCase().includes(query.toLowerCase()))
                    .map(([cmd, desc]) => (
                      <button key={cmd} onClick={() => copy(cmd)}>
                        <div>
                          <code>{cmd}</code>
                          <span>{desc}</span>
                        </div>
                        {copied === cmd ? <Check size={17} /> : <Copy size={17} />}
                      </button>
                    ))}
                  {!commands.some((c) =>
                    c.join(' ').toLowerCase().includes(query.toLowerCase())
                  ) && <p>No commands found. Try &ldquo;commit&rdquo; or &ldquo;branch&rdquo;.</p>}
                </div>
                <span className="sr-only" aria-live="polite">
                  {copied === 'Could not copy'
                    ? 'Clipboard unavailable. Select the command to copy manually.'
                    : copied
                    ? 'Command copied'
                    : ''}
                </span>
              </>
            ) : (
              <>
                <img
                  className="modal-image"
                  src={'/images/' + modal.image + '.jpg'}
                  alt={modal.name + ' screenshot'}
                />
                <span className="eyebrow accent-text">{modal.type}</span>
                <h2>{modal.name}</h2>
                <p>{modal.description}</p>
                <ul className="modal-features">
                  {modal.features.map((f) => (
                    <li key={f}>
                      <Check size={15} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  className="button accent"
                  href={modal.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore live project <ArrowUpRight size={16} />
                </a>
              </>
            )}
          </section>
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
