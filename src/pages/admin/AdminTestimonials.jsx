import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, Eye, EyeOff } from 'lucide-react'
import { getTestimonials, upsertTestimonial, deleteTestimonial } from '../../lib/api.js'
import toast from 'react-hot-toast'
import styles from './AdminCMS.module.css'

const EMPTY = { client_name: '', event_type: '', testimonial: '', rating: 5, published: true }

export default function AdminTestimonials() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    try {
      const data = await getTestimonials(false)
      setItems(data)
    } catch { toast.error('Failed to load testimonials') }
    finally { setLoading(false) }
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : (name === 'rating' ? Number(value) : value) }))
  }

  async function handleSave(e) {
    e.preventDefault()
    if (!form.client_name.trim() || !form.testimonial.trim()) {
      toast.error('Client name and testimonial are required'); return
    }
    setSaving(true)
    try {
      const saved = await upsertTestimonial(form)
      if (editing === 'new') setItems(s => [...s, saved])
      else setItems(s => s.map(x => x.id === saved.id ? saved : x))
      setEditing(null)
      toast.success('Testimonial saved!')
    } catch { toast.error('Failed to save testimonial') }
    finally { setSaving(false) }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this testimonial?')) return
    try {
      await deleteTestimonial(id)
      setItems(s => s.filter(x => x.id !== id))
      toast.success('Deleted')
    } catch { toast.error('Failed to delete') }
  }

  async function togglePublish(item) {
    try {
      const updated = await upsertTestimonial({ ...item, published: !item.published })
      setItems(s => s.map(x => x.id === updated.id ? updated : x))
    } catch { toast.error('Failed to update') }
  }

  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <div>
          <h1 className={styles.title}>Testimonials</h1>
          <p className={styles.sub}>Add and manage genuine client testimonials</p>
        </div>
        <button className="btn-primary" onClick={() => { setForm(EMPTY); setEditing('new') }}>
          <Plus size={16} /> Add Testimonial
        </button>
      </div>

      {editing && (
        <div className={styles.modal}>
          <div className={styles.modalCard}>
            <h2 className={styles.modalTitle}>{editing === 'new' ? 'New Testimonial' : 'Edit Testimonial'}</h2>
            <form onSubmit={handleSave} className={styles.modalForm}>
              <div className="form-group">
                <label className="form-label">Client Name *</label>
                <input className="form-input" name="client_name" value={form.client_name} onChange={handleChange} placeholder="Client's full name" />
              </div>
              <div className="form-group">
                <label className="form-label">Event Type</label>
                <input className="form-input" name="event_type" value={form.event_type} onChange={handleChange} placeholder="e.g. Wedding" />
              </div>
              <div className="form-group">
                <label className="form-label">Rating (1-5)</label>
                <input className="form-input" type="number" name="rating" value={form.rating} onChange={handleChange} min="1" max="5" />
              </div>
              <div className="form-group">
                <label className="form-label">Testimonial *</label>
                <textarea className="form-textarea" name="testimonial" value={form.testimonial} onChange={handleChange} rows={4} placeholder="What the client said..." />
              </div>
              <label className={styles.checkLabel}>
                <input type="checkbox" name="published" checked={form.published} onChange={handleChange} />
                <span>Published (visible on website)</span>
              </label>
              <div className={styles.modalActions}>
                <button type="button" className="btn-outline" onClick={() => setEditing(null)}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={saving}>
                  {saving ? <><div className="spinner" /> Saving...</> : 'Save Testimonial'}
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
          <p>No testimonials yet. Only add genuine client testimonials.</p>
          <button className="btn-primary" onClick={() => { setForm(EMPTY); setEditing('new') }}><Plus size={16} />Add Testimonial</button>
        </div>
      ) : (
        <div className={styles.list}>
          {items.map(t => (
            <div key={t.id} className={styles.listItem}>
              <div className={styles.itemInfo}>
                <span className={styles.itemTitle}>{t.client_name} — {t.event_type}</span>
                <span className={styles.itemDesc}>{"⭐".repeat(t.rating)} · "{t.testimonial?.slice(0, 80)}..."</span>
              </div>
              <span className={`${styles.badge} ${t.published ? styles.badgeGreen : styles.badgeGray}`}>
                {t.published ? 'Published' : 'Draft'}
              </span>
              <div className={styles.itemActions}>
                <button className={styles.iconBtn} onClick={() => togglePublish(t)}>
                  {t.published ? <Eye size={16} /> : <EyeOff size={16} />}
                </button>
                <button className={styles.iconBtn} onClick={() => { setForm({ ...t }); setEditing(t) }}>
                  <Pencil size={16} />
                </button>
                <button className={`${styles.iconBtn} ${styles.iconBtnDanger}`} onClick={() => handleDelete(t.id)}>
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
