import { useState, useEffect } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { signOut } from '../lib/api.js'
import { useAuth } from '../contexts/AuthContext.jsx'
import toast from 'react-hot-toast'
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
  const [showSignOutModal, setShowSignOutModal] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!showSignOutModal) return
    function onKeyDown(e) {
      if (e.key === 'Escape' && !signingOut) setShowSignOutModal(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [showSignOutModal, signingOut])

  async function handleSignOut() {
    setSigningOut(true)
    try {
      await signOut()
      setShowSignOutModal(false)
      toast.success('Signed out successfully.')
      navigate('/admin/login')
    } catch (err) {
      toast.error('Could not sign out. Please try again.')
    } finally {
      setSigningOut(false)
    }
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
          <button className={styles.signOutBtn} onClick={() => setShowSignOutModal(true)}>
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

      {/* Sign Out Confirmation Modal */}
      {showSignOutModal && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="signout-modal-title"
          onClick={() => !signingOut && setShowSignOutModal(false)}
        >
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalIcon}>
              <LogOut size={22} />
            </div>
            <h2 id="signout-modal-title" className={styles.modalTitle}>Sign Out</h2>
            <p className={styles.modalDesc}>
              Are you sure you want to sign out of the Karma Enterprise admin dashboard?
            </p>
            <div className={styles.modalActions}>
              <button
                type="button"
                className={styles.modalCancelBtn}
                onClick={() => setShowSignOutModal(false)}
                disabled={signingOut}
              >
                Cancel
              </button>
              <button
                type="button"
                className={styles.modalConfirmBtn}
                onClick={handleSignOut}
                disabled={signingOut}
              >
                {signingOut ? 'Signing Out...' : 'Yes, Sign Out'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
