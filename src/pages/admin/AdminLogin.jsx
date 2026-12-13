import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Eye, EyeOff, ArrowLeft } from 'lucide-react'
import { signIn, resetPassword } from '../../lib/api.js'
import { ASSETS } from '../../lib/constants.js'
import toast from 'react-hot-toast'
import styles from './AdminLogin.module.css'

export default function AdminLogin() {
  const [mode, setMode] = useState('login') // 'login' | 'forgot'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  async function handleLogin(e) {
    e.preventDefault()
    const errs = {}
    if (!email.trim()) errs.email = 'Email is required'
    if (!password) errs.password = 'Password is required'
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setLoading(true)
    try {
      await signIn(email, password)
      toast.success('Signed in successfully! Welcome back.')
      navigate('/admin/dashboard')
    } catch (err) {
      setErrors({ auth: 'Invalid email or password. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  async function handleForgot(e) {
    e.preventDefault()
    if (!email.trim()) { setErrors({ email: 'Enter your email to reset password' }); return }
    setErrors({})
    setLoading(true)
    try {
      await resetPassword(email)
      toast.success('Password reset email sent! Check your inbox.')
      setMode('login')
    } catch (err) {
      toast.error('Could not send reset email. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      {/* Background */}
      <div className={styles.bg} />
      <div className={styles.bgOverlay} />

      <div className={styles.card}>
        <Link to="/" className={styles.backHomeLink}>
          <ArrowLeft size={15} />
          <span>Back to Website</span>
        </Link>

        {/* Logo */}
        <div className={styles.logoWrap}>
          <img src={ASSETS.logo} alt="Karma Enterprise" className={styles.logo} />
          <div className={styles.logoText}>
            <span className={styles.logoMain}>Karma Enterprise</span>
            <span className={styles.logoSub}>Admin Dashboard</span>
          </div>
        </div>

        <div className={styles.divider} />

        <h2 className={styles.title}>
          {mode === 'login' ? 'Welcome Back' : 'Reset Password'}
        </h2>
        <p className={styles.subtitle}>
          {mode === 'login'
            ? 'Sign in to manage your website content'
            : 'Enter your email to receive a reset link'}
        </p>

        {/* Login Form */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} className={styles.form} autoComplete="off" noValidate>
            {errors.auth && (
              <div className={styles.authError}>{errors.auth}</div>
            )}

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                className="form-input"
                type="email"
                name="admin_email"
                value={email}
                onChange={e => { setEmail(e.target.value); setErrors({}) }}
                placeholder="Enter your admin email"
                autoComplete="off"
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className={styles.passWrap}>
                <input
                  className="form-input"
                  type={showPass ? 'text' : 'password'}
                  name="admin_password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setErrors({}) }}
                  placeholder="••••••••"
                  autoComplete="new-password"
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
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>

            <button
              className={styles.forgotBtn}
              type="button"
              onClick={() => setMode('forgot')}
            >
              Forgot password?
            </button>

            <button
              type="submit"
              className={`btn-primary ${styles.submitBtn}`}
              disabled={loading}
            >
              {loading ? <><div className="spinner" /> Signing in...</> : 'Sign In'}
            </button>
          </form>
        )}

        {/* Forgot Password Form */}
        {mode === 'forgot' && (
          <form onSubmit={handleForgot} className={styles.form} noValidate>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                className="form-input"
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setErrors({}) }}
                placeholder="admin@example.com"
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <button
              type="submit"
              className={`btn-primary ${styles.submitBtn}`}
              disabled={loading}
            >
              {loading ? <><div className="spinner" /> Sending...</> : 'Send Reset Link'}
            </button>

            <button
              type="button"
              className={styles.backBtn}
              onClick={() => setMode('login')}
            >
              ← Back to Sign In
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
