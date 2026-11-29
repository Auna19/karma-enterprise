import { useState, useEffect } from 'react'
import { Phone, Mail, MessageCircle, Instagram, Facebook } from 'lucide-react'
import { CONTACT } from '../../lib/constants.js'
import { submitEnquiry } from '../../lib/api.js'
import { useSiteContent } from '../../contexts/SiteContentContext.jsx'
import toast from 'react-hot-toast'
import styles from './ContactSection.module.css'

const EVENT_TYPES = [
  'Wedding', 'Engagement Ceremony', 'Birthday Celebration', 'Corporate Event',
  'Private Party', 'Cultural Celebration', 'Other'
]

const PACKAGE_TIERS = ['Basic', 'Premium', 'Luxury']

const initForm = {
  fullName: '', phone: '', email: '', eventType: '', eventPackage: '', eventDate: '',
  eventLocation: '', guestCount: '', message: ''
}

export default function ContactSection() {
  const [form, setForm] = useState(initForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const { settings } = useSiteContent()

  useEffect(() => {
    function onSelectPackage(e) {
      if (PACKAGE_TIERS.includes(e.detail)) {
        setSubmitted(false)
        setForm(f => ({ ...f, eventPackage: e.detail }))
        setErrors(er => ({ ...er, eventPackage: '' }))
      }
    }
    window.addEventListener('karma:selectPackage', onSelectPackage)
    return () => window.removeEventListener('karma:selectPackage', onSelectPackage)
  }, [])

  const email = settings?.email || CONTACT.email
  const phone = settings?.phone || CONTACT.phone
  const phoneAlt = settings?.phone_alt || CONTACT.phoneAlt
  const whatsapp = settings?.whatsapp || CONTACT.whatsapp
  const instagram = settings?.instagram || CONTACT.instagram
  const facebook = settings?.facebook || CONTACT.facebook

  function validate() {
    const e = {}
    if (!form.fullName.trim()) e.fullName = 'Full name is required'
    if (!form.phone.trim()) e.phone = 'Phone number is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.eventType) e.eventType = 'Please select an event type'
    if (!form.message.trim()) e.message = 'Please tell us about your event'
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setLoading(true)
    try {
      await submitEnquiry(form)
      setSubmitted(true)
      setForm(initForm)
      toast.success('Your enquiry has been submitted! We\'ll be in touch soon.')
    } catch (err) {
      console.error(err)
      const detail = err?.message ? ` (${err.message})` : ''
      toast.error(`Something went wrong${detail}. Please try WhatsApp or email us directly.`)
    } finally {
      setLoading(false)
    }
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
  }

  return (
    <section id="contact" className={`section-py ${styles.contact}`}>
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div>
            <span className="section-label">Get In Touch</span>
            <span className="gold-line" />
            <h2>
              Let's Plan Something<br />
              <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Beautiful Together</em>
            </h2>
          </div>
          <p className={styles.headerSub}>
            Tell us about your vision. Whether you have every detail planned or just a dream
            in mind, we're here to bring it to life. Reach out through the form or contact us
            directly — we respond promptly to every enquiry.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Contact info */}
          <div className={styles.info}>
            {/* Contact channels */}
            <div className={styles.channels}>
              <a href={`tel:${phone.replace(/\s+/g, '')}`} className={styles.channel}>
                <div className={styles.channelIcon}><Phone size={20} strokeWidth={1.75} /></div>
                <div>
                  <span className={styles.channelLabel}>Call Us</span>
                  <span className={styles.channelValue}>{phone}</span>
                </div>
              </a>

              <a href={`mailto:${email}`} className={styles.channel}>
                <div className={styles.channelIcon}><Mail size={20} strokeWidth={1.75} /></div>
                <div>
                  <span className={styles.channelLabel}>Email Us</span>
                  <span className={styles.channelValue}>{email}</span>
                </div>
              </a>

              <a href={whatsapp} target="_blank" rel="noreferrer" className={styles.channel}>
                <div className={styles.channelIcon}><MessageCircle size={20} strokeWidth={1.75} /></div>
                <div>
                  <span className={styles.channelLabel}>WhatsApp</span>
                  <span className={styles.channelValue}>Send us a message</span>
                </div>
              </a>

              <a href={instagram} target="_blank" rel="noreferrer" className={styles.channel}>
                <div className={styles.channelIcon}><Instagram size={20} strokeWidth={1.75} /></div>
                <div>
                  <span className={styles.channelLabel}>Instagram</span>
                  <span className={styles.channelValue}>@karmaa_enterprise</span>
                </div>
              </a>

              <a href={facebook} target="_blank" rel="noreferrer" className={styles.channel}>
                <div className={styles.channelIcon}><Facebook size={20} strokeWidth={1.75} /></div>
                <div>
                  <span className={styles.channelLabel}>Facebook</span>
                  <span className={styles.channelValue}>Karma Enterprise</span>
                </div>
              </a>
            </div>

            {/* WhatsApp CTA */}
            <a href={whatsapp} target="_blank" rel="noreferrer"
              className={`btn-primary ${styles.whatsappBtn}`}>
              <MessageCircle size={18} />
              Chat on WhatsApp Now
            </a>
          </div>

          {/* Enquiry Form */}
          <div className={styles.formWrap}>
            {submitted ? (
              <div className={styles.successState}>
                <div className={styles.successIcon}>✓</div>
                <h3>Enquiry Received!</h3>
                <p>
                  Thank you for reaching out to Karma Enterprise. We've received your
                  event enquiry and will be in touch with you shortly.
                </p>
                <button className="btn-outline" onClick={() => setSubmitted(false)}>
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className={styles.formGrid}>
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input
                      className="form-input"
                      name="fullName" value={form.fullName}
                      onChange={handleChange} placeholder="Your full name"
                    />
                    {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input
                      className="form-input"
                      name="phone" value={form.phone}
                      onChange={handleChange} placeholder="+234..."
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>

                  <div className="form-group" style={{ gridColumn: '1/-1' }}>
                    <label className="form-label">Email Address *</label>
                    <input
                      className="form-input"
                      type="email" name="email" value={form.email}
                      onChange={handleChange} placeholder="your@email.com"
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Event Type *</label>
                    <select
                      className="form-select"
                      name="eventType" value={form.eventType}
                      onChange={handleChange}
                    >
                      <option value="">Select event type</option>
                      {EVENT_TYPES.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    {errors.eventType && <span className="form-error">{errors.eventType}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Event Package</label>
                    <select
                      className="form-select"
                      name="eventPackage" value={form.eventPackage}
                      onChange={handleChange}
                    >
                      <option value="">Select package tier</option>
                      {PACKAGE_TIERS.map(tier => (
                        <option key={tier} value={tier}>{tier}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Preferred Date</label>
                    <input
                      className="form-input"
                      type="date" name="eventDate" value={form.eventDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Event Location</label>
                    <input
                      className="form-input"
                      name="eventLocation" value={form.eventLocation}
                      onChange={handleChange} placeholder="City or venue"
                    />
                  </div>

                  <div className="form-group" style={{ gridColumn: '1/-1' }}>
                    <label className="form-label">Estimated Guests</label>
                    <input
                      className="form-input"
                      type="number" name="guestCount" value={form.guestCount}
                      onChange={handleChange} placeholder="e.g. 150"
                      min="1"
                    />
                  </div>

                  <div className="form-group" style={{ gridColumn: '1/-1' }}>
                    <label className="form-label">Tell Us About Your Event *</label>
                    <textarea
                      className="form-textarea"
                      name="message" value={form.message}
                      onChange={handleChange}
                      placeholder="Describe your vision, theme ideas, special requirements..."
                      rows={5}
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  disabled={loading}
                  style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}
                >
                  {loading ? (
                    <><div className="spinner" /> Submitting...</>
                  ) : (
                    'Submit Event Enquiry'
                  )}
                </button>

                <p style={{ fontSize: '0.75rem', color: 'var(--gray-200)', marginTop: '12px', textAlign: 'center' }}>
                  We respond to all enquiries within 24 hours.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
