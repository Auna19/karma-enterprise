import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, Eye, EyeOff, Upload } from 'lucide-react'
import { getPortfolioItems, upsertPortfolioItem, deletePortfolioItem } from '../../lib/api.js'
import { uploadMedia } from '../../lib/api.js'
import toast from 'react-hot-toast'
import styles from './AdminCMS.module.css'

const EMPTY = { title: '', description: '', category: '', event_date: '', published: true, featured: false, sort_order: 0, cover_url: '', images: [] }

export default function AdminPortfolio() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    try {
      const data = await getPortfolioItems(false)
      setItems(data)
    } catch { toast.error('Failed to load portfolio') }
    finally { setLoading(false) }
  }

  function startNew() {
    setForm({ ...EMPTY, sort_order: items.length })
    setEditing('new')
  }

  function startEdit(item) {
    setForm({ ...item, images: item.portfolio_media?.map(m => m.url) || [] })
    setEditing(item)
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleCoverUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const url = await uploadMedia(file)
      setForm(f => ({ ...f, cover_url: url }))
      toast.success('Cover image optimized & uploaded')
    } catch (err) { toast.error(err?.message || 'Upload failed') }
    finally { setUploading(false) }
  }

  async function handleSave(e) {
    e.preventDefault()
    if (!form.title.trim()) { toast.error('Title is required'); return }
    setSaving(true)
    try {
      const saved = await upsertPortfolioItem(form)
      if (editing === 'new') {
        setItems(s => [saved, ...s])
      } else {
        setItems(s => s.map(x => x.id === saved.id ? { ...saved, portfolio_media: x.portfolio_media } : x))
      }
      setEditing(null)
      toast.success('Portfolio item saved!')
    } catch { toast.error('Failed to save item') }
    finally { setSaving(false) }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this portfolio item?')) return
    try {
      await deletePortfolioItem(id)
      setItems(s => s.filter(x => x.id !== id))
      toast.success('Item deleted')
    } catch { toast.error('Failed to delete item') }
  }

  async function togglePublish(item) {
    try {
      const updated = await upsertPortfolioItem({ ...item, published: !item.published })
      setItems(s => s.map(x => x.id === updated.id ? { ...updated, portfolio_media: x.portfolio_media } : x))
    } catch { toast.error('Failed to update item') }
  }

  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <div>
          <h1 className={styles.title}>Portfolio</h1>
          <p className={styles.sub}>Manage event portfolio projects</p>
        </div>
        <button className="btn-primary" onClick={startNew}>
          <Plus size={16} /> Add Project
        </button>
      </div>

      {editing && (
        <div className={styles.modal}>
          <div className={styles.modalCard}>
            <h2 className={styles.modalTitle}>{editing === 'new' ? 'New Project' : 'Edit Project'}</h2>
            <form onSubmit={handleSave} className={styles.modalForm}>
              <div className="form-group">
                <label className="form-label">Title *</label>
                <input className="form-input" name="title" value={form.title} onChange={handleChange} placeholder="Event title" />
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <input className="form-input" name="category" value={form.category} onChange={handleChange} placeholder="e.g. Wedding, Corporate" />
              </div>
              <div className="form-group">
                <label className="form-label">Event Date</label>
                <input className="form-input" type="date" name="event_date" value={form.event_date} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Brief description..." />
              </div>
              <div className="form-group">
                <label className="form-label">Cover Image</label>
                <div className={styles.uploadArea}>
                  <label className={styles.uploadLabel} htmlFor="cover-upload">
                    <Upload size={18} /> {uploading ? 'Uploading...' : 'Upload Cover Image'}
                  </label>
                  <input id="cover-upload" type="file" accept="image/*" onChange={handleCoverUpload} style={{ display:'none' }} />
                  <span className={styles.uploadSub}>or enter URL below</span>
                </div>
                <input className="form-input" name="cover_url" value={form.cover_url} onChange={handleChange} placeholder="https://..." style={{ marginTop: '8px' }} />
                {form.cover_url && <img src={form.cover_url} alt="Cover" style={{ marginTop:'8px', width:'100%', maxHeight:'160px', objectFit:'cover' }} />}
              </div>
              <div className={styles.checkRow}>
                <label className={styles.checkLabel}>
                  <input type="checkbox" name="published" checked={form.published} onChange={handleChange} />
                  <span>Published</span>
                </label>
                <label className={styles.checkLabel}>
                  <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} />
                  <span>Featured</span>
                </label>
              </div>
              <div className={styles.modalActions}>
                <button type="button" className="btn-outline" onClick={() => setEditing(null)}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={saving}>
                  {saving ? <><div className="spinner" /> Saving...</> : 'Save Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {loading ? (
        <div style={{ display:'flex', justifyContent:'center', padding:'40px' }}><div className="spinner" /></div>
      ) : items.length === 0 ? (
        <div className={styles.empty}>
          <p>No portfolio projects. Add your first event project.</p>
          <button className="btn-primary" onClick={startNew}><Plus size={16} />Add Project</button>
        </div>
      ) : (
        <div className={styles.list}>
          {items.map(item => (
            <div key={item.id} className={styles.listItem}>
              {item.cover_url && (
                <img src={item.cover_url} alt={item.title} className={styles.itemThumbnail} />
              )}
              <div className={styles.itemInfo}>
                <span className={styles.itemTitle}>{item.title}</span>
                <span className={styles.itemDesc}>{item.category} {item.event_date ? `· ${item.event_date}` : ''}</span>
              </div>
              <div style={{ display:'flex', gap:'8px', alignItems:'center' }}>
                <span className={`${styles.badge} ${item.published ? styles.badgeGreen : styles.badgeGray}`}>
                  {item.published ? 'Published' : 'Draft'}
                </span>
              </div>
              <div className={styles.itemActions}>
                <button className={styles.iconBtn} onClick={() => togglePublish(item)}>
                  {item.published ? <Eye size={16} /> : <EyeOff size={16} />}
                </button>
                <button className={styles.iconBtn} onClick={() => startEdit(item)}>
                  <Pencil size={16} />
                </button>
                <button className={`${styles.iconBtn} ${styles.iconBtnDanger}`} onClick={() => handleDelete(item.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
