import { useState, useEffect } from 'react';
import { SECTIONS } from '../utils/constants';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function scrollTo(id: string) {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  const labelMap: Record<string, string> = {
    hero: 'Home',
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    certifications: 'Certs',
    contact: 'Contact',
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-inner">
        <button className="logo" onClick={() => scrollTo('hero')}>
          <span className="logo-bracket">&lt;</span>
          <span className="logo-text">janderik</span>
          <span className="logo-bracket">/&gt;</span>
          <span className="logo-cursor">_</span>
        </button>
        <button className="menu-btn" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          <span className={`menu-bar ${open ? 'open' : ''}`} />
        </button>
        <nav className={`nav ${open ? 'open' : ''}`}>
          {SECTIONS.map((s) => (
            <button key={s} className="nav-link" onClick={() => scrollTo(s)}>
              {labelMap[s] || s}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
