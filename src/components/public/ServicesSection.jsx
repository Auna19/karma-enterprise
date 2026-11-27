import { useState } from 'react'
import { Heart, Building2, Cake, Gem, Sparkles, Gift, Wine, Landmark } from 'lucide-react'
import { ASSETS } from '../../lib/constants.js'
import { useSiteContent } from '../../contexts/SiteContentContext.jsx'
import styles from './ServicesSection.module.css'

const SERVICE_ICONS = {
  'Wedding Planning': Heart,
  'Corporate Events': Building2,
  'Birthday Celebrations': Cake,
  'Engagement Ceremonies': Gem,
  'Event Decoration & Styling': Sparkles,
  'Souvenir & Gift Curation': Gift,
  'Private Parties': Wine,
  'Venue Coordination': Landmark,
}

export default function ServicesSection() {
  const [active, setActive] = useState(null)
  const { services } = useSiteContent()

  return (
    <section id="services" className={`section-py ${styles.services}`}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className="section-label">What We Offer</span>
            <span className="gold-line" />
            <h2>Our Services</h2>
          </div>
          <p className={styles.headerSub}>
            Every event is unique. We offer a full spectrum of planning,
            decoration, and management services tailored to your vision.
          </p>
        </div>

        {/* Featured image row */}
        <div className={styles.featured}>
          <div className={styles.featuredImg}>
            <img src={ASSETS.events.hero1} alt="Grand event entrance" loading="lazy" />
            <div className={styles.featuredBadge}>
              <span>Premium</span>
              <span className={styles.featuredBadgeSub}>Event Experiences</span>
            </div>
          </div>
          <div className={styles.featuredImg}>
            <img src={ASSETS.events.arabic1} alt="Elegant Arabic-themed event" loading="lazy" />
          </div>
          <div className={styles.featuredImg}>
            <img src={ASSETS.events.floral1} alt="Floral event decoration" loading="lazy" />
          </div>
        </div>

        {/* Services grid */}
        <div className={styles.grid}>
          {services.map((svc) => {
            const IconComp = SERVICE_ICONS[svc.title] || Sparkles
            return (
              <div
                key={svc.id}
                className={`${styles.card} ${active === svc.id ? styles.cardActive : ''}`}
                onMouseEnter={() => setActive(svc.id)}
                onMouseLeave={() => setActive(null)}
              >
                <div className={styles.cardTop}>
                  <span className={styles.cardIcon}>
                    <IconComp size={22} strokeWidth={1.75} />
                  </span>
                  <div className={styles.cardLine} />
                </div>
                <h4 className={styles.cardTitle}>{svc.title}</h4>
                <p className={styles.cardDesc}>{svc.description}</p>
                <a href="#contact" className={styles.cardCta}
                  onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
                  Enquire Now →
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
