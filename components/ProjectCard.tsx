import type { Project } from "../data/projects";

function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  return (
    <div className={"project-visual " + kind} aria-hidden="true">
      {kind === "streak" && <div className="mini-window auto-window"><div className="mini-top"><span className="mini-brand">AUTO<span>.</span></span><span>Dashboard</span></div><div className="mini-content"><div className="mini-overline">TODAY&apos;S CHALLENGE</div><div className="mini-heading">Build. Learn. Repeat.</div><div className="mini-cards"><div><small>Daily challenge</small><strong>Build a webhook</strong></div><div><small>Proof of work</small><strong>Submit workflow</strong></div></div><div className="mini-calendar">{Array.from({length:14},(_,i)=><span key={i} className={i<9?"complete":""}/>)}</div><div className="mini-caption">Activity tracker illustration</div></div></div>}
      {kind === "recipe" && <div className="mini-window api-window"><div className="mini-top"><span className="mini-brand">recipe / api</span><span>REST endpoints</span></div><div className="mini-content api-content"><div><span className="http get">GET</span><code>/api/recipes/get</code></div><div><span className="http post">POST</span><code>/api/recipes/create</code></div><div><span className="http put">PUT</span><code>/api/recipes/update/:id</code></div><div><span className="http delete">DEL</span><code>/api/recipes/delete/:id</code></div><div className="api-foot">JWT auth · RBAC · MongoDB</div></div></div>}
      {kind === "grace" && <div className="mini-window grace-window"><div className="mini-top"><span className="mini-brand">Grace Worship Centre</span><span>Prototype</span></div><div className="grace-content"><div className="grace-glow"/><div className="grace-copy"><span>WELCOME</span><strong>Faith.<br/>Community.</strong><small>AI-assisted information</small></div><div className="grace-message"><span>✧</span><div><strong>Gemini integration</strong><small>Helpful content</small></div></div></div></div>}
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <ProjectVisual kind={project.visual}/>
      <div className="project-body">
        <div className="project-meta"><span>{project.category}</span><span>{project.stage}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tech-list">{project.tech.map(tech=><span key={tech}>{tech}</span>)}</div>
        <details className="case-details"><summary>Project breakdown <span aria-hidden="true">+</span></summary><div className="case-inner"><h4>Problem</h4><p>{project.problem}</p><h4>Approach</h4><p>{project.approach}</p><h4>Key features</h4><ul>{project.highlights.map(item=><li key={item}>{item}</li>)}</ul></div></details>
        <div className="project-links"><a href={project.github} target="_blank" rel="noopener noreferrer">Source code <span aria-hidden="true">↗</span></a>{project.docs&&<a href={project.docs} target="_blank" rel="noopener noreferrer">Documentation <span aria-hidden="true">↗</span></a>}</div>
      </div>
    </article>
  );
}
