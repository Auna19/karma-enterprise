import styles from './WhyChooseSection.module.css'

const reasons = [
  {
    icon: '✦',
    title: 'Unmatched Attention to Detail',
    desc: 'We sweat the small things so you don\'t have to. Every candle, every fold of fabric, every moment is meticulously planned.',
  },
  {
    icon: '✧',
    title: 'Creative & Original Concepts',
    desc: 'We never repeat the same event twice. Each celebration is designed from scratch to reflect your unique personality and vision.',
  },
  {
    icon: '◈',
    title: 'Stress-Free Planning Experience',
    desc: 'Our hands-on approach means you enjoy the journey as much as the event itself. We handle the complexity so you feel the joy.',
  },
  {
    icon: '◇',
    title: 'Trusted Professional Network',
    desc: 'Years of experience have built us a network of trusted vendors, venues, and specialists — giving your event the best possible foundation.',
  },
  {
    icon: '◆',
    title: 'On-Day Excellence',
    desc: 'We\'re on the ground from setup to finish, ensuring everything unfolds flawlessly. Your guests experience magic; we handle the logistics.',
  },
  {
    icon: '✦',
    title: 'Personalised Client Care',
    desc: 'You are not a project number. We invest in understanding your vision and maintaining close communication throughout the planning process.',
  },
]

export default function WhyChooseSection() {
  return (
    <section className={`section-py ${styles.why}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">Why Us</span>
          <span className="gold-line" />
          <h2>
            Why Choose<br />
            <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Karma Enterprise</em>
          </h2>
          <p className={styles.sub}>
            We don't just plan events — we create experiences that move people,
            inspire emotion, and leave a lasting impression on everyone in the room.
          </p>
        </div>

        <div className={styles.grid}>
          {reasons.map((r, i) => (
            <div key={i} className={styles.card}>
              <span className={styles.icon}>{r.icon}</span>
              <div className={styles.cardLine} />
              <h4 className={styles.title}>{r.title}</h4>
              <p className={styles.desc}>{r.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA banner */}
        <div className={styles.banner}>
          <div className={styles.bannerText}>
            <h3>Ready to plan your extraordinary event?</h3>
            <p>Let's create something beautiful together.</p>
          </div>
          <a
            href="#contact"
            className="btn-primary"
            onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
          >
            Start Planning
          </a>
        </div>
      </div>
    </section>
  )
}
