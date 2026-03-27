import { useCallback, useEffect, useRef, useState } from 'react'
import './SmartStickyNavbar.css'

/**
 * Smart sticky navbar: hides on scroll down, shows on scroll up.
 * Glassmorphism, scroll progress bar, section links, language & theme toggles.
 */
export function SmartStickyNavbar({
  nav,
  activeSection,
  language,
  onLanguageToggle,
  theme,
  onThemeToggle,
}) {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [navVisible, setNavVisible] = useState(true)
  const [topHover, setTopHover] = useState(false)
  const lastScrollY = useRef(0)
  const ticking = useRef(false)

  const updateScroll = useCallback(() => {
    const y = window.scrollY
    const doc = document.documentElement
    const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1)
    setScrollProgress((y / maxScroll) * 100)

    if (y < 48) {
      setNavVisible(true)
      lastScrollY.current = y
      ticking.current = false
      return
    }

    const delta = y - lastScrollY.current
    if (delta > 8) setNavVisible(false)
    else if (delta < -8) setNavVisible(true)

    lastScrollY.current = y
    ticking.current = false
  }, [])

  useEffect(() => {
    lastScrollY.current = window.scrollY
    updateScroll()

    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true
        requestAnimationFrame(updateScroll)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', updateScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', updateScroll)
    }
  }, [updateScroll])

  const showBar = navVisible || topHover

  return (
    <div className="smart-nav-root">
      <div className="smart-nav-progress-track" aria-hidden="true">
        <div
          className="smart-nav-progress-fill"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div
        className="smart-nav-hover-wrap"
        onMouseEnter={() => setTopHover(true)}
        onMouseLeave={() => setTopHover(false)}
      >
        <header
          className={`smart-sticky-nav ${showBar ? 'smart-sticky-nav--visible' : ''} ${topHover ? 'smart-sticky-nav--hover' : ''}`}
        >
          <div className="smart-sticky-nav__glass">
            <nav className="smart-sticky-nav__links" aria-label="Primary">
              <a href="#home" className={activeSection === 'home' ? 'is-active' : ''}>
                {nav.home}
              </a>
              <a href="#projects" className={activeSection === 'projects' ? 'is-active' : ''}>
                {nav.projects}
              </a>
              <a href="#about" className={activeSection === 'about' ? 'is-active' : ''}>
                {nav.about}
              </a>
              <a href="#skills" className={activeSection === 'skills' ? 'is-active' : ''}>
                {nav.skills}
              </a>
            </nav>

            <div className="smart-sticky-nav__actions">
              <button
                type="button"
                className="smart-sticky-nav__toggle"
                onClick={onLanguageToggle}
                aria-label="Toggle language"
              >
                {language === 'en' ? 'EN' : 'ES'}
              </button>
              <button
                type="button"
                className="smart-sticky-nav__toggle"
                onClick={onThemeToggle}
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? '🌙' : '☀️'}
              </button>
            </div>
          </div>
        </header>
      </div>
    </div>
  )
}
