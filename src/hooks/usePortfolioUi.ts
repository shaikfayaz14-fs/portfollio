import { useCallback, useEffect, useState } from 'react'
import { ROTATING_TITLES } from '../data/site'

export function usePortfolioUi() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [titleIndex, setTitleIndex] = useState(0)
  const [typedTitle, setTypedTitle] = useState('')

  useEffect(() => {
    const title = ROTATING_TITLES[titleIndex]
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedTitle(title)
      return
    }

    let cursor = 0
    let typeTimer = 0
    let nextTitleTimer = 0
    setTypedTitle('')
    typeTimer = window.setInterval(() => {
      cursor += 1
      setTypedTitle(title.slice(0, cursor))
      if (cursor >= title.length) {
        window.clearInterval(typeTimer)
        nextTitleTimer = window.setTimeout(() => {
          setTitleIndex((current) => (current + 1) % ROTATING_TITLES.length)
        }, 1700)
      }
    }, 58)

    return () => {
      window.clearInterval(typeTimer)
      window.clearTimeout(nextTitleTimer)
    }
  }, [titleIndex])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const moveCursor = (event: MouseEvent) => {
      document.documentElement.style.setProperty('--cursor-x', event.clientX + 'px')
      document.documentElement.style.setProperty('--cursor-y', event.clientY + 'px')
      document.documentElement.classList.add('has-cursor')
    }
    window.addEventListener('mousemove', moveCursor, { passive: true })
    return () => window.removeEventListener('mousemove', moveCursor)
  }, [])

  useEffect(() => {
    const updateProgress = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      const progress = height ? (window.scrollY / height) * 100 : 0
      document.documentElement.style.setProperty('--scroll-progress', progress + '%')
    }
    window.addEventListener('scroll', updateProgress, { passive: true })
    updateProgress()
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  const goTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMenuOpen(false)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((current) => current === 'dark' ? 'light' : 'dark')
  }, [])

  return { theme, menuOpen, setMenuOpen, typedTitle, goTo, toggleTheme }
}
