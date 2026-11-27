import { useEffect, useRef } from 'react'
import { ASSETS } from '../../lib/constants.js'
import { useSiteContent } from '../../contexts/SiteContentContext.jsx'
import styles from './HeroSection.module.css'

export default function HeroSection() {
  const overlayRef = useRef(null)
  const { homepage, settings } = useSiteContent()

  useEffect(() => {
    const onScroll = () => {
      if (overlayRef.current) {
        const y = window.scrollY
        overlayRef.current.style.opacity = Math.min(0.3 + (y / 600) * 0.5, 0.8)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function scrollToContact(e) {
    e.preventDefault()
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  function scrollToPortfolio(e) {
    e.preventDefault()
    document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' })
  }

  const heroImg = homepage?.hero_image_url || ASSETS.events.hero1

  return (
    <section id="home" className={styles.hero}>
      {/* Background image or video */}
      <div className={styles.bgWrap}>
        {homepage?.hero_video_url ? (
          <video
            src={homepage.hero_video_url}
            poster={heroImg}
            autoPlay
            muted
            loop
            playsInline
            className={styles.bgImg}
          />
        ) : (
          <img
            src={heroImg}
            alt="Karma Enterprise event decoration"
            className={styles.bgImg}
          />
        )}
      </div>

      {/* Gradient overlay */}
      <div className={styles.overlay} ref={overlayRef} />
      <div className={styles.overlayBottom} />

      {/* Content */}
      <div className={`container ${styles.content}`}>
        <div className={styles.inner}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            <span>{settings?.tagline || 'Event Planning, Decoration, Catering Services and More'}</span>
            <span className={styles.eyebrowLine} />
          </div>

          <h1 className={styles.headline}>
            {homepage?.hero_headline ? (
              homepage.hero_headline
            ) : (
              <>
                Every Moment<br />
                <em>Deserves to Be</em><br />
                Extraordinary
              </>
            )}
          </h1>

          <p className={styles.sub}>
            {homepage?.hero_description ||
              'From intimate celebrations to grand occasions, Karma Enterprise brings your vision to life with thoughtful planning, beautiful details, and unforgettable experiences.'}
          </p>

          <div className={styles.actions}>
            <a href="#portfolio" className="btn-primary" onClick={scrollToPortfolio}>
              {homepage?.hero_btn1_label || 'Explore Our Work'}
            </a>
            <a href="#contact" className={`btn-outline ${styles.heroOutline}`} onClick={scrollToContact}>
              {homepage?.hero_btn2_label || 'Plan Your Event'}
            </a>
          </div>
        </div>
      </div>

      {/* Decorative gold border bottom */}
      <div className={styles.borderGold} />
    </section>
  )
}
