import { learning, skillGroups } from '../../data/skills'

export default function SkillsSection() {
  return (
    <section id="skills" className="section skills-section container reveal">
      <div className="section-heading split-heading"><div><p className="eyebrow">03 — TOOLKIT</p><h2>Depth where it matters.<br /><span>Curiosity everywhere.</span></h2></div><p>Core skills are the technologies I actively use or have documented in projects. The learning queue reflects areas I’m intentionally developing — not a claim of mastery.</p></div>
      <div className="skill-grid">{skillGroups.map((group) => { const Icon = group.icon; return <article className={`skill-card ${group.emphasis ? 'emphasis' : ''}`} key={group.title}><div className="skill-icon"><Icon /></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></article> })}</div>
      <div className="learning-panel"><div><p className="eyebrow">LEARNING QUEUE</p><h3>Skills I’m actively developing</h3></div><div>{learning.map((item) => <span key={item}>{item}</span>)}</div></div>
    </section>
  )
}
