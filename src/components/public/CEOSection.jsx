import { useState, useEffect } from 'react'
import { ASSETS, CONTACT } from '../../lib/constants.js'
import { useSiteContent } from '../../contexts/SiteContentContext.jsx'
import styles from './CEOSection.module.css'

const ALL_CEO_PHOTOS = [
  ASSETS.ceo.main,
  ASSETS.ceo.seated,
  ASSETS.ceo.formal,
  ASSETS.ceo.casual,
  ASSETS.ceo.extra,
]

export default function CEOSection() {
  const { ceo, settings } = useSiteContent()
  const [activeIdx, setActiveIdx] = useState(0)

  const photos = ceo?.photo_url && !ALL_CEO_PHOTOS.includes(ceo.photo_url)
    ? [ceo.photo_url, ...ALL_CEO_PHOTOS]
    : ALL_CEO_PHOTOS

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx(prev => (prev + 1) % photos.length)
    }, 2600)
    return () => clearInterval(timer)
  }, [photos.length])

  const secondaryIdx = (activeIdx + 1) % photos.length
  const ceoName = ceo?.name
  const quote = ceo?.message || 'Every event is a canvas, and I believe that with the right vision, passion, and attention to detail, we can create something truly remarkable — a moment that lives on in the hearts of everyone present.'
  const whatsappHref = settings?.whatsapp || CONTACT.whatsapp
  const instagramHref = settings?.instagram || CONTACT.instagram

  return (
    <section id="ceo" className={`section-py ${styles.ceo}`}>
      <div className={`container ${styles.grid}`}>
        {/* Animated CEO Photo Stack */}
        <div className={styles.imageStack}>
          <div className={styles.imgPrimary}>
            {photos.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={ceoName ? `${ceoName} — Karma Enterprise CEO` : 'Karma Enterprise CEO'}
                className={`${styles.slideImg} ${i === activeIdx ? styles.slideActive : ''}`}
              />
            ))}
          </div>
          <div className={styles.imgSecondary}>
            {photos.map((src, i) => (
              <img
                key={`sec-${src}`}
                src={src}
                alt={ceoName ? `${ceoName} — Karma Enterprise` : 'Karma Enterprise CEO'}
                className={`${styles.slideImg} ${i === secondaryIdx ? styles.slideActive : ''}`}
              />
            ))}
          </div>
          <div className={styles.goldAccent} />
        </div>

        {/* Text */}
        <div className={styles.text}>
          <span className="section-label">The Visionary</span>
          <span className="gold-line" />
          <h2>
            {ceoName ? (
              <>
                {ceoName}<br />
                <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>CEO</em>
              </>
            ) : (
              <>
                Meet the<br />
                <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>CEO</em>
              </>
            )}
          </h2>

          <div className={styles.quote}>
            <span className={styles.quoteMarks}>"</span>
            <p className={styles.quoteText}>{quote}</p>
          </div>

          {ceo?.bio ? (
            <p style={{ marginTop: '20px', whiteSpace: 'pre-line' }}>{ceo.bio}</p>
          ) : (
            <>
              <p style={{ marginTop: '20px' }}>
                Behind every beautiful Karma Enterprise event is a CEO who understands
                that great events don't just happen — they are crafted with intention.
                With a passion for creating meaningful celebrations and an eye for detail
                that sets us apart, the vision of Karma Enterprise is simple: to make
                every client feel that their event is the most important event in the world.
              </p>

              <p style={{ marginTop: '16px' }}>
                From sourcing the finest decorative pieces to coordinating every vendor
                and timeline, the leadership of Karma Enterprise brings a hands-on,
                personal approach to every celebration — large or small.
              </p>
            </>
          )}

          <div className={styles.ctas}>
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-primary">
              Chat with Us
            </a>
            <a href={instagramHref} target="_blank" rel="noreferrer" className="btn-outline">
              Follow on Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
