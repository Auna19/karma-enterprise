import { useEffect, useState } from 'react'
import { MessageSquare, Briefcase, FolderOpen, Image, TrendingUp } from 'lucide-react'
import { getDashboardStats, getEnquiries } from '../../lib/api.js'
import styles from './AdminDashboard.module.css'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [recentEnquiries, setRecentEnquiries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const [s, e] = await Promise.all([
          getDashboardStats(),
          getEnquiries(),
        ])
        setStats(s)
        setRecentEnquiries(e.slice(0, 5))
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const statCards = [
    { label: 'Total Enquiries', value: stats?.totalEnquiries ?? '—', icon: MessageSquare, color: 'var(--gold)' },
    { label: 'New Enquiries', value: stats?.newEnquiries ?? '—', icon: TrendingUp, color: '#10b981' },
    { label: 'Published Services', value: stats?.publishedServices ?? '—', icon: Briefcase, color: 'var(--gold-light)' },
    { label: 'Portfolio Projects', value: stats?.publishedProjects ?? '—', icon: FolderOpen, color: 'var(--gold)' },
  ]

  const statusColors = {
    new: '#10b981',
    contacted: '#3b82f6',
    'in-progress': '#f59e0b',
    completed: '#6b7280',
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Dashboard</h1>
        <p className={styles.pageSub}>Welcome back — here's what's happening with your website.</p>
      </div>

      {/* Stats */}
      <div className={styles.statsGrid}>
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className={styles.statCard}>
            <div className={styles.statCardIcon} style={{ '--c': color }}>
              <Icon size={20} />
            </div>
            <div>
              <div className={styles.statValue}>{loading ? '...' : value}</div>
              <div className={styles.statLabel}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Enquiries */}
      <div className={styles.section}>
        <div className={styles.sectionHead}>
          <h3 className={styles.sectionTitle}>Recent Enquiries</h3>
          <a href="/admin/enquiries" className={styles.sectionLink}>View all →</a>
        </div>

        {loading ? (
          <div className={styles.loading}><div className="spinner" /></div>
        ) : recentEnquiries.length === 0 ? (
          <div className={styles.empty}>
            <MessageSquare size={32} />
            <p>No enquiries yet. When visitors submit the contact form, they'll appear here.</p>
          </div>
        ) : (
          <div className={styles.table}>
            <div className={styles.tableHead}>
              <span>Name</span>
              <span>Event Type</span>
              <span>Date</span>
              <span>Status</span>
            </div>
            {recentEnquiries.map(e => (
              <div key={e.id} className={styles.tableRow}>
                <div>
                  <div className={styles.clientName}>{e.full_name}</div>
                  <div className={styles.clientEmail}>{e.email}</div>
                </div>
                <span className={styles.eventType}>{e.event_type}</span>
                <span className={styles.date}>
                  {new Date(e.created_at).toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'2-digit' })}
                </span>
                <span className={styles.statusBadge} style={{ '--sc': statusColors[e.status] || '#6b7280' }}>
                  {e.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Quick Actions</h3>
        <div className={styles.quickActions}>
          {[
            { label: 'Manage Enquiries', href: '/admin/enquiries', desc: 'View and respond to client enquiries' },
            { label: 'Update Portfolio', href: '/admin/portfolio', desc: 'Add or edit event portfolio projects' },
            { label: 'Edit Services', href: '/admin/services', desc: 'Update your service offerings' },
            { label: 'Media Library', href: '/admin/media', desc: 'Upload photos and videos' },
          ].map(({ label, href, desc }) => (
            <a key={label} href={href} className={styles.qaCard}>
              <span className={styles.qaLabel}>{label}</span>
              <span className={styles.qaDesc}>{desc}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
