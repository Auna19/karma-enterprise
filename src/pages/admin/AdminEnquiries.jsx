import { useEffect, useState } from 'react'
import { Search, Trash2, ChevronDown, MessageSquare, Eye } from 'lucide-react'
import { getEnquiries, updateEnquiryStatus, updateEnquiryNote, deleteEnquiry } from '../../lib/api.js'
import toast from 'react-hot-toast'
import styles from './AdminEnquiries.module.css'

const STATUSES = ['all', 'new', 'contacted', 'in-progress', 'completed']

const STATUS_COLORS = {
  new: '#10b981',
  contacted: '#3b82f6',
  'in-progress': '#f59e0b',
  completed: '#6b7280',
}

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [noteInput, setNoteInput] = useState('')

  async function load() {
    setLoading(true)
    try {
      const data = await getEnquiries({ status: statusFilter, search })
      setEnquiries(data)
    } catch (err) {
      toast.error('Failed to load enquiries')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [statusFilter, search])

  async function changeStatus(id, status) {
    try {
      await updateEnquiryStatus(id, status)
      setEnquiries(e => e.map(x => x.id === id ? { ...x, status } : x))
      if (selected?.id === id) setSelected(s => ({ ...s, status }))
      toast.success('Status updated')
    } catch { toast.error('Failed to update status') }
  }

  async function saveNote(id) {
    try {
      await updateEnquiryNote(id, noteInput)
      setEnquiries(e => e.map(x => x.id === id ? { ...x, notes: noteInput } : x))
      if (selected?.id === id) setSelected(s => ({ ...s, notes: noteInput }))
      toast.success('Note saved')
    } catch { toast.error('Failed to save note') }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this enquiry? This cannot be undone.')) return
    try {
      await deleteEnquiry(id)
      setEnquiries(e => e.filter(x => x.id !== id))
      if (selected?.id === id) setSelected(null)
      toast.success('Enquiry deleted')
    } catch { toast.error('Failed to delete enquiry') }
  }

  function openDetail(enq) {
    setSelected(enq)
    setNoteInput(enq.notes || '')
  }

  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <div>
          <h1 className={styles.title}>Enquiries</h1>
          <p className={styles.sub}>{enquiries.length} enquiry{enquiries.length !== 1 ? 's' : ''} found</p>
        </div>
      </div>

      {/* Filters */}
      <div className={styles.filters}>
        <div className={styles.searchWrap}>
          <Search size={16} className={styles.searchIcon} />
          <input
            className={styles.searchInput}
            placeholder="Search by name or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className={styles.statusFilters}>
          {STATUSES.map(s => (
            <button
              key={s}
              className={`${styles.statusBtn} ${statusFilter === s ? styles.statusActive : ''}`}
              onClick={() => setStatusFilter(s)}
            >
              {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.layout}>
        {/* List */}
        <div className={styles.list}>
          {loading ? (
            <div className={styles.loading}><div className="spinner" /></div>
          ) : enquiries.length === 0 ? (
            <div className={styles.empty}>
              <MessageSquare size={40} />
              <p>No enquiries found.</p>
            </div>
          ) : (
            enquiries.map(enq => (
              <button
                key={enq.id}
                className={`${styles.listItem} ${selected?.id === enq.id ? styles.listItemActive : ''}`}
                onClick={() => openDetail(enq)}
              >
                <div className={styles.listTop}>
                  <span className={styles.listName}>{enq.full_name}</span>
                  <span className={styles.listDate}>
                    {new Date(enq.created_at).toLocaleDateString('en-GB', { day:'numeric', month:'short' })}
                  </span>
                </div>
                <div className={styles.listMeta}>
                  <span className={styles.listType}>{enq.event_type}</span>
                  <span className={styles.listStatus} style={{ '--sc': STATUS_COLORS[enq.status] || '#6b7280' }}>
                    {enq.status}
                  </span>
                </div>
              </button>
            ))
          )}
        </div>

        {/* Detail panel */}
        {selected ? (
          <div className={styles.detail}>
            <div className={styles.detailHead}>
              <h2 className={styles.detailName}>{selected.full_name}</h2>
              <div className={styles.detailActions}>
                <select
                  className={styles.statusSelect}
                  value={selected.status}
                  onChange={e => changeStatus(selected.id, e.target.value)}
                >
                  {STATUSES.filter(s => s !== 'all').map(s => (
                    <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                  ))}
                </select>
                <button className={styles.deleteBtn} onClick={() => handleDelete(selected.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            <div className={styles.detailGrid}>
              {[
                { label: 'Email', value: selected.email, href: `mailto:${selected.email}` },
                { label: 'Phone', value: selected.phone, href: `tel:${selected.phone}` },
                { label: 'Event Type', value: selected.event_type },
                { label: 'Package Tier', value: selected.event_package || 'Not specified' },
                { label: 'Event Date', value: selected.event_date || 'Not specified' },
                { label: 'Location', value: selected.event_location || 'Not specified' },
                { label: 'Guest Count', value: selected.guest_count || 'Not specified' },
                { label: 'Submitted', value: new Date(selected.created_at).toLocaleString('en-GB') },
              ].map(({ label, value, href }) => (
                <div key={label} className={styles.detailField}>
                  <span className={styles.detailFieldLabel}>{label}</span>
                  {href ? (
                    <a href={href} className={styles.detailFieldValue} style={{ color: 'var(--gold)' }}>{value}</a>
                  ) : (
                    <span className={styles.detailFieldValue}>{value}</span>
                  )}
                </div>
              ))}
            </div>

            <div className={styles.detailMessage}>
              <span className={styles.detailFieldLabel}>Message</span>
              <p>{selected.message}</p>
            </div>

            <div className={styles.noteSection}>
              <span className={styles.detailFieldLabel}>Internal Notes</span>
              <textarea
                className="form-textarea"
                value={noteInput}
                onChange={e => setNoteInput(e.target.value)}
                placeholder="Add internal notes about this enquiry..."
                rows={3}
              />
              <button
                className="btn-primary"
                style={{ marginTop: '8px', fontSize: '0.75rem', padding: '10px 20px' }}
                onClick={() => saveNote(selected.id)}
              >
                Save Note
              </button>
            </div>

            {/* Quick contact CTA */}
            <div className={styles.contactCTAs}>
              <a href={`mailto:${selected.email}`} className="btn-outline" style={{ fontSize: '0.75rem', padding: '10px 16px' }}>
                Send Email
              </a>
              <a href={`https://wa.me/${selected.phone?.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="btn-primary" style={{ fontSize: '0.75rem', padding: '10px 16px' }}>
                WhatsApp
              </a>
              <a href={`tel:${selected.phone}`} className="btn-ghost" style={{ fontSize: '0.75rem', padding: '10px 16px' }}>
                Call
              </a>
            </div>
          </div>
        ) : (
          <div className={styles.detailEmpty}>
            <Eye size={32} />
            <p>Select an enquiry to view details</p>
          </div>
        )}
      </div>
    </div>
  )
}
