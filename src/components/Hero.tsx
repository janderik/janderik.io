import { useEffect, useState, useMemo } from 'react';
import MatrixRain from './MatrixRain';

const fullName = 'Jandérik Marins';
const taglines = [
  'Cybersecurity Professional',
  'DFIR Analyst',
  'Data Forensics',
  'Threat Hunter',
  'Offensive Security',
];

export default function Hero() {
  const [nameIdx, setNameIdx] = useState(0);
  const [tagIdx, setTagIdx] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    if (nameIdx < fullName.length) {
      const t = setTimeout(() => setNameIdx((i) => i + 1), 80);
      return () => clearTimeout(t);
    }
  }, [nameIdx]);

  useEffect(() => {
    if (nameIdx < fullName.length) return;
    const iv = setInterval(() => {
      setTagIdx((i) => (i + 1) % taglines.length);
    }, 2200);
    return () => clearInterval(iv);
  }, [nameIdx]);

  useEffect(() => {
    const iv = setInterval(() => setShowCursor((c) => !c), 530);
    return () => clearInterval(iv);
  }, []);

  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero">
      <MatrixRain />
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-badge">SYSTEM ONLINE</div>
        <h1 className="hero-title">
          {fullName.slice(0, nameIdx)}
          {nameIdx < fullName.length && showCursor && (
            <span className="hero-cursor" />
          )}
        </h1>
        {nameIdx >= fullName.length && (
          <div className="hero-tagline-wrapper">
            <span className="hero-tagline">{taglines[tagIdx]}</span>
            <span className="hero-cursor" />
          </div>
        )}
        <div className="hero-actions">
          <button className="btn primary" onClick={scrollToAbout}>
            $ cd /about
          </button>
          <a href="#projects" className="btn secondary" onClick={(e) => {
            e.preventDefault();
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            $ ls ./projects
          </a>
        </div>
        <div className="hero-status">
          <span className="status-dot" />
          <span className="status-text">All systems operational — Ready for engagement</span>
        </div>
      </div>
    </section>
  );
}
