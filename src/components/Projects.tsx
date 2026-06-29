import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-container">
        <h2 className="section-title">
          <span className="title-hash">#</span> projects<span className="title-cursor">_</span>
        </h2>
        <p className="section-subtitle">Open-source work &mdash; seven active repositories</p>
        <div className="projects-grid">
          {projects.map((p) => (
            <div key={p.title} className="project-card">
              <div className="project-header">
                <span className="project-icon">{p.icon}</span>
                <h3 className="project-title">{p.title}</h3>
              </div>
              <p className="project-desc">{p.description}</p>
              <div className="project-tags">
                {p.tech.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                <span className="project-link-icon">&gt;_</span>
                View on GitHub
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
