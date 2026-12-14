import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { CERTS, EDUCATION, LINKS, PROJECTS, SECTIONS, SKILL_GROUPS } from './data';

const Universe = lazy(() => import('./Universe'));
const STATIONS = ['HOME ORBIT','ABOUT · LUNA','SKILLS · GIANT','PROJECT 01','PROJECT 02','PROJECT 03','CERTIFICATIONS · BELT','EDUCATION · NEBULA','RESUME · SOL','CONTACT · EVENT HORIZON'];
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [station, setStation] = useState(0);
  const [progress, setProgress] = useState(0);
  const [recruiter, setRecruiter] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<typeof CERTS[number] | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const onFallback = useCallback(() => setWebglFailed(true), []);
  const onStation = useCallback((i: number, p: number) => {
    setStation((prev) => (prev === i ? prev : i));
    setProgress(p);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || recruiter) return;
    const lenis = new Lenis({ duration: 1.25, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); lenisRef.current = null; };
  }, [recruiter]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(el, { y: 50, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.matches('input, textarea')) return;
      if (e.key === 'Escape') { setRecruiter(false); setMenuOpen(false); setLightbox(null); }
      if (e.key.toLowerCase() === 'r') setRecruiter((v) => !v);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const docTop = el.getBoundingClientRect().top + window.scrollY;
    // Land with the station panel centred — exactly where its planet waits.
    const y = id === 'home' ? 0 : Math.min(max, Math.max(0, docTop + el.offsetHeight / 2 - window.innerHeight / 2));
    if (lenisRef.current) lenisRef.current.scrollTo(y, { duration: 1.6 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  };
  const sendMail = () => {
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || 'a visitor'}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${LINKS.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div ref={rootRef} className="app">
      {!webglFailed && <Suspense fallback={<div className="universe fallback" />}><Universe onFallback={onFallback} onStation={onStation} /></Suspense>}
      {webglFailed && <div className="universe fallback" aria-hidden="true" />}
      <a className="skip" href="#projects">Skip to projects</a>

      <header className="nav">
        <button className="brand" onClick={() => go('home')}>SVK-01<span>DEEP FIELD</span></button>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Primary">
          {SECTIONS.slice(1, 6).map((s) => (
            <button key={s.id} onClick={() => go(s.id)}>{s.label}</button>
          ))}
          <a href={LINKS.resume} target="_blank" rel="noreferrer">Resume ↗</a>
          <button onClick={() => go('contact')}>Contact</button>
        </nav>
        <div className="nav-actions">
          <button className="recruiter-btn" onClick={() => setRecruiter(true)} title="Fast professional view (R)">Recruiter view</button>
          <button className="burger" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}><i /><i /></button>
        </div>
      </header>

      <div className="hud" aria-hidden="true">
        <span className="hud-station">{String(station).padStart(2, '0')} / {STATIONS[station]}</span>
        <div className="hud-track"><i style={{ width: `${progress * 100}%` }} /></div>
        <span className="hud-vel">{Math.round(progress * 100)}% OF VOYAGE</span>
      </div>

      <main>
        {/* 00 HOME ORBIT */}
        <section id="home" className="station hero">
          <div className="hero-inner">
            <p className="kicker">SVK-01 · Deep field voyage · Warangal, India</p>
            <h1 className="hero-name">
              <span className="line"><span>SAKETH VARMA</span></span>
              <span className="line outline"><span>KANDAKATLA</span></span>
            </h1>
            <p className="hero-role">Software Engineer <i>|</i> Developer <i>|</i> Problem Solver</p>
            <p className="hero-sub">Computer Science student at SR University. Scroll to fly —
              every planet ahead is a real project, skill or credential.</p>
            <div className="hero-cta">
              <button className="btn solid" onClick={() => go('projects')}>Begin the voyage ↓</button>
              <a className="btn ghost" href={LINKS.resume} target="_blank" rel="noreferrer">Resume ↗</a>
              <a className="btn ghost" href={LINKS.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
          </div>
        </section>

        {/* 01 ABOUT */}
        <section id="about" className="station">
          <article className="panel right" data-reveal>
            <p className="panel-kicker">01 · Luna — About</p>
            <h2>The person<br />behind the mission</h2>
            <div className="about-top">
              <img src={LINKS.portrait} alt="Saketh Varma portrait" loading="lazy" />
              <p className="lede">I'm Saketh Varma, a Computer Science and Engineering student who is
                passionate about technology and learning new things.</p>
            </div>
            <p>I'm currently building my skills in programming, DSA, AI, and software development through
              projects, internships, and hackathons. I enjoy exploring new technologies, solving problems,
              and turning ideas into practical projects.</p>
            <blockquote>“Design is intelligence made visible. <em>Code brings it to life.</em>”</blockquote>
            <dl className="facts">
              <div><dt>Base</dt><dd>Warangal, Telangana, India · 506342</dd></div>
              <div><dt>Studying</dt><dd>B.Tech CSE, SR University (2024–2028)</dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></dd></div>
              <div><dt>Phone</dt><dd><a href={LINKS.phoneHref}>{LINKS.phoneDisplay}</a></dd></div>
            </dl>
            <p className="interests">Off duty — Music · Travel · Movies · Sports</p>
          </article>
        </section>

        {/* 02 SKILLS */}
        <section id="skills" className="station">
          <article className="panel left" data-reveal>
            <p className="panel-kicker">02 · The Giant — Skills</p>
            <h2>Technical<br />Skills</h2>
            <p className="lede skills-lede">Languages, frameworks and tools I build real, working projects with.</p>
            {SKILL_GROUPS.map((g) => (
              <div key={g.title} className="skill-group">
                <h3>{g.title}<span>{g.note}</span></h3>
                <div className="chips">{g.skills.map((s) => <span key={s}>{s}</span>)}</div>
              </div>
            ))}
            <p className="note">Also building depth in <strong>DSA</strong>, <strong>AI</strong> and
              <strong> software development</strong> through projects, internships and hackathons.</p>
          </article>
        </section>

        {/* 03–05 PROJECTS */}
        <div id="projects" className="anchor" />
        {PROJECTS.map((p, i) => (
          <section key={p.id} className="station" aria-label={p.name}>
            <article className={`panel ${i % 2 ? 'right' : 'left'} project-panel`} data-reveal>
              <p className="panel-kicker">{String(i + 3).padStart(2, '0')} · {p.kind}</p>
              <h2>{p.name}</h2>
              <p>{p.desc}</p>
              <ul className="features">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <p className="contrib"><span>My contribution</span>{p.contribution}</p>
              <p className="tech">{p.tech.join('  ·  ')}</p>
              <div className="project-links">
                <a className="btn solid" href={p.live} target="_blank" rel="noreferrer">Live demo ↗</a>
                <a className="btn ghost" href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              </div>
            </article>
          </section>
        ))}

        {/* 06 CERTIFICATIONS */}
        <section id="certifications" className="station">
          <article className="panel right wide" data-reveal>
            <p className="panel-kicker">06 · The Belt — Certifications</p>
            <h2>Certifications &amp;<br />Accomplishments</h2>
            <p className="lede skills-lede">Real certificates, not just names — tap any preview to see it up close.</p>
            <div className="cert-grid">
              {CERTS.map((c) => (
                <button key={c.url} className="cert-card" onClick={() => setLightbox(c)} aria-label={`Preview certificate: ${c.name}`}>
                  <span className="cert-thumb"><img src={c.img} alt={`${c.name} certificate preview`} loading="lazy" /></span>
                  <span className="cert-meta">
                    <span className="cert-name">{c.name}</span>
                    <span className="cert-tag">{c.tag}</span>
                  </span>
                </button>
              ))}
            </div>
          </article>
        </section>

        {/* 07 EDUCATION */}
        <section id="education" className="station">
          <article className="panel left" data-reveal>
            <p className="panel-kicker">07 · Nebula Nursery — Education</p>
            <h2>Where the<br />stars formed</h2>
            {EDUCATION.map((e) => (
              <div key={e.level + e.years} className={`edu-row ${e.current ? 'current' : ''}`}>
                <span>{e.years}</span>
                <div><h3>{e.level}</h3><p>{e.place}{e.current && <em> — currently studying</em>}</p></div>
              </div>
            ))}
          </article>
        </section>

        {/* 08 RESUME */}
        <section id="resume" className="station">
          <article className="panel left resume-panel" data-reveal>
            <p className="panel-kicker">08 · Sol — Resume</p>
            <h2>The complete<br />record</h2>
            <p>Projects, skills, certifications and education — in the original document,
              exactly as issued.</p>
            <a className="btn solid big" href={LINKS.resume} target="_blank" rel="noreferrer">Open resume ↗</a>
          </article>
        </section>

        {/* 09 CONTACT */}
        <section id="contact" className="station contact-station">
          <article className="panel center wide" data-reveal>
            <p className="panel-kicker">09 · Event Horizon — Contact</p>
            <h2>Send a signal</h2>
            <a className="contact-email" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
            <div className="contact-links">
              <a href={LINKS.phoneHref}>{LINKS.phoneDisplay}</a>
              <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href={LINKS.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
            </div>
            <form className="contact-form" onSubmit={(e) => { e.preventDefault(); sendMail(); }}>
              <input required aria-label="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
              <input required aria-label="Your email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Your email" />
              <textarea required aria-label="Your message" rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="An idea, an opportunity, a question…" />
              <button className="btn solid" type="submit">Transmit →</button>
            </form>
            <footer className="footer">
              <span>© {new Date().getFullYear()} Saketh Varma Kandakatla</span>
              <button onClick={() => go('home')}>Return to orbit ↑</button>
            </footer>
          </article>
        </section>
      </main>


      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={lightbox.name} onClick={() => setLightbox(null)}>
          <figure className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.img} alt={`${lightbox.name} certificate`} />
            <figcaption>
              <div><strong>{lightbox.name}</strong><span>{lightbox.tag}</span></div>
              <div className="lightbox-actions">
                <a className="btn solid small" href={lightbox.url} target="_blank" rel="noreferrer">Open original ↗</a>
                <button className="btn ghost small" onClick={() => setLightbox(null)}>Close ✕</button>
              </div>
            </figcaption>
          </figure>
        </div>
      )}

      {recruiter && (
        <div className="recruiter" role="dialog" aria-modal="true" aria-label="Recruiter view">
          <div className="recruiter-sheet">
            <header>
              <div><h2>Saketh Varma Kandakatla</h2>
              <p>Software Engineer · Developer · Problem Solver<br />B.Tech CSE, SR University (2024–2028) · Warangal, Telangana, India</p></div>
              <button className="btn ghost dark small" onClick={() => setRecruiter(false)}>Close ✕</button>
            </header>
            <p className="r-lede">Building skills in programming, DSA, AI and software development through projects,
              internships and hackathons. Enjoys exploring new technologies, solving problems, and turning ideas into practical projects.</p>
            <h3>Projects</h3>
            {PROJECTS.map((p) => (
              <div key={p.id} className="r-project">
                <strong>{p.name}</strong><span>{p.tech.join(' · ')}</span>
                <p>{p.desc}</p>
                <p><a href={p.live} target="_blank" rel="noreferrer">Live demo ↗</a>&nbsp;&nbsp;<a href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a></p>
              </div>
            ))}
            <h3>Skills</h3>
            <p>{SKILL_GROUPS.flatMap((g) => g.skills).join(' · ')}</p>
            <h3>Certifications &amp; accomplishments</h3>
            <ul className="r-certs">{CERTS.map((c) => <li key={c.url}><a href={c.url} target="_blank" rel="noreferrer">{c.name} ↗</a></li>)}</ul>
            <h3>Education</h3>
            {EDUCATION.map((e) => <p key={e.level + e.years}><strong>{e.level}</strong> — {e.place} ({e.years})</p>)}
            <div className="r-actions">
              <a className="btn solid dark" href={LINKS.resume} target="_blank" rel="noreferrer">Open resume ↗</a>
              <a className="btn ghost dark" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
              <a className="btn ghost dark" href={LINKS.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a className="btn ghost dark" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
