import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, Eye, EyeOff, GripVertical } from 'lucide-react'
import { getServices, upsertService, deleteService } from '../../lib/api.js'
import { SERVICES as DEFAULT_SERVICES } from '../../lib/constants.js'
import toast from 'react-hot-toast'
import styles from './AdminCMS.module.css'

const EMPTY_SERVICE = { title: '', description: '', icon: '✦', sort_order: 0, published: true }

export default function AdminServices() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null) // null | 'new' | {service obj}
  const [form, setForm] = useState(EMPTY_SERVICE)
  const [saving, setSaving] = useState(false)

  async function load() {
    setLoading(true)
    try {
      const data = await getServices(false)
      setServices(data.length ? data : [])
    } catch {
      toast.error('Failed to load services')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  function startNew() {
    setForm({ ...EMPTY_SERVICE, sort_order: services.length })
    setEditing('new')
  }

  function startEdit(svc) {
    setForm({ ...svc })
    setEditing(svc)
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleSave(e) {
    e.preventDefault()
    if (!form.title.trim()) { toast.error('Title is required'); return }
    setSaving(true)
    try {
      const saved = await upsertService(form)
      if (editing === 'new') {
        setServices(s => [...s, saved])
      } else {
        setServices(s => s.map(x => x.id === saved.id ? saved : x))
      }
      setEditing(null)
      toast.success('Service saved!')
    } catch (err) {
      toast.error('Failed to save service')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this service?')) return
    try {
      await deleteService(id)
      setServices(s => s.filter(x => x.id !== id))
      toast.success('Service deleted')
    } catch { toast.error('Failed to delete service') }
  }

  async function togglePublish(svc) {
    try {
      const updated = await upsertService({ ...svc, published: !svc.published })
      setServices(s => s.map(x => x.id === updated.id ? updated : x))
    } catch { toast.error('Failed to update service') }
  }

  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <div>
          <h1 className={styles.title}>Services</h1>
          <p className={styles.sub}>Manage the services displayed on your website</p>
        </div>
        <button className="btn-primary" onClick={startNew}>
          <Plus size={16} /> Add Service
        </button>
      </div>

      {/* Form modal */}
      {editing && (
        <div className={styles.modal}>
          <div className={styles.modalCard}>
            <h2 className={styles.modalTitle}>{editing === 'new' ? 'New Service' : 'Edit Service'}</h2>
            <form onSubmit={handleSave} className={styles.modalForm}>
              <div className="form-group">
                <label className="form-label">Service Title *</label>
                <input className="form-input" name="title" value={form.title} onChange={handleChange} placeholder="e.g. Wedding Planning" />
              </div>
              <div className="form-group">
                <label className="form-label">Icon (Emoji)</label>
                <input className="form-input" name="icon" value={form.icon} onChange={handleChange} placeholder="💍" />
              </div>
              <div className="form-group">
                <label className="form-label">Description *</label>
                <textarea className="form-textarea" name="description" value={form.description} onChange={handleChange} rows={4} placeholder="Describe this service..." />
              </div>
              <div className="form-group">
                <label className="form-label">Sort Order</label>
                <input className="form-input" type="number" name="sort_order" value={form.sort_order} onChange={handleChange} min="0" />
              </div>
              <label className={styles.checkLabel}>
                <input type="checkbox" name="published" checked={form.published} onChange={handleChange} />
                <span>Published (visible on website)</span>
              </label>
              <div className={styles.modalActions}>
                <button type="button" className="btn-outline" onClick={() => setEditing(null)}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={saving}>
                  {saving ? <><div className="spinner" />Saving...</> : 'Save Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Services list */}
      {loading ? (
        <div style={{ display:'flex', justifyContent:'center', padding:'40px' }}>
          <div className="spinner" />
        </div>
      ) : services.length === 0 ? (
        <div className={styles.empty}>
          <p>No services found. Add your first service to get started.</p>
          <button className="btn-primary" onClick={startNew}><Plus size={16} />Add Service</button>
        </div>
      ) : (
        <div className={styles.list}>
          {services.map(svc => (
            <div key={svc.id} className={styles.listItem}>
              <span className={styles.itemIcon}>{svc.icon}</span>
              <div className={styles.itemInfo}>
                <span className={styles.itemTitle}>{svc.title}</span>
                <span className={styles.itemDesc}>{svc.description?.slice(0, 80)}...</span>
              </div>
              <div className={styles.itemActions}>
                <button className={styles.iconBtn} onClick={() => togglePublish(svc)} title={svc.published ? 'Unpublish' : 'Publish'}>
                  {svc.published ? <Eye size={16} /> : <EyeOff size={16} />}
                </button>
                <button className={styles.iconBtn} onClick={() => startEdit(svc)} title="Edit">
                  <Pencil size={16} />
                </button>
                <button className={`${styles.iconBtn} ${styles.iconBtnDanger}`} onClick={() => handleDelete(svc.id)} title="Delete">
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
