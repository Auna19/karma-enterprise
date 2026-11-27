import { useState, useEffect } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { ASSETS, CONTACT } from '../../lib/constants.js'
import { useTheme } from '../../contexts/ThemeContext.jsx'
import styles from './Navbar.module.css'

const navLinks = [
  { href: '#home',       label: 'Home' },
  { href: '#about',      label: 'About' },
  { href: '#services',   label: 'Services' },
  { href: '#portfolio',  label: 'Portfolio' },
  { href: '#contact',    label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleNav(e, href) {
    e.preventDefault()
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <nav className={`container ${styles.nav}`}>
        {/* Logo */}
        <a href="#home" onClick={e => handleNav(e, '#home')} className={styles.logoWrap}>
          <img src={ASSETS.logo} alt="Karma Enterprise" className={styles.logo} />
          <div className={styles.logoText}>
            <span className={styles.logoMain}>Karma Enterprise</span>
            <span className={styles.logoSub}>Event Planning, Decoration, Catering Services and More</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <ul className={styles.links}>
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className={styles.link} onClick={e => handleNav(e, href)}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Theme Toggle + CTA + Mobile Toggle */}
        <div className={styles.rightActions}>
          <button
            type="button"
            className={styles.themeBtn}
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun size={18} strokeWidth={1.8} /> : <Moon size={18} strokeWidth={1.8} />}
          </button>

          <a
            href="#contact"
            className={`btn-primary ${styles.cta}`}
            onClick={e => handleNav(e, '#contact')}
          >
            Plan Your Event
          </a>

          <button
            className={styles.toggle}
            onClick={() => setMobileOpen(v => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`${styles.mobile} ${mobileOpen ? styles.mobileOpen : ''}`}>
        <ul className={styles.mobileLinks}>
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className={styles.mobileLink} onClick={e => handleNav(e, href)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className={styles.mobileCTAs}>
          <a
            href="#contact"
            className="btn-primary"
            onClick={e => handleNav(e, '#contact')}
            style={{ width: '100%', justifyContent: 'center' }}
          >
            Plan Your Event
          </a>
          <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer"
            className="btn-outline"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </header>
  )
}
