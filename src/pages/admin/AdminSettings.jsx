import { useEffect, useState } from 'react'
import { Save } from 'lucide-react'
import { getSiteSettings, updateSiteSettings } from '../../lib/api.js'
import { CONTACT } from '../../lib/constants.js'
import toast from 'react-hot-toast'
import styles from './AdminCMS.module.css'

export default function AdminSettings() {
  const [form, setForm] = useState({
    business_name: 'Karma Enterprise',
    tagline: 'Event Planning, Decoration, Catering Services and More',
    email: CONTACT.email,
    phone: CONTACT.phone,
    phone_alt: CONTACT.phoneAlt,
    whatsapp: CONTACT.whatsapp,
    instagram: CONTACT.instagram,
    facebook: CONTACT.facebook,
    address: '',
    seo_title: 'Karma Enterprise | Event Planning, Decoration, Catering Services and More',
    seo_description: 'Premium event planning and management in Nigeria. Weddings, corporate events, birthday celebrations and more.',
    footer_copyright: `© ${new Date().getFullYear()} Karma Enterprise. All rights reserved.`,
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    getSiteSettings().then(data => {
      if (data) setForm(f => ({ ...f, ...data }))
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await updateSiteSettings(form)
      toast.success('Settings saved!')
    } catch { toast.error('Failed to save settings') }
    finally { setSaving(false) }
  }

  if (loading) return <div style={{ display:'flex', justifyContent:'center', padding:'60px' }}><div className="spinner" /></div>

  const Section = ({ title, children }) => (
    <div style={{ background:'var(--black-card)', border:'1px solid rgba(255,255,255,0.06)', padding:'24px', display:'flex', flexDirection:'column', gap:'16px' }}>
      <h3 style={{ fontFamily:'var(--font-serif)', fontSize:'1.1rem', color:'var(--gold)', fontWeight:400 }}>{title}</h3>
      {children}
    </div>
  )

  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <div>
          <h1 className={styles.title}>Settings</h1>
          <p className={styles.sub}>Manage business information and website settings</p>
        </div>
      </div>

      <form onSubmit={handleSave} style={{ display:'flex', flexDirection:'column', gap:'20px', maxWidth:'700px' }}>
        <Section title="Business Information">
          <div className="form-group">
            <label className="form-label">Business Name</label>
            <input className="form-input" name="business_name" value={form.business_name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Tagline</label>
            <input className="form-input" name="tagline" value={form.tagline} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Business Address</label>
            <input className="form-input" name="address" value={form.address} onChange={handleChange} placeholder="Your business location" />
          </div>
        </Section>

        <Section title="Contact Information">
          {[
            { name:'email', label:'Email Address', placeholder:'email@example.com' },
            { name:'phone', label:'Phone Number', placeholder:'+234...' },
            { name:'phone_alt', label:'Alternative Phone', placeholder:'+234...' },
            { name:'whatsapp', label:'WhatsApp URL', placeholder:'https://wa.me/...' },
          ].map(({ name, label, placeholder }) => (
            <div className="form-group" key={name}>
              <label className="form-label">{label}</label>
              <input className="form-input" name={name} value={form[name]} onChange={handleChange} placeholder={placeholder} />
            </div>
          ))}
        </Section>

        <Section title="Social Media">
          {[
            { name:'instagram', label:'Instagram URL' },
            { name:'facebook', label:'Facebook URL' },
          ].map(({ name, label }) => (
            <div className="form-group" key={name}>
              <label className="form-label">{label}</label>
              <input className="form-input" name={name} value={form[name]} onChange={handleChange} placeholder="https://..." />
            </div>
          ))}
        </Section>

        <Section title="SEO & Meta">
          <div className="form-group">
            <label className="form-label">Page Title</label>
            <input className="form-input" name="seo_title" value={form.seo_title} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Meta Description</label>
            <textarea className="form-textarea" name="seo_description" value={form.seo_description} onChange={handleChange} rows={3} />
          </div>
          <div className="form-group">
            <label className="form-label">Footer Copyright</label>
            <input className="form-input" name="footer_copyright" value={form.footer_copyright} onChange={handleChange} />
          </div>
        </Section>

        <div>
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? <><div className="spinner" /> Saving...</> : <><Save size={16} /> Save Settings</>}
          </button>
        </div>
      </form>
    </div>
  )
}
