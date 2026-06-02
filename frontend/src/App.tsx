import { useState, useEffect, useCallback } from 'react';
import ContactForm from './components/ContactForm';
import InfoCard from './components/InfoCard';
import { CONTENT } from './data/landingContent';
import type { StackItem } from './data/landingContent';
import userpick from './assets/userpick.jpeg';

const C = CONTENT;

/* ---- Project Card Illustrations (abstract SVG + gradient) ---- */

function ProjectIllustration({ id }: { id: string }) {
  if (id === 'case-mobile') {
    return (
      <div className="case-illustration case-illustration--media">
        <svg viewBox="0 0 120 120" fill="none">
          <rect x="38" y="10" width="44" height="100" rx="8" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
          <rect x="44" y="24" width="32" height="72" rx="4" stroke="currentColor" strokeWidth="1" opacity="0.35" />
          <line x1="48" y1="38" x2="72" y2="38" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          <line x1="48" y1="48" x2="68" y2="48" stroke="currentColor" strokeWidth="1" opacity="0.25" />
          <line x1="48" y1="58" x2="64" y2="58" stroke="currentColor" strokeWidth="1" opacity="0.2" />
          <rect x="48" y="70" width="24" height="14" rx="3" stroke="currentColor" strokeWidth="1" opacity="0.4" />
          <circle cx="54" cy="77" r="1.5" fill="currentColor" opacity="0.5" />
        </svg>
      </div>
    );
  }
  if (id === 'case-web') {
    return (
      <div className="case-illustration case-illustration--api">
        <svg viewBox="0 0 120 120" fill="none">
          <rect x="15" y="15" width="90" height="75" rx="8" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
          <line x1="15" y1="32" x2="105" y2="32" stroke="currentColor" strokeWidth="1" opacity="0.35" />
          <circle cx="25" cy="23" r="3" stroke="currentColor" strokeWidth="1" opacity="0.4" />
          <circle cx="35" cy="23" r="3" stroke="currentColor" strokeWidth="1" opacity="0.4" />
          <circle cx="45" cy="23" r="3" stroke="currentColor" strokeWidth="1" opacity="0.4" />
          <rect x="25" y="45" width="30" height="12" rx="3" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          <rect x="60" y="45" width="35" height="12" rx="3" stroke="currentColor" strokeWidth="1" opacity="0.25" />
          <rect x="25" y="65" width="25" height="12" rx="3" stroke="currentColor" strokeWidth="1" opacity="0.25" />
          <rect x="55" y="65" width="40" height="12" rx="3" stroke="currentColor" strokeWidth="1" opacity="0.2" />
          <line x1="25" y1="98" x2="60" y2="98" stroke="currentColor" strokeWidth="1.5" opacity="0.3" strokeLinecap="round" />
          <line x1="65" y1="98" x2="95" y2="98" stroke="currentColor" strokeWidth="1.5" opacity="0.2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }
  return (
    <div className="case-illustration case-illustration--ar">
      <svg viewBox="0 0 120 120" fill="none">
        <rect x="35" y="8" width="50" height="40" rx="6" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
        <line x1="42" y1="20" x2="78" y2="20" stroke="currentColor" strokeWidth="1" opacity="0.3" />
        <line x1="42" y1="30" x2="70" y2="30" stroke="currentColor" strokeWidth="1" opacity="0.25" />
        <line x1="42" y1="40" x2="74" y2="40" stroke="currentColor" strokeWidth="1" opacity="0.2" />
        <rect x="35" y="58" width="50" height="40" rx="6" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
        <line x1="42" y1="70" x2="78" y2="70" stroke="currentColor" strokeWidth="1" opacity="0.3" />
        <line x1="42" y1="80" x2="66" y2="80" stroke="currentColor" strokeWidth="1" opacity="0.25" />
        <line x1="42" y1="90" x2="72" y2="90" stroke="currentColor" strokeWidth="1" opacity="0.2" />
        <path d="M60 48 L60 58" stroke="currentColor" strokeWidth="1.5" opacity="0.5" strokeLinecap="round" />
        <circle cx="60" cy="52" r="2.5" fill="currentColor" opacity="0.5" />
      </svg>
    </div>
  );
}

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

function getStackIconVariant(id: string): 'cyan' | 'purple' | 'default' {
  if (id === 'stack-rn') return 'cyan';
  if (id === 'stack-ts') return 'purple';
  return 'default';
}

function getWorkflowDotClass(step: string): string {
  if (step === '01' || step === '04') return 'workflow-dot--gradient';
  if (step === '02') return 'workflow-dot--light';
  return 'workflow-dot--purple';
}

/* ---- Inline SVG Icons ---- */

function StackIcon({ icon }: { icon: StackItem['icon'] }) {
  if (icon === 'smartphone') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    );
  }
  if (icon === 'code') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5z" />
      <path d="M18 14l.7 2.3L21 17l-2.3.7L18 20l-.7-2.3L15 17l2.3-.7z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="hero-skill-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg className="header-menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg className="header-menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function TerminalIcon() {
  return (
    <svg className="header-brand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleNav = useCallback((id: string) => {
    setMenuOpen(false);
    scrollTo(id);
  }, []);

  return (
    <div className="app">
      {/* ---- HEADER ---- */}
      <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
        <div className="header-inner">
          <button className="header-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <TerminalIcon />
            <span className="header-brand-text">{C.brand.name}</span>
          </button>

          <nav className="header-nav">
            <button className="header-nav-link" onClick={() => handleNav('stack')}>
              {C.nav.stack}
            </button>
            <button className="header-nav-link" onClick={() => handleNav('workflow')}>
              {C.nav.howIWork}
            </button>
            <button className="header-nav-link" onClick={() => handleNav('cases')}>
              {C.nav.projects}
            </button>
            <button className="header-nav-link" onClick={() => handleNav('ai')}>
              {C.nav.aiApproach}
            </button>
            <button className="header-nav-cta" onClick={() => handleNav('contact')}>
              {C.nav.contactMe}
            </button>
          </nav>

          <button className="header-menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label={C.nav.toggleMenu}>
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      {/* ---- MOBILE MENU ---- */}
      <div className={`mobile-menu-overlay${menuOpen ? '' : ' mobile-menu-overlay--hidden'}`}>
        <button className="mobile-menu-link" onClick={() => handleNav('stack')}>
          {C.nav.techStack}
        </button>
        <button className="mobile-menu-link" onClick={() => handleNav('workflow')}>
          {C.nav.howIWork}
        </button>
        <button className="mobile-menu-link" onClick={() => handleNav('cases')}>
          {C.nav.featuredProjects}
        </button>
        <button className="mobile-menu-link" onClick={() => handleNav('ai')}>
          {C.nav.aiApproach}
        </button>
        <button className="btn btn--primary mobile-menu-cta" onClick={() => handleNav('contact')}>
          {C.nav.contactMe} <ArrowIcon />
        </button>
      </div>

      {/* ---- MAIN ---- */}
      <main className="main">
        {/* ---- HERO ---- */}
        <section id="hero" className="section hero">
          <div className="hero-glow" />
          <div className="hero-content">
            <h1 className="hero-title">
              {C.hero.title}
              <span className="gradient-text">{C.hero.titleHighlight}</span>
              {C.hero.titleSuffix}
            </h1>
            <p className="hero-subtitle">{C.hero.subtitle}</p>

            <div className="hero-actions">
              <button className="btn btn--primary" onClick={() => handleNav('contact')}>
                {C.hero.ctaPrimary} <ArrowIcon />
              </button>
              <button className="btn btn--outline" onClick={() => handleNav('cases')}>
                {C.hero.ctaOutline}
              </button>
            </div>

            <InfoCard className="hero-card">
              <div className="hero-status">
                <img src={userpick} alt="Evgen Magger" className="hero-avatar" />
                <span className="hero-status-dot" />
                <span className="hero-status-text">{C.hero.availability}</span>
              </div>
              <div className="hero-skills">
                {C.hero.badges.map((badge) => (
                  <div key={badge} className="hero-skill">
                    <CheckIcon />
                    <span>{badge}</span>
                  </div>
                ))}
              </div>
            </InfoCard>
          </div>
        </section>

        {/* ---- STACK ---- */}
        <section id="stack" className="section">
          <div className="section-header">
            <h2 className="section-title">
              {C.stack.title}<span className="gradient-text">{C.stack.titleHighlight}</span>
            </h2>
            <p className="section-sub">{C.stack.subtitle}</p>
          </div>
          <div className="stack-grid">
            {C.stack.cards.map((item) => {
              const iconVariant = getStackIconVariant(item.id);
              const variantProp = iconVariant === 'default' ? undefined : `accent-${iconVariant}` as 'accent-cyan' | 'accent-purple';
              return (
                <InfoCard key={item.id} variant={variantProp} className="stack-item">
                  <div className={`stack-item-icon stack-item-icon--${iconVariant}`}>
                    <StackIcon icon={item.icon} />
                  </div>
                  <div>
                    <h3 className="stack-item-title">{item.title}</h3>
                    <p className="stack-item-desc">{item.description}</p>
                  </div>
                </InfoCard>
              );
            })}
          </div>
        </section>

        {/* ---- HOW I WORK ---- */}
        <section id="workflow" className="section">
          <div className="section-header">
            <h2 className="section-title">{C.howIWork.title}</h2>
            <p className="section-sub">{C.howIWork.subtitle}</p>
          </div>
          <div className="workflow-timeline">
            {C.howIWork.steps.map((step) => (
              <div key={step.step} className="workflow-step">
                <div className={`workflow-dot ${getWorkflowDotClass(step.step)}`} />
                <div className="workflow-step-title">{step.step}. {step.title}</div>
                <p className="workflow-step-desc">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---- PROJECTS / CASES ---- */}
        <section id="cases" className="section">
          <div className="section-header">
            <h2 className="section-title">{C.projects.title}</h2>
            <p className="section-sub">{C.projects.subtitle}</p>
          </div>
          <div className="cases-grid">
            {C.projects.items.map((c) => (
              <div key={c.id} className="case-card">
                {c.image ? (
                  <div className="case-image-area">
                    <img
                      src={c.image}
                      alt={c.imageAlt ?? c.title}
                      className="case-image"
                    />
                    <div className="case-image-overlay" />
                  </div>
                ) : (
                  <ProjectIllustration id={c.id} />
                )}
                <div className="case-card-body">
                  <div className="case-card-tags">
                    {c.tags.map((tag) => (
                      <span key={tag} className="case-card-tag">{tag}</span>
                    ))}
                  </div>
                  <h3 className="case-card-title">{c.title}</h3>
                  <p className="case-card-desc">{c.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---- AI APPROACH ---- */}
        <section id="ai" className="section">
          <div className="section-header">
            <h2 className="section-title">
              {C.aiApproach.title}<span className="gradient-text">{C.aiApproach.titleHighlight}</span>
            </h2>
            <p className="section-sub">{C.aiApproach.subtitle}</p>
          </div>
          <div className="ai-grid">
            {C.aiApproach.cards.map((card) => (
              <InfoCard key={card.number} className="ai-card">
                <div className="ai-card-num">{card.number}</div>
                <h3 className="ai-card-title">{card.title}</h3>
                <p className="ai-card-desc">{card.description}</p>
              </InfoCard>
            ))}
          </div>
        </section>

        {/* ---- CONTACTS ---- */}
        <section id="contacts" className="section">
          <div className="section-header">
            <h2 className="section-title">{C.contacts.title}</h2>
            <p className="section-sub">{C.contacts.subtitle}</p>
          </div>
          <div className="contacts-grid">
            {C.contacts.links.map((link) => (
              <a key={link.label} href={link.url} className="contact-link">
                {link.label}
              </a>
            ))}
          </div>
        </section>

        {/* ---- CONTACT FORM ---- */}
        <ContactForm />
      </main>

      {/* ---- FOOTER ---- */}
      <footer className="footer">
        <div className="footer-inner">
          <div>
            <span className="footer-brand">{C.brand.name}</span>
            <p className="footer-copy">{C.footer.copyright}</p>
          </div>
          <div className="footer-links">
            {C.footer.links.map((link) => (
              <a key={link.label} href={link.url} className="footer-link">{link.label}</a>
            ))}
          </div>
          <div className="footer-tech">
            <span className="footer-tech-text">{C.footer.techFootnote}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
