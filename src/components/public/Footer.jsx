import { Link } from 'react-router-dom'
import { Phone, Mail, MessageCircle, Instagram, Facebook, Lock } from 'lucide-react'
import { ASSETS, CONTACT } from '../../lib/constants.js'
import { useSiteContent } from '../../contexts/SiteContentContext.jsx'
import styles from './Footer.module.css'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  const { settings } = useSiteContent()

  const email = settings?.email || CONTACT.email
  const phone = settings?.phone || CONTACT.phone
  const phoneAlt = settings?.phone_alt || CONTACT.phoneAlt
  const whatsapp = settings?.whatsapp || CONTACT.whatsapp
  const instagram = settings?.instagram || CONTACT.instagram
  const facebook = settings?.facebook || CONTACT.facebook
  const logoUrl = settings?.logo_url || ASSETS.logo

  function handleNav(e, href) {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className="container">
          <div className={styles.grid}>
            {/* Brand */}
            <div className={styles.brand}>
              <div className={styles.logoRow}>
                <img src={logoUrl} alt={settings?.business_name || 'Karma Enterprise'} className={styles.logo} />
                <div>
                  <div className={styles.brandName}>{settings?.business_name || 'Karma Enterprise'}</div>
                  <div className={styles.brandSub}>{settings?.tagline || 'Souvenir & Event Planning'}</div>
                </div>
              </div>
              <p className={styles.brandStmt}>
                Creating extraordinary event experiences across Nigeria.
                Every detail thoughtfully planned, every moment beautifully executed.
              </p>
              <div className={styles.socials}>
                <a href={instagram} target="_blank" rel="noreferrer" className={styles.socialBtn} aria-label="Instagram">
                  <Instagram size={18} />
                </a>
                <a href={facebook} target="_blank" rel="noreferrer" className={styles.socialBtn} aria-label="Facebook">
                  <Facebook size={18} />
                </a>
                <a href={whatsapp} target="_blank" rel="noreferrer" className={styles.socialBtn} aria-label="WhatsApp">
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>

            {/* Nav */}
            <div className={styles.col}>
              <h5 className={styles.colHead}>Navigation</h5>
              <ul className={styles.colLinks}>
                {navLinks.map(({ href, label }) => (
                  <li key={href}>
                    <a href={href} onClick={e => handleNav(e, href)} className={styles.colLink}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className={styles.col}>
              <h5 className={styles.colHead}>Contact Us</h5>
              <div className={styles.contactList}>
                <a href={`tel:${phone.replace(/\s+/g, '')}`} className={styles.contactItem}>
                  <Phone size={15} />
                  <span>{phone}</span>
                </a>
                {phoneAlt && (
                  <a href={`tel:${phoneAlt.replace(/\s+/g, '')}`} className={styles.contactItem}>
                    <Phone size={15} />
                    <span>{phoneAlt}</span>
                  </a>
                )}
                <a href={`mailto:${email}`} className={styles.contactItem}>
                  <Mail size={15} />
                  <span>{email}</span>
                </a>
                <a href={whatsapp} target="_blank" rel="noreferrer" className={styles.contactItem}>
                  <MessageCircle size={15} />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <div className={styles.bottomInner}>
            <span>{settings?.footer_copyright || `© ${new Date().getFullYear()} Karma Enterprise. All rights reserved.`}</span>
            <div className={styles.bottomRight}>
              <span>Souvenir &amp; Event Planning · Nigeria</span>
              <span className={styles.bottomSep}>·</span>
              <Link to="/admin/login" className={styles.adminLink}>
                <Lock size={12} />
                <span>Admin Login</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
