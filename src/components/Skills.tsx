import { useState } from 'react';
import { SKILLS } from '../utils/constants';

export default function Skills() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="skills" className="section skills-section">
      <div className="section-container">
        <h2 className="section-title">
          <span className="title-hash">#</span> skills<span className="title-cursor">_</span>
        </h2>
        <p className="section-subtitle">Toolkit &mdash; weapons of choice</p>
        <div className="skills-grid">
          {SKILLS.map((s, i) => (
            <div
              key={s.name}
              className={`skill-card ${active === i ? 'active' : ''}`}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onClick={() => setActive(active === i ? null : i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setActive(active === i ? null : i); }}
            >
              <span className="skill-icon">{s.icon}</span>
              <span className="skill-name">{s.name}</span>
              {active === i && <span className="skill-desc">{s.desc}</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
