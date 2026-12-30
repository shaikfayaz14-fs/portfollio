import { Award, CheckCircle2 } from 'lucide-react'

const credentials = [
  { issuer: 'GOOGLE / COURSERA · MAY 2026', title: 'Google AI Essentials', detail: 'Credential ID: XQFIN712Z2UG' },
  { issuer: 'IBM SKILLSBUILD', title: 'AI Fundamentals', detail: 'A foundational programme in artificial intelligence concepts.' },
  { issuer: 'IBM SKILLSBUILD · JUN 2026', title: 'Make Agentic AI Work For You', detail: 'Learning centred on agentic AI applications.' },
]

export default function CredentialsSection() {
  return (
    <section className="section certificate-section container reveal">
      <div className="section-heading split-heading"><div><p className="eyebrow">05 — CREDENTIALS & MILESTONES</p><h2>Learning with <span>intent.</span></h2></div><p>Credentials transcribed from the supplied resume. The Google credential ID is shown as listed; public verification URLs were not provided.</p></div>
      <div className="certificate-grid">{credentials.map((credential) => <article key={credential.title}><div className="certificate-icon"><Award /></div><span>{credential.issuer}</span><h3>{credential.title}</h3><p>{credential.detail}</p></article>)}</div>
      <div className="achievement-strip"><span><CheckCircle2 /> Built and deployed three end-to-end web applications</span><span><CheckCircle2 /> 92% in 10th Standard board examinations</span></div>
    </section>
  )
}
