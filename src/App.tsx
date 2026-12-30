import { useState } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import AboutSection from './components/sections/AboutSection'
import ProjectsSection from './components/sections/ProjectsSection'
import SkillsSection from './components/sections/SkillsSection'
import JourneySection from './components/sections/JourneySection'
import CredentialsSection from './components/sections/CredentialsSection'
import GithubSection from './components/sections/GithubSection'
import ContactSection from './components/sections/ContactSection'
import Footer from './components/Footer'
import ProjectModal from './components/ProjectModal'
import { usePortfolioUi } from './hooks/usePortfolioUi'
import { useGithubData } from './hooks/useGithubData'
import type { Project, ProjectCategory } from './types'

function App() {
  const { theme, menuOpen, setMenuOpen, typedTitle, goTo, toggleTheme } = usePortfolioUi()
  const github = useGithubData()
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All Projects')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <div className="site-shell">
      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor-glow" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />
      <Navigation
        theme={theme}
        menuOpen={menuOpen}
        onNavigate={goTo}
        onToggleTheme={toggleTheme}
        onToggleMenu={() => setMenuOpen((open) => !open)}
      />
      <main id="top">
        <Hero typedTitle={typedTitle} onNavigate={goTo} />
        <AboutSection />
        <ProjectsSection activeFilter={activeFilter} onFilterChange={setActiveFilter} onProjectSelect={setSelectedProject} />
        <SkillsSection />
        <JourneySection />
        <CredentialsSection />
        <GithubSection data={github} />
        <ContactSection />
      </main>
      <Footer />
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </div>
  )
}

export default App
