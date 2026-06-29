import { CERTIFICATIONS } from '../utils/constants';

export default function Certifications() {
  return (
    <section id="certifications" className="section certs-section">
      <div className="section-container">
        <h2 className="section-title">
          <span className="title-hash">#</span> certifications<span className="title-cursor">_</span>
        </h2>
        <p className="section-subtitle">Credentials &mdash; validated expertise</p>
        <div className="certs-grid">
          {CERTIFICATIONS.map((c) => (
            <div key={c.title} className="cert-card" style={{ '--accent': c.color } as React.CSSProperties}>
              <div className="cert-badge">
                <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke={c.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <h3 className="cert-title">{c.title}</h3>
              <p className="cert-issuer">{c.issuer}</p>
              <span className={`cert-status ${c.status}`}>
                {c.status === 'in-progress' ? 'In Progress' : `Issued ${c.date}`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
