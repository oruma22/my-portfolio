export function Navbar() {
  return (
    <nav className="nav container" aria-label="Main navigation">
      <a href="#top" className="wordmark" aria-label="Lemuel Oruma, home"><span className="monogram">lo<span>.</span></span><span>Lemuel Oruma</span></a>
      <div className="nav-links">
        <a href="#work">Work</a><a href="#about">About</a><a href="#stack">Stack</a>
      </div>
      <a className="nav-contact" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
    </nav>
  );
}
