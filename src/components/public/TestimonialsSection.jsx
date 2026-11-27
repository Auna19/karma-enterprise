import { useSiteContent } from '../../contexts/SiteContentContext.jsx'
import styles from './TestimonialsSection.module.css'

export default function TestimonialsSection() {
  const { testimonials, homepage } = useSiteContent()

  if (homepage?.show_testimonials === false || !testimonials || testimonials.length === 0) {
    return null
  }

  return (
    <section id="testimonials" className={`section-py ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">Client Words</span>
          <span className="gold-line" />
          <h2>
            Kind Words From<br />
            <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Our Clients</em>
          </h2>
        </div>

        <div className={styles.grid}>
          {testimonials.map(t => (
            <article key={t.id} className={styles.card}>
              <div className={styles.stars} aria-label={`${t.rating} out of 5 stars`}>
                {'★'.repeat(t.rating || 5)}
              </div>
              <p className={styles.quote}>"{t.testimonial}"</p>
              <div className={styles.author}>
                {t.photo_url && (
                  <img src={t.photo_url} alt={t.client_name} className={styles.avatar} loading="lazy" />
                )}
                <div>
                  <div className={styles.name}>{t.client_name}</div>
                  {t.event_type && <div className={styles.event}>{t.event_type}</div>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
