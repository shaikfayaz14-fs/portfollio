import { useMemo } from 'react'
import { ArrowDownRight, ExternalLink, Github } from 'lucide-react'
import { projects } from '../../data/projects'
import type { Project, ProjectCategory } from '../../types'
import ProjectVisual from '../ProjectVisual'

const filters: ProjectCategory[] = ['All Projects', 'Full Stack', 'Frontend', 'Backend', 'AI/ML']

type Props = {
  activeFilter: ProjectCategory
  onFilterChange: (filter: ProjectCategory) => void
  onProjectSelect: (project: Project) => void
}

export default function ProjectsSection({ activeFilter, onFilterChange, onProjectSelect }: Props) {
  const visibleProjects = useMemo(() => activeFilter === 'All Projects' ? projects : projects.filter((project) => project.categories.includes(activeFilter)), [activeFilter])

  return (
    <section id="work" className="section work-section">
      <div className="container reveal">
        <div className="section-heading split-heading"><div><p className="eyebrow">02 — SELECTED WORK</p><h2>Real projects.<br /><span>Honest signals.</span></h2></div><p>Each project links directly to its public source. Descriptions reflect repository code and documentation — no imagined demos or inflated claims.</p></div>
        <div className="filters" role="tablist" aria-label="Filter projects">
          {filters.map((filter) => <button key={filter} role="tab" aria-selected={activeFilter === filter} className={activeFilter === filter ? 'active' : ''} onClick={() => onFilterChange(filter)}>{filter}</button>)}
        </div>
        <div className="project-grid">
          {visibleProjects.length ? visibleProjects.map((project, index) => (
            <article className={`project-card ${project.accent}`} key={project.name}>
              <ProjectVisual type={project.visual} />
              <div className="project-info">
                <div className="project-meta"><span>{String(index + 1).padStart(2, '0')}</span><span>{project.categories[0]}</span></div>
                <h3>{project.name}</h3><p>{project.description}</p>
                <div className="tech-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                <div className="project-actions"><button onClick={() => onProjectSelect(project)}>View details <ArrowDownRight size={17} /></button><a href={project.repository} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} repository`}><Github size={18} /></a>{project.live && <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live demo`}><ExternalLink size={18} /></a>}</div>
              </div>
            </article>
          )) : <p className="empty-projects">No AI/ML project is publicly documented yet. The AI section reflects areas currently being explored.</p>}
        </div>
      </div>
    </section>
  )
}
