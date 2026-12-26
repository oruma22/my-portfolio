export function Hero() {
  return (
    <header className="hero container" id="top">
      <div className="hero-copy">
        <p className="kicker"><span className="signal" /> BACKEND DEVELOPMENT &amp; AI AUTOMATION</p>
        <h1>Building systems<br/>that <em>work better.</em></h1>
        <p className="hero-description">I&apos;m Lemuel Oruma. A physics graduate and developer building dependable APIs, practical automation workflows, and AI-powered applications.</p>
        <div className="hero-actions"><a className="button primary" href="#work">Explore my work <span aria-hidden="true">↓</span></a><a className="button secondary" href="https://github.com/oruma22" target="_blank" rel="noopener noreferrer">View GitHub <span aria-hidden="true">↗</span></a></div>
        <div className="hero-meta"><span>Based in Nigeria</span><span>Open to building and collaborating</span></div>
      </div>
      <div className="hero-visual" aria-label="Conceptual system flow: a trigger starts backend processing, AI-assisted automation, and an output.">
        <div className="visual-top"><span>System architecture</span><span className="visual-status"><span className="signal" /> Workflow</span></div>
        <div className="flow">
          <div className="flow-node trigger"><div className="flow-icon">⌁</div><div><strong>Trigger</strong><small>API request / event</small></div><span className="node-mark">01</span></div>
          <div className="flow-connector"><span /></div>
          <div className="flow-node engine"><div className="flow-icon">⌘</div><div><strong>Process</strong><small>Backend &amp; AI logic</small></div><span className="node-mark">02</span></div>
          <div className="flow-connector split"><span /></div>
          <div className="flow-split"><div className="flow-node compact"><div className="flow-icon">≋</div><div><strong>Data</strong><small>Store &amp; retrieve</small></div></div><div className="flow-node compact"><div className="flow-icon">✓</div><div><strong>Action</strong><small>Deliver output</small></div></div></div>
        </div>
        <div className="visual-bottom"><span>Reliable inputs.</span><span>Useful outputs.</span></div>
      </div>
    </header>
  );
}
