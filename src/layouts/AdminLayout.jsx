import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { signOut } from '../lib/api.js'
import { useAuth } from '../contexts/AuthContext.jsx'
import {
  LayoutDashboard, MessageSquare, Briefcase, Image, User, Home,
  Star, FolderOpen, Settings, LogOut, Menu, X, ChevronRight
} from 'lucide-react'
import { ASSETS } from '../lib/constants.js'
import styles from './AdminLayout.module.css'

const navItems = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/enquiries', icon: MessageSquare, label: 'Enquiries' },
  { to: '/admin/services',  icon: Briefcase,     label: 'Services' },
  { to: '/admin/portfolio', icon: FolderOpen,    label: 'Portfolio' },
  { to: '/admin/ceo',       icon: User,          label: 'CEO Profile' },
  { to: '/admin/homepage',  icon: Home,          label: 'Homepage' },
  { to: '/admin/testimonials', icon: Star,       label: 'Testimonials' },
  { to: '/admin/media',     icon: Image,         label: 'Media Library' },
  { to: '/admin/settings',  icon: Settings,      label: 'Settings' },
]

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate('/admin/login')
  }

  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ''}`}>
        <div className={styles.sidebarHeader}>
          <img src={ASSETS.logo} alt="Karma Enterprise" className={styles.logo} />
          <button className={styles.closeSidebar} onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className={styles.nav}>
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `${styles.navItem} ${isActive ? styles.navActive : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              <Icon size={18} />
              <span>{label}</span>
              <ChevronRight size={14} className={styles.navArrow} />
            </NavLink>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.userInfo}>
            <div className={styles.userAvatar}>{user?.email?.[0]?.toUpperCase()}</div>
            <div>
              <div className={styles.userEmail}>{user?.email}</div>
              <div className={styles.userRole}>Administrator</div>
            </div>
          </div>
          <button className={styles.signOutBtn} onClick={handleSignOut}>
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div className={styles.overlay} onClick={() => setSidebarOpen(false)} />}

      {/* Main Content */}
      <div className={styles.main}>
        <header className={styles.topbar}>
          <button className={styles.menuBtn} onClick={() => setSidebarOpen(true)}>
            <Menu size={20} />
          </button>
          <div className={styles.topbarTitle}>
            <span className={styles.brandName}>Karma Enterprise</span>
            <span className={styles.brandSub}>Admin Dashboard</span>
          </div>
          <a href="/" target="_blank" rel="noreferrer" className={styles.viewSiteBtn}>
            View Website ↗
          </a>
        </header>

        <div className={styles.content}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
