"use client";
import { useState } from "react";
import { projects, type Category } from "../data/projects";
import { ProjectCard } from "./ProjectCard";

const filters: ("All projects" | Category)[] = ["All projects", "Backend", "Automation", "AI Applications"];

export function Projects() {
  const [filter, setFilter] = useState<typeof filters[number]>("All projects");
  const visible = filter === "All projects" ? projects : projects.filter(project=>project.category===filter);
  return (
    <section className="section container" id="work">
      <div className="section-head"><div><p className="kicker">SELECTED WORK</p><h2>Ideas into systems.</h2></div><p>Personal projects that explore practical applications of software engineering and AI.</p></div>
      <div className="filters" role="group" aria-label="Filter projects">{filters.map(item=><button key={item} type="button" aria-pressed={item===filter} onClick={()=>setFilter(item)}>{item}</button>)}</div>
      <div className="project-grid" aria-live="polite">{visible.map(project=><ProjectCard key={project.title} project={project}/>)}</div>
    </section>
  );
}
