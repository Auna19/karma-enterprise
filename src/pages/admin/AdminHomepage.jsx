import { useEffect, useState } from 'react'
import { Save } from 'lucide-react'
import { getHomepageContent, updateHomepageContent } from '../../lib/api.js'
import toast from 'react-hot-toast'
import styles from './AdminCMS.module.css'

export default function AdminHomepage() {
  const [form, setForm] = useState({
    hero_headline: 'Every Moment Deserves to Be Extraordinary.',
    hero_description: 'From intimate celebrations to grand occasions, Karma Enterprise brings your vision to life with thoughtful planning, beautiful details, and unforgettable experiences.',
    hero_btn1_label: 'Explore Our Work',
    hero_btn2_label: 'Plan Your Event',
    about_headline: 'Where Vision Meets Unforgettable Reality',
    about_description: '',
    show_about: true,
    show_services: true,
    show_portfolio: true,
    show_ceo: true,
    show_testimonials: true,
    show_why_choose: true,
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    getHomepageContent().then(data => {
      if (data) setForm(f => ({ ...f, ...data }))
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await updateHomepageContent(form)
      toast.success('Homepage content updated!')
    } catch { toast.error('Failed to save content') }
    finally { setSaving(false) }
  }

  if (loading) return <div style={{ display:'flex', justifyContent:'center', padding:'60px' }}><div className="spinner" /></div>

  const Section = ({ title, children }) => (
    <div style={{ background:'var(--black-card)', border:'1px solid rgba(255,255,255,0.06)', padding:'24px', display:'flex', flexDirection:'column', gap:'16px' }}>
      <h3 style={{ fontFamily:'var(--font-serif)', fontSize:'1.1rem', color:'var(--gold)', fontWeight:400, marginBottom:'4px' }}>{title}</h3>
      {children}
    </div>
  )

  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <div>
          <h1 className={styles.title}>Homepage Content</h1>
          <p className={styles.sub}>Edit content displayed on the homepage</p>
        </div>
      </div>

      <form onSubmit={handleSave} style={{ display:'flex', flexDirection:'column', gap:'20px', maxWidth:'800px' }}>
        <Section title="Hero Section">
          <div className="form-group">
            <label className="form-label">Headline</label>
            <input className="form-input" name="hero_headline" value={form.hero_headline} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-textarea" name="hero_description" value={form.hero_description} onChange={handleChange} rows={3} />
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:'12px' }}>
            <div className="form-group">
              <label className="form-label">Button 1 Label</label>
              <input className="form-input" name="hero_btn1_label" value={form.hero_btn1_label} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Button 2 Label</label>
              <input className="form-input" name="hero_btn2_label" value={form.hero_btn2_label} onChange={handleChange} />
            </div>
          </div>
        </Section>

        <Section title="About Section">
          <div className="form-group">
            <label className="form-label">About Headline</label>
            <input className="form-input" name="about_headline" value={form.about_headline} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">About Description (optional override)</label>
            <textarea className="form-textarea" name="about_description" value={form.about_description} onChange={handleChange} rows={4} placeholder="Leave blank to use default text..." />
          </div>
        </Section>

        <Section title="Section Visibility">
          {[
            { name:'show_about', label:'Show About Section' },
            { name:'show_services', label:'Show Services Section' },
            { name:'show_portfolio', label:'Show Portfolio Section' },
            { name:'show_ceo', label:'Show CEO / Founder Section' },
            { name:'show_testimonials', label:'Show Testimonials Section' },
            { name:'show_why_choose', label:'Show Why Choose Section' },
          ].map(({ name, label }) => (
            <label key={name} className={styles.checkLabel}>
              <input type="checkbox" name={name} checked={form[name]} onChange={handleChange} />
              <span>{label}</span>
            </label>
          ))}
        </Section>

        <div>
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? <><div className="spinner" /> Saving...</> : <><Save size={16} /> Save Changes</>}
          </button>
        </div>
      </form>
    </div>
  )
}
