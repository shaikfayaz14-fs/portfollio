import { useEffect } from 'react'
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react'
import type { Project } from '../types'
import ProjectVisual from './ProjectVisual'

type Props = { project: Project; onClose: () => void }

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKeyDown)
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.classList.remove('modal-open')
    }
  }, [onClose])

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-label={`${project.name} details`} onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close project details"><X /></button>
        <ProjectVisual type={project.visual} />
        <div className="modal-copy"><p className="eyebrow">PROJECT OVERVIEW</p><h2>{project.name}</h2><p>{project.description}</p><h4>Verified highlights</h4><ul>{project.features.map((feature) => <li key={feature}><CheckCircle2 size={16} />{feature}</li>)}</ul>{project.note && <p className="project-note">{project.note}</p>}<div className="modal-actions"><a className="button button-primary" href={project.repository} target="_blank" rel="noreferrer"><Github size={17} /> View source</a>{project.live && <a className="button button-secondary" href={project.live} target="_blank" rel="noreferrer">Live demo <ExternalLink size={17} /></a>}</div></div>
      </section>
    </div>
  )
}
