import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { updatePassword } from '../../lib/api.js'
import { ASSETS } from '../../lib/constants.js'
import toast from 'react-hot-toast'
import styles from './AdminLogin.module.css'

export default function AdminResetPassword() {
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match')
      return
    }
    setError('')
    setLoading(true)
    try {
      await updatePassword(password)
      toast.success('Password updated successfully!')
      navigate('/admin/dashboard')
    } catch {
      setError('Could not update password. Your reset link may have expired.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.bg} />
      <div className={styles.bgOverlay} />

      <div className={styles.card}>
        <div className={styles.logoWrap}>
          <img src={ASSETS.logo} alt="Karma Enterprise" className={styles.logo} />
          <div className={styles.logoText}>
            <span className={styles.logoMain}>Karma Enterprise</span>
            <span className={styles.logoSub}>Admin Dashboard</span>
          </div>
        </div>

        <div className={styles.divider} />
        <h2 className={styles.title}>Set New Password</h2>
        <p className={styles.subtitle}>Choose a strong password for your admin account</p>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          {error && <div className={styles.authError}>{error}</div>}

          <div className="form-group">
            <label className="form-label">New Password</label>
            <div className={styles.passWrap}>
              <input
                className="form-input"
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                style={{ paddingRight: '44px' }}
              />
              <button
                type="button"
                className={styles.passToggle}
                onClick={() => setShowPass(v => !v)}
                tabIndex={-1}
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input
              className="form-input"
              type={showPass ? 'text' : 'password'}
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
              placeholder="Re-enter password"
            />
          </div>

          <button type="submit" className={`btn-primary ${styles.submitBtn}`} disabled={loading}>
            {loading ? <><div className="spinner" /> Updating...</> : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  )
}
