export function Footer() {
  return (
    <footer className="container footer" id="contact">
      <div className="contact-panel"><div><p className="kicker">LET&apos;S CONNECT</p><h2>Have something<br/>worth building?</h2><p>Explore my work, follow my projects or connect with me on GitHub.</p></div><a className="button primary" href="https://github.com/oruma22" target="_blank" rel="noopener noreferrer">Find me on GitHub <span aria-hidden="true">↗</span></a></div>
      <div className="footer-bottom"><a href="#top" className="wordmark"><span className="monogram">lo<span>.</span></span> Lemuel Oruma</a><p>© {new Date().getFullYear()} Lemuel Oruma</p><a href="#top">Back to top ↑</a></div>
    </footer>
  );
}
