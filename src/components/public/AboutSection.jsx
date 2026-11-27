import { ASSETS } from '../../lib/constants.js'
import { useSiteContent } from '../../contexts/SiteContentContext.jsx'
import styles from './AboutSection.module.css'

export default function AboutSection() {
  const { homepage } = useSiteContent()

  return (
    <section id="about" className={`section-py ${styles.about}`}>
      <div className={`container ${styles.grid}`}>
        {/* Images */}
        <div className={styles.images}>
          <div className={styles.imgMain}>
            <img
              src={ASSETS.events.hero2}
              alt="Karma Enterprise luxury event hall"
              loading="lazy"
            />
          </div>
          <div className={styles.imgAccent}>
            <img
              src={ASSETS.events.arabic1}
              alt="Elegant event decoration by Karma Enterprise"
              loading="lazy"
            />
            <div className={styles.statBadge}>
              <span className={styles.statNum}>100+</span>
              <span className={styles.statLabel}>Events Executed</span>
            </div>
          </div>
        </div>

        {/* Text */}
        <div className={styles.text}>
          <span className="section-label">About Us</span>
          <span className="gold-line" />
          <h2>
            {homepage?.about_headline ? (
              homepage.about_headline
            ) : (
              <>
                Where Vision Meets<br />
                <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Unforgettable Reality</em>
              </>
            )}
          </h2>
          {homepage?.about_description ? (
            <p style={{ marginTop: '24px', whiteSpace: 'pre-line' }}>{homepage.about_description}</p>
          ) : (
            <>
              <p style={{ marginTop: '24px' }}>
                Karma Enterprise was born from a deep passion for bringing people together
                through beautiful, meaningful experiences. We are a souvenir and event planning
                company dedicated to transforming your most important moments into timeless memories.
              </p>
              <p style={{ marginTop: '16px' }}>
                From the grand gestures to the finest details, we approach every event with the
                same level of dedication — meticulous planning, creative vision, and a genuine
                commitment to excellence that our clients feel in every element of their celebration.
              </p>
              <p style={{ marginTop: '16px' }}>
                Whether you are planning an intimate birthday gathering, a lavish wedding, a
                corporate gala, or a cultural celebration, Karma Enterprise brings the expertise,
                creativity, and care to make your event truly extraordinary.
              </p>
            </>
          )}

          <div className={styles.pillars}>
            {[
              { num: '01', label: 'Creative Vision' },
              { num: '02', label: 'Meticulous Planning' },
              { num: '03', label: 'Flawless Execution' },
            ].map(({ num, label }) => (
              <div key={num} className={styles.pillar}>
                <span className={styles.pillarNum}>{num}</span>
                <span className={styles.pillarLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
