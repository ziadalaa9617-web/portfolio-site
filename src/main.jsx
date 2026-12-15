import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { site } from './data/portfolio.js';
import './style.css';

const images = import.meta.glob('./assets/*.jpg', { eager: true, import: 'default' });
const imageUrl = (filename) => images[`./assets/${filename}`];
const whatsapp = site.whatsappBase + site.whatsapp;
const whatsappDraft = (message) => `${whatsapp}?text=${encodeURIComponent(message)}`;
const { labels, links } = site;
const number = (index) => String(index + 1).padStart(2, '0');

function Icon({ direction = 'up-right' }) {
  const paths = {
    'up-right': 'M5 15 15 5M6 5h9v9',
    down: 'M10 3v13m-5-5 5 5 5-5',
    up: 'M10 17V4m-5 5 5-5 5 5',
    right: 'M3 10h13m-5-5 5 5-5 5',
    check: 'm4 10 4 4 8-8',
    pause: 'M7 5v10m6-10v10',
    play: 'm7 4 9 6-9 6z',
    browser: 'M3 4h14v12H3zM3 7h14',
    calendar: 'M3 5h14v12H3zM3 9h14M7 3v4m6-4v4m-5 6 2 2 3-3',
    support: 'M3 11v-1a7 7 0 1 1 14 0v1M3 11h3v5H3zm11 0h3v5h-3zm3 5v1h-5',
  };
  return <svg className="icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d={paths[direction]} strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function WhatsAppLink({ className = 'button' }) {
  return <a className={className} href={whatsapp} target="_blank" rel="noreferrer">{labels.whatsapp} <Icon /></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    if (!open) return;
    function onEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [open]);

  return <header className="header">
    <a className="skip" href={links.main}>{labels.skip}</a>
    <div className="wrap header-inner">
      <a className="brand" href={links.home} onClick={() => setOpen(false)}>
        <span className="mark" aria-hidden="true">{site.monogram}</span>{site.name}
      </a>
      <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
        {open ? labels.close : labels.open}<span aria-hidden="true">{open ? '×' : '☰'}</span>
      </button>
      <nav id="navigation" className={open ? 'navigation is-open' : 'navigation'} aria-label={labels.nav}>
        {site.navigation.map(({ label, href }) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-contact" href={links.contact} onClick={() => setOpen(false)}>{labels.contact} <Icon /></a>
      </nav>
    </div>
  </header>;
}

function Hero({ resetFilter }) {
  const { hero, work } = site;
  const willow = work.projects.find(({ id }) => id === hero.primaryProject);
  const lastLine = hero.headline.at(-1);
  const highlightBreak = lastLine.lastIndexOf(' ') + 1;
  return <section className="hero wrap" aria-labelledby="hero-title" data-enter>
    <div className="hero-copy">
      <div className="availability"><span aria-hidden="true" />{hero.status}</div>
      <h1 id="hero-title">
        {hero.headline.slice(0, -1).map((line) => <span className="hero-line" key={line}>{line}{' '}</span>)}
        <span className="hero-line">{lastLine.slice(0, highlightBreak)}<span className="highlight">{lastLine.slice(highlightBreak)}</span></span>
      </h1>
      <p>{hero.intro}</p>
      <div className="hero-actions">
        <a className="button primary" href={links.work}>{labels.work} <Icon direction="down" /></a>
        <WhatsAppLink />
      </div>
    </div>
    <div className="hero-visual">
      <a className="hero-art" href={`#${willow.id}`} aria-label={hero.preview} onClick={resetFilter}>
        <div className="art-top" aria-hidden="true"><span>{site.role}</span><span>{site.location}</span></div>
        <div className="mock">
          <div className="mock-bar" aria-hidden="true"><i /><i /><i /></div>
          <img src={imageUrl(willow.image)} alt={willow.alt} width="1120" height="720" fetchPriority="high" />
        </div>
        <div className="art-bottom" aria-hidden="true">
          <span>{willow.name}</span><span className="art-link"><Icon /></span>
        </div>
      </a>
    </div>
  </section>;
}

function Industries() {
  const [paused, setPaused] = useState(false);
  return <div className="industries">
    <div className={paused ? 'industry-window is-paused' : 'industry-window'}>
      <div className="industry-track">
        {[0, 1].map((copy) => <ul key={copy} aria-hidden={copy === 1 || undefined}>
          {site.industries.map((industry) => <li key={industry}>{industry}<span aria-hidden="true">✦</span></li>)}
        </ul>)}
      </div>
    </div>
    <button className="marquee-toggle" type="button" onClick={() => setPaused(!paused)} aria-label={paused ? labels.play : labels.pause}>
      <Icon direction={paused ? 'play' : 'pause'} />
    </button>
  </div>;
}

function SectionHeading({ data, id }) {
  return <div className="section-heading" data-reveal>
    <div><p className="marker">{data.marker}</p><h2 id={id}>{data.title}</h2></div>
    {data.intro && <p className="section-intro">{data.intro}</p>}
  </div>;
}

function Project({ project, index }) {
  function follow(event) {
    if (event.pointerType === 'touch') return;
    const { left, top } = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - left}px`);
    event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - top}px`);
  }

  return <article className={`project project-${index % 4}`} id={project.id} onPointerMove={follow}>
    <div className="project-top">
      <span className="project-number" aria-hidden="true">{number(index)}</span>
      <span className="tag industry-tag">{project.category}</span>
    </div>
    <a className="project-image" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`${labels.live} — ${project.name} (opens in a new tab)`}>
      <img src={imageUrl(project.image)} alt={project.alt} width="1120" height="720" loading="lazy" decoding="async" />
    </a>
    <div className="project-details">
      <div>
        <h3>{project.name}</h3><p>{project.summary}</p>
        <ul className="tech-tags">{project.tech.map((tech) => <li className="tag" key={tech}>{tech}</li>)}</ul>
      </div>
      <a className="text-link live-link" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`${labels.live} — ${project.name} (opens in a new tab)`}>{labels.live} <Icon /></a>
    </div>
  </article>;
}

function Work({ category, setCategory }) {
  const { work } = site;
  const all = category === work.filters[0];
  const projects = work.projects.map((project, index) => ({ project, index })).filter(({ project }) => all || category === project.category);

  return <section className="section work" id="work" aria-labelledby="work-title">
    <div className="wrap">
      <SectionHeading data={work} id="work-title" />
      <div className="filters" role="group" aria-label={labels.filter}>
        {work.filters.map((filter) => <button type="button" key={filter} aria-pressed={category === filter} onClick={() => setCategory(filter)}>{filter}</button>)}
      </div>
      <div className={all ? 'projects' : 'projects filtered'} aria-live="polite">
        {projects.map(({ project, index }) => <Project key={project.id} project={project} index={index} />)}
        {!projects.length && <p className="empty">{labels.empty}</p>}
      </div>
    </div>
  </section>;
}

function Services() {
  const { services } = site;
  return <section className="section services" id="services" aria-labelledby="services-title">
    <div className="wrap">
      <SectionHeading data={services} id="services-title" />
      <div className="service-grid">
        {services.items.map((item) => <article key={item.name} className="service-card">
          <span className="service-icon"><Icon direction={item.icon} /></span>
          <h3>{item.name}</h3>
          <ul>{item.features.map((feature) => <li key={feature}><Icon direction="check" />{feature}</li>)}</ul>
          <a className="button quote-link" href={whatsappDraft(item.quote)} target="_blank" rel="noreferrer" aria-label={`${services.quoteLabel} — ${item.name}`}>{services.quoteLabel} <Icon /></a>
        </article>)}
      </div>
    </div>
  </section>;
}

function Process() {
  const { process } = site;
  return <section className="section process" aria-labelledby="process-title">
    <div className="wrap">
      <SectionHeading data={process} id="process-title" />
      <ol className="steps">
        {process.steps.map((step, index) => <li key={step.name}>
          <span className="step-number" aria-hidden="true">{number(index)}</span>
          <h3>{step.name}</h3><p>{step.description}</p>
        </li>)}
      </ol>
    </div>
  </section>;
}

function About() {
  const { about } = site;
  return <section className="section about" id="about" aria-labelledby="about-title">
    <div className="wrap about-grid">
      <div>
        <SectionHeading data={about} id="about-title" />
        <p className="bio">{about.bio}</p>
        <dl className="facts">{about.facts.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div>
      <div className="portrait"><img src={imageUrl(about.image)} alt={about.alt} width="760" height="820" loading="lazy" decoding="async" /></div>
    </div>
  </section>;
}

function Contact() {
  const { contact } = site;
  const mailto = `mailto:${site.email}`;

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    for (const field of [form.elements.name, form.elements.message]) {
      field.value = field.value.trim();
    }
    if (!form.reportValidity()) return;
    const message = contact.draft(form.elements.name.value, form.elements.message.value);
    window.open(whatsappDraft(message), '_blank', 'noopener,noreferrer');
  }

  return <section className="section contact" id="contact" aria-labelledby="contact-title">
    <div className="wrap contact-grid">
      <div>
        <p className="marker">{contact.marker}</p>
        <h2 id="contact-title" data-moment="word-highlight">{contact.title}</h2>
        <p className="contact-intro">{contact.intro}</p>
        <div className="contact-links"><WhatsAppLink className="button primary" /><a className="text-link" href={mailto}>{site.email} <Icon /></a></div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <label htmlFor="visitor-name">{contact.name}</label>
        <input id="visitor-name" name="name" autoComplete="name" maxLength="120" required />
        <label htmlFor="visitor-message">{contact.message}</label>
        <textarea id="visitor-message" name="message" rows="4" maxLength="1500" required />
        <button className="button" type="submit">{contact.submit} <Icon /></button>
      </form>
    </div>
  </section>;
}

function Footer() {
  return <footer className="footer">
    <div className="wrap footer-inner">
      <p>© {new Date().getFullYear()} {site.name} <span>· {site.location}</span></p>
      <a href={site.footer.creditsHref} className="credit" target="_blank" rel="noreferrer">{site.footer.credits}</a>
      <a className="text-link" href={links.home}>{labels.back} <Icon direction="up" /></a>
    </div>
  </footer>;
}

function App() {
  const [category, setCategory] = useState(site.work.filters[0]);
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.18 });
    document.querySelectorAll('[data-reveal], [data-moment]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return <>
    <Header />
    <main id="main" tabIndex={-1}>
      <Hero resetFilter={() => setCategory(site.work.filters[0])} />
      <Industries /><Work category={category} setCategory={setCategory} />
      <Services /><Process /><About /><Contact />
    </main>
    <Footer />
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
