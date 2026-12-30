const milestones = [
  { date: 'OCT 2023 — JUL 2026', title: 'Bachelor of Computer Applications', detail: 'Sri Venkateswara University · Built the foundations in programming, web development, and practical problem-solving.' },
  { date: '2026 — PRESENT', title: 'Master of Computer Applications', detail: 'Madanapalle Institute of Technology & Science · Expanding into advanced software development and an AI/ML-focused direction.' },
  { date: 'ONGOING PRACTICE', title: 'End-to-end application building', detail: 'Designing and developing personal web projects across React, APIs, databases, and responsive interfaces.' },
  { date: 'NEXT FRONTIER', title: 'Generative AI & AI agents', detail: 'Exploring how emerging AI capabilities can become responsible, useful software experiences.' },
]

export default function JourneySection() {
  return <section id="journey" className="section journey-section"><div className="container reveal"><div className="section-heading"><p className="eyebrow">04 — DEVELOPMENT JOURNEY</p><h2>Growing by <span>shipping.</span></h2></div><div className="timeline">{milestones.map((item) => <article key={item.title}><div className="timeline-date">{item.date}</div><div className="timeline-marker" /><div><h3>{item.title}</h3><p>{item.detail}</p></div></article>)}</div></div></section>
}
