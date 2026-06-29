export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-quote">
          <span className="quote-mark">&ldquo;</span>
          In God we trust, all others we monitor
          <span className="quote-mark">&rdquo;</span>
        </p>
        <div className="footer-divider">
          <span className="divider-line" />
          <span className="divider-char">◆</span>
          <span className="divider-line" />
        </div>
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Jandérik Marins &mdash; Secured with &lt;/&gt;
        </p>
      </div>
    </footer>
  );
}
