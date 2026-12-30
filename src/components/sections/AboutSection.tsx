import { ArrowUpRight, BookOpen, BrainCircuit, Code2, GraduationCap } from 'lucide-react'
import { LINKEDIN } from '../../data/site'

export default function AboutSection() {
  return (
    <section id="about" className="section about-section container reveal">
      <div className="section-heading"><p className="eyebrow">01 — ABOUT</p><h2>A practical builder<br />with an <span>AI horizon.</span></h2></div>
      <div className="about-content">
        <div className="about-lead"><p>I’m shaping a foundation across Python, Java, modern web technologies, and data-driven thinking — with a focus on work that is useful, thoughtful, and built to last.</p><a className="text-link" href={LINKEDIN} target="_blank" rel="noreferrer">More of my story <ArrowUpRight size={16} /></a></div>
        <div className="about-details"><p>Currently pursuing an <b>MCA at Madanapalle Institute of Technology & Science</b>, I bring a BCA background from Sri Venkateswara University and hands-on practice building end-to-end applications.</p><p>I’m especially interested in generative AI, AI agents, and the intersection of strong product experiences with reliable engineering. I learn by making, testing, and iterating.</p></div>
      </div>
      <div className="fact-grid">
        <div><GraduationCap /><span>Now studying</span><b>MCA · 2026–present</b></div>
        <div><BookOpen /><span>Academic foundation</span><b>BCA · 2023–2026</b></div>
        <div><BrainCircuit /><span>Exploring deeply</span><b>AI agents & GenAI</b></div>
        <div><Code2 /><span>Building with</span><b>Python & Java</b></div>
      </div>
    </section>
  )
}
