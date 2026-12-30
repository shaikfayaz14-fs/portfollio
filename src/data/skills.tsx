import {
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Cpu,
  Layers3,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

export type SkillGroup = {
  icon: LucideIcon
  title: string
  items: string[]
  emphasis?: boolean
}

export const skillGroups: SkillGroup[] = [
  { icon: Code2, title: 'Languages', items: ['Python', 'Java', 'JavaScript'], emphasis: true },
  { icon: Layers3, title: 'Frontend', items: ['React.js', 'Next.js', 'React Router', 'HTML', 'CSS', 'Bootstrap'] },
  { icon: Cpu, title: 'Backend', items: ['Django', 'FastAPI', 'Node.js', 'Express.js'] },
  { icon: Layers3, title: 'Databases', items: ['MySQL', 'MongoDB', 'PostgreSQL', 'SQL'] },
  { icon: BrainCircuit, title: 'AI / ML', items: ['Generative AI', 'Machine Learning', 'Deep Learning', 'Neural Networks', 'NLP', 'Prompt Engineering', 'AI Agents'] },
  { icon: Layers3, title: 'Data Analysis', items: ['NumPy', 'Pandas', 'Matplotlib'] },
  { icon: BriefcaseBusiness, title: 'Developer Tools', items: ['Git', 'GitHub', 'VS Code', 'Vite', 'Jupyter Notebook', 'Docker'] },
  { icon: Sparkles, title: 'AI Tools', items: ['ChatGPT', 'Claude', 'Gemini', 'GitHub Copilot', 'OpenAI Codex', 'Cursor', 'Perplexity AI', 'n8n'] },
  { icon: Code2, title: 'Engineering Practice', items: ['SDLC', 'Manual Testing', 'Debugging', 'Code Review', 'Coding Standards'] },
]

export const learning = ['Applied machine learning', 'Generative AI', 'AI agents', 'Responsible AI']
