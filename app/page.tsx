import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { Projects } from "../components/Projects";
import { About } from "../components/About";
import { SkillBadge } from "../components/SkillBadge";
import { Footer } from "../components/Footer";
import { skillGroups } from "../data/skills";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar/>
      <main id="main">
        <Hero/>
        <Projects/>
        <About/>
        <section className="section container" id="stack">
          <div className="section-head"><div><p className="kicker">TECHNICAL TOOLKIT</p><h2>My stack.</h2></div><p>Technologies I use and continue to develop through hands-on projects.</p></div>
          <div className="skill-grid">{skillGroups.map(group=><article key={group.title} className="skill-card"><h3>{group.title}</h3><p>{group.description}</p><div className="skill-list">{group.skills.map(skill=><SkillBadge key={skill} skill={skill}/>)}</div></article>)}</div>
        </section>
      </main>
      <Footer/>
    </>
  );
}
