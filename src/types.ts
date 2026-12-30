export type ProjectCategory = 'All Projects' | 'Full Stack' | 'Frontend' | 'Backend' | 'AI/ML'

export type Project = {
  name: string
  repository: string
  description: string
  stack: string[]
  categories: Exclude<ProjectCategory, 'All Projects'>[]
  features: string[]
  accent: string
  visual: 'rental' | 'inventory' | 'commerce' | 'blog' | 'portfolio'
  live?: string
  note?: string
}

export type GitHubRepository = {
  name: string
  updated_at: string
  language: string | null
  html_url: string
  fork: boolean
}

export type GitHubStatus = 'loading' | 'ready' | 'error'
