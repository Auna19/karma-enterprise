import { useEffect, useState } from 'react'
import { Upload, Save } from 'lucide-react'
import { getCEOProfile, updateCEOProfile } from '../../lib/api.js'
import { uploadMedia } from '../../lib/api.js'
import { ASSETS } from '../../lib/constants.js'
import toast from 'react-hot-toast'
import styles from './AdminCMS.module.css'

export default function AdminCEO() {
  const [form, setForm] = useState({
    name: '', bio: '', message: '', photo_url: ASSETS.ceo.main, visible: true
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    getCEOProfile().then(data => {
      if (data) setForm(f => ({ ...f, ...data }))
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handlePhotoUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const url = await uploadMedia(file)
      setForm(f => ({ ...f, photo_url: url }))
      toast.success('Photo optimized & uploaded')
    } catch (err) { toast.error(err?.message || 'Photo upload failed') }
    finally { setUploading(false) }
  }

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await updateCEOProfile(form)
      toast.success('CEO profile updated!')
    } catch { toast.error('Failed to save profile') }
    finally { setSaving(false) }
  }

  if (loading) return <div style={{ display:'flex', justifyContent:'center', padding:'60px' }}><div className="spinner" /></div>

  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <div>
          <h1 className={styles.title}>CEO / Founder Profile</h1>
          <p className={styles.sub}>Update the founder section displayed on your website</p>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr', gap:'32px', maxWidth:'900px' }}>
        <form onSubmit={handleSave} style={{ display:'flex', flexDirection:'column', gap:'20px' }}>
          {/* Photo */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:'24px', alignItems:'start' }}>
            <div>
              <label className="form-label" style={{ display:'block', marginBottom:'8px' }}>CEO Photo</label>
              <div style={{ position:'relative', width:'200px', height:'240px', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)' }}>
                {form.photo_url && (
                  <img src={form.photo_url} alt="CEO" style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'top' }} />
                )}
              </div>
              <label style={{ display:'flex', alignItems:'center', gap:'8px', marginTop:'10px', cursor:'pointer', color:'var(--gold)', fontSize:'0.8rem' }}>
                <Upload size={15} />
                {uploading ? 'Uploading...' : 'Change Photo'}
                <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display:'none' }} />
              </label>
            </div>

            <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="Founder's full name" />
              </div>
              <div className="form-group">
                <label className="form-label">Photo URL (alternative)</label>
                <input className="form-input" name="photo_url" value={form.photo_url} onChange={handleChange} placeholder="https://..." />
              </div>
              <label className={styles.checkLabel}>
                <input type="checkbox" name="visible" checked={form.visible} onChange={handleChange} />
                <span>Show CEO section on website</span>
              </label>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Biography</label>
            <textarea className="form-textarea" name="bio" value={form.bio} onChange={handleChange}
              rows={5} placeholder="Founder's professional background and story..." />
          </div>

          <div className="form-group">
            <label className="form-label">Founder's Message / Quote</label>
            <textarea className="form-textarea" name="message" value={form.message} onChange={handleChange}
              rows={3} placeholder="A personal quote or message from the founder..." />
          </div>

          <div>
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? <><div className="spinner" /> Saving...</> : <><Save size={16} /> Save Profile</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
