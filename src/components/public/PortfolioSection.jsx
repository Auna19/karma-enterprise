import { useState, useCallback, useMemo, useRef, useEffect } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { Play, X } from 'lucide-react'
import { ASSETS, CONTACT } from '../../lib/constants.js'
import { useSiteContent } from '../../contexts/SiteContentContext.jsx'
import styles from './PortfolioSection.module.css'

const defaultPortfolio = [
  { id: 1,  src: ASSETS.events.hero1,   cat: 'Grand Events',          title: 'Grand Celebration',       desc: 'An opulent event entrance with gold columns and floral chandeliers' },
  { id: 2,  src: ASSETS.events.hero2,   cat: 'Grand Events',          title: 'Luminous Event Hall',     desc: 'Breathtaking hall with dramatic lighting and floral overhead installation' },
  { id: 3,  src: ASSETS.events.arabic1, cat: 'Arabic Theme',          title: 'Arabian Nights',          desc: 'Authentic Arabic-themed event with leather poufs and warm lantern lighting' },
  { id: 4,  src: ASSETS.events.arabic2, cat: 'Arabic Theme',          title: 'Moroccan Majlis',         desc: 'Full Moroccan-inspired dining setup with intricate wooden screens' },
  { id: 5,  src: ASSETS.events.arabic3, cat: 'Arabic Theme',          title: 'Lantern Installation',    desc: 'Handcrafted lantern arrangement for an intimate Arabic ceremony' },
  { id: 6,  src: ASSETS.events.arabic4, cat: 'Arabic Theme',          title: 'Golden Arabic Lounge',    desc: 'Luxurious Arabic lounge with golden leather poufs and rich rugs' },
  { id: 7,  src: ASSETS.events.arabic5, cat: 'Arabic Theme',          title: 'Arabic Decor Detail',     desc: 'Intricate decorative detail from a Karma Enterprises Arabic-themed event' },
  { id: 8,  src: ASSETS.events.arabic6, cat: 'Arabic Theme',          title: 'Ceremonial Arch Setup',   desc: 'Dramatic golden ceremonial arch installation at outdoor venue' },
  { id: 9,  src: ASSETS.events.floral1, cat: 'Floral Design',         title: 'Cherry Blossom Gala',     desc: 'Cascading cherry blossom installation with crystal chandeliers' },
  { id: 10, src: ASSETS.events.floral2, cat: 'Weddings & Receptions', title: 'Tropical Wedding',        desc: 'Tropical wedding reception with lush florals and pink lighting' },
  { id: 11, src: ASSETS.events.floral3, cat: 'Floral Design',         title: 'Floral Canopy',           desc: 'Elegant floral canopy and warm ambient reception styling' },
  { id: 12, src: ASSETS.events.floral4, cat: 'Weddings & Receptions', title: 'Royal Reception Hall',    desc: 'Lush floral arrangements and illuminated reception walkway' },
  { id: 13, src: ASSETS.events.decor1,  cat: 'Floral Design',         title: 'Floral Elegance',         desc: 'Premium floral design and styling for a special occasion' },
  { id: 14, src: ASSETS.events.decor2,  cat: 'Grand Events',          title: 'Celebration Setup',       desc: 'Beautifully decorated venue prepared for a grand celebration' },
  { id: 15, src: ASSETS.events.decor3,  cat: 'Grand Events',          title: 'Evening Gala Styling',    desc: 'Refined table and lighting styling for an unforgettable evening' },
  { id: 16, src: ASSETS.events.decor4,  cat: 'Weddings & Receptions', title: 'Luxury Table Setting',    desc: 'Curated tableware and centerpiece styling for wedding guests' },
  { id: 17, src: ASSETS.events.decor5,  cat: 'Grand Events',          title: 'Signature Backdrop',      desc: 'Bespoke event backdrop crafted with layered textures and lighting' },
  { id: 18, src: ASSETS.events.decor6,  cat: 'Arabic Theme',          title: 'Majlis Lounge Seating',   desc: 'Warm cultural seating lounge with ornate lanterns and carpets' },
  { id: 19, src: ASSETS.events.decor7,  cat: 'Grand Events',          title: 'Ambient Stage Design',    desc: 'Dramatic stage design with warm gold accents and florals' },
  { id: 20, src: ASSETS.events.decor8,  cat: 'Floral Design',         title: 'Botanical Centerpiece',   desc: 'Elevated floral centerpiece arrangement for grand receptions' },
  { id: 21, src: ASSETS.events.decor9,  cat: 'Weddings & Receptions', title: 'Ceremonial Walkway',      desc: 'Elegant aisle and floral framing for memorable entrances' },
  { id: 22, src: ASSETS.events.decor10, cat: 'Grand Events',          title: 'Bespoke Event Styling',   desc: 'Thoughtfully styled celebration space with custom details' },
  { id: 23, src: ASSETS.events.decor11, cat: 'Arabic Theme',          title: 'Golden Lantern Showcase', desc: 'Richly detailed cultural event decor with warm illumination' },
  { id: 24, src: ASSETS.events.decor12, cat: 'Grand Events',          title: 'Signature Event Decor',   desc: 'Refined celebration setup curated by Karma Enterprise' },
]

const eventVideos = [
  { id: 'v1',  src: ASSETS.videos.v1,  poster: ASSETS.events.hero1,   title: 'Event Highlight 01' },
  { id: 'v2',  src: ASSETS.videos.v2,  poster: ASSETS.events.arabic1, title: 'Event Highlight 02' },
  { id: 'v3',  src: ASSETS.videos.v3,  poster: ASSETS.events.floral1, title: 'Event Highlight 03' },
  { id: 'v4',  src: ASSETS.videos.v4,  poster: ASSETS.events.hero2,   title: 'Event Highlight 04' },
  { id: 'v5',  src: ASSETS.videos.v5,  poster: ASSETS.events.arabic2, title: 'Event Highlight 05' },
  { id: 'v6',  src: ASSETS.videos.v6,  poster: ASSETS.events.floral2, title: 'Event Highlight 06' },
  { id: 'v7',  src: ASSETS.videos.v7,  poster: ASSETS.events.arabic3, title: 'Event Highlight 07' },
  { id: 'v8',  src: ASSETS.videos.v8,  poster: ASSETS.events.decor1,  title: 'Event Highlight 08' },
  { id: 'v9',  src: ASSETS.videos.v9,  poster: ASSETS.events.arabic4, title: 'Event Highlight 09' },
  { id: 'v10', src: ASSETS.videos.v10, poster: ASSETS.events.decor4,  title: 'Event Highlight 10' },
  { id: 'v11', src: ASSETS.videos.v11, poster: ASSETS.events.arabic6, title: 'Event Highlight 11' },
  { id: 'v12', src: ASSETS.videos.v12, poster: ASSETS.events.decor12, title: 'Event Highlight 12' },
  { id: 'v13', src: ASSETS.videos.v13, poster: ASSETS.events.decor2,  title: 'Event Highlight 13' },
  { id: 'v14', src: ASSETS.videos.v14, poster: ASSETS.events.decor5,  title: 'Event Highlight 14' },
  { id: 'v15', src: ASSETS.videos.v15, poster: ASSETS.events.decor7,  title: 'Event Highlight 15' },
  { id: 'v16', src: ASSETS.videos.v16, poster: ASSETS.events.decor9,  title: 'Event Highlight 16' },
]

export default function PortfolioSection() {
  const [filter, setFilter] = useState('All')
  const [lightboxIdx, setLightboxIdx] = useState(-1)
  const [activeVideo, setActiveVideo] = useState(null)
  const [videoLoading, setVideoLoading] = useState(false)
  const prefetchedVideos = useRef(new Set())
  const { portfolio: cmsPortfolio, settings } = useSiteContent()

  const prefetchVideo = useCallback((src) => {
    if (!src || prefetchedVideos.current.has(src)) return
    prefetchedVideos.current.add(src)
    // Warm up the browser cache with the initial byte range so playback starts immediately on click
    fetch(src, { headers: { Range: 'bytes=0-524287' } }).catch(() => {})
  }, [])

  const openVideo = useCallback((video) => {
    setVideoLoading(true)
    setActiveVideo(video)
  }, [])

  useEffect(() => {
    if (!activeVideo) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveVideo(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeVideo])

  const portfolio = useMemo(() => {
    if (cmsPortfolio && cmsPortfolio.length > 0) {
      return cmsPortfolio.map(item => ({
        id: item.id,
        src: item.cover_url || ASSETS.events.hero1,
        cat: item.category || 'Grand Events',
        title: item.title,
        desc: item.description || '',
      }))
    }
    return defaultPortfolio
  }, [cmsPortfolio])

  const categories = useMemo(() => {
    const cats = Array.from(new Set(portfolio.map(p => p.cat).filter(Boolean)))
    return ['All', ...cats]
  }, [portfolio])

  const filtered = filter === 'All' ? portfolio : portfolio.filter(p => p.cat === filter)

  const openLightbox = useCallback((idx) => {
    setLightboxIdx(idx)
  }, [])

  const slides = filtered.map(p => ({ src: p.src, title: p.title, description: p.desc }))
  const instagramHref = settings?.instagram || CONTACT.instagram
  const facebookHref = settings?.facebook || CONTACT.facebook

  return (
    <section id="portfolio" className={`section-py ${styles.portfolio}`}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className="section-label">Our Work</span>
            <span className="gold-line" />
            <h2>Event Portfolio</h2>
          </div>
          <p className={styles.headerSub}>
            Browse through our collection of beautifully executed events —
            each one a unique story told through careful design and flawless planning.
          </p>
        </div>

        {/* Category filters */}
        <div className={styles.filters}>
          {categories.map(cat => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${filter === cat ? styles.filterActive : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              className={`${styles.item} ${idx === 0 ? styles.featured : ''}`}
              onClick={() => openLightbox(idx)}
            >
              <img src={item.src} alt={item.title} loading="lazy" />
              <div className={styles.itemOverlay}>
                <h4 className={styles.itemTitle}>{item.title}</h4>
                <p className={styles.itemCat}>{item.cat}</p>
                <span className={styles.viewIcon}>+</span>
              </div>
            </button>
          ))}
        </div>

        {/* Event Video Reels */}
        <div style={{ marginTop: '64px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <span className="section-label" style={{ marginBottom: '6px', display: 'block' }}>In Motion</span>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', fontWeight: 400 }}>Event Highlights</h3>
            </div>
          </div>
          <div className={styles.videoGrid}>
            {eventVideos.map(v => (
              <button
                key={v.id}
                onClick={() => openVideo(v)}
                onMouseEnter={() => prefetchVideo(v.src)}
                onFocus={() => prefetchVideo(v.src)}
                onTouchStart={() => prefetchVideo(v.src)}
                className={styles.videoCard}
              >
                <img
                  src={v.poster}
                  alt={v.title}
                  loading="lazy"
                  className={styles.videoPoster}
                />
                <div className={styles.videoOverlay}>
                  <span className={styles.videoPlayBtn}>
                    <Play size={22} fill="currentColor" />
                  </span>
                  <span className={styles.videoTitle}>{v.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <p style={{ marginBottom: '16px', color: 'var(--gray-200)', fontSize: '0.9rem' }}>
            See more of our work on social media
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <a href={instagramHref} target="_blank" rel="noreferrer"
              className="btn-outline" style={{ padding: '10px 24px' }}>
              Instagram
            </a>
            <a href={facebookHref} target="_blank" rel="noreferrer"
              className="btn-ghost" style={{ padding: '10px 24px' }}>
              Facebook
            </a>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div
          onClick={() => setActiveVideo(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 200,
            background: 'rgba(10,10,15,0.94)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px',
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{ position: 'relative', width: '100%', maxWidth: '900px', background: '#000', border: '1px solid rgba(201,168,76,0.3)' }}
          >
            <button
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
              style={{
                position: 'absolute', top: '-40px', right: 0,
                background: 'none', color: 'var(--white)', display: 'flex', alignItems: 'center', gap: '6px',
              }}
            >
              <X size={24} />
            </button>
            <video
              key={activeVideo.src}
              src={activeVideo.src}
              poster={activeVideo.poster}
              controls
              autoPlay
              playsInline
              preload="auto"
              onLoadedData={() => setVideoLoading(false)}
              onCanPlay={() => setVideoLoading(false)}
              onPlaying={() => setVideoLoading(false)}
              onWaiting={() => setVideoLoading(true)}
              style={{ width: '100%', maxHeight: '75vh', display: 'block' }}
            />
            {videoLoading && (
              <div
                style={{
                  position: 'absolute', inset: 0, pointerEvents: 'none',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px',
                  background: 'rgba(10,10,15,0.45)',
                }}
              >
                <div className="spinner" style={{ width: '34px', height: '34px' }} />
                <span style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)' }}>
                  Loading video...
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      <Lightbox
        open={lightboxIdx >= 0}
        close={() => setLightboxIdx(-1)}
        index={lightboxIdx}
        slides={slides}
        styles={{ container: { backgroundColor: 'rgba(10,10,15,0.95)' } }}
      />
    </section>
  )
}
