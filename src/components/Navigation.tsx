import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { NAV_ITEMS, RESUME_PATH } from '../data/site'

type Props = {
  theme: 'dark' | 'light'
  menuOpen: boolean
  onNavigate: (id: string) => void
  onToggleTheme: () => void
  onToggleMenu: () => void
}

export default function Navigation({ theme, menuOpen, onNavigate, onToggleTheme, onToggleMenu }: Props) {
  return (
    <nav className="nav-wrap" aria-label="Main navigation">
      <div className="nav container">
        <button className="brand" onClick={() => onNavigate('top')} aria-label="Back to top">
          <span>SF</span><b>Shaik Fayaz</b>
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <button key={item} onClick={() => onNavigate(item.toLowerCase())}>{item}</button>
          ))}
          <a href={RESUME_PATH} download><Download size={15} /> Resume</a>
        </div>
        <div className="nav-actions">
          <button className="icon-button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="menu-button" onClick={onToggleMenu} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </nav>
  )
}
