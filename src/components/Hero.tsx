import { ArrowDownRight, ArrowUpRight, Code2, Download, Github, Linkedin, Sparkles } from 'lucide-react'
import { GITHUB, LINKEDIN, RESUME_PATH } from '../data/site'

export default function Hero({ typedTitle, onNavigate }: { typedTitle: string; onNavigate: (id: string) => void }) {
  return (
    <section className="hero container">
      <div className="hero-copy">
        <div className="eyebrow"><span className="live-dot" /> Available for meaningful conversations</div>
        <p className="hero-kicker">AI / ML · FULL STACK ·</p>
        <h1>Hi, I’m<br /><span>Shaik Fayaz.</span></h1>
        <div className="typed-line" aria-live="polite"><span className="prompt">// </span>{typedTitle}<span className="caret">_</span></div>
        <p className="hero-statement">Turning Ideas Into <em>Intelligent</em> Digital Solutions.</p>
        <p className="hero-description">I’m an MCA student and developer passionate about Artificial Intelligence, Machine Learning, and Full Stack Development. I enjoy building practical applications, exploring emerging technologies, and solving real-world problems through code.</p>
        <div className="hero-ctas">
          <a className="button button-primary" href={RESUME_PATH} download><Download size={18} /> Download resume</a>
          <button className="button button-secondary" onClick={() => onNavigate('work')}>Explore projects <ArrowDownRight size={18} /></button>
        </div>
        <div className="social-row">
          <a href={GITHUB} target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={14} /></a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} /></a>
        </div>
      </div>
      <div className="hero-art" aria-label="Abstract developer workspace illustration">
        <div className="art-caption"><span>01 / MINDSET</span><span>Curious by design</span></div>
        <div className="orb orb-one" /><div className="orb orb-two" /><div className="grid-plane" />
        <div className="orbit orbit-a"><i /></div><div className="orbit orbit-b"><i /></div>
        <div className="identity-card glass-card">
          <div className="card-top"><span className="chip">SF</span><span className="signal"><i /> building</span></div>
          <div className="code-face"><span>const</span> intent = <em>build</em>;<br /><span>let</span> curiosity = <em>infinite</em>;</div>
          <div className="card-bottom"><div><b>02</b><small>disciplines</small></div><div><b>AI</b><small>in progress</small></div></div>
        </div>
        <div className="floating-tag tag-one"><Sparkles size={15} /> Machine learning</div>
        <div className="floating-tag tag-two"><Code2 size={15} /> Full stack</div>
        <div className="art-index">MCA ‘28 <span>·</span> BUILD / LEARN / REPEAT</div>
      </div>
    </section>
  )
}
