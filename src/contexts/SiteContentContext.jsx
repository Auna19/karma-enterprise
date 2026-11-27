import { createContext, useContext, useEffect, useState } from 'react'
import {
  getHomepageContent,
  getServices,
  getPortfolioItems,
  getCEOProfile,
  getTestimonials,
  getSiteSettings,
} from '../lib/api.js'
import { ASSETS, CONTACT, SERVICES } from '../lib/constants.js'

const SiteContentContext = createContext(null)

const isSupabaseConfigured = () => {
  const url = import.meta.env.VITE_SUPABASE_URL
  return Boolean(url && !url.includes('placeholder') && url !== 'your_supabase_project_url')
}

export function SiteContentProvider({ children }) {
  const [homepage, setHomepage] = useState(null)
  const [services, setServices] = useState(SERVICES)
  const [portfolio, setPortfolio] = useState([])
  const [ceo, setCeo] = useState(null)
  const [testimonials, setTestimonials] = useState([])
  const [settings, setSettings] = useState({
    business_name: 'Karma Enterprise',
    tagline: 'Event Planning, Decoration, Catering Services and More',
    email: CONTACT.email,
    phone: CONTACT.phone,
    phone_alt: CONTACT.phoneAlt,
    whatsapp: CONTACT.whatsapp,
    instagram: CONTACT.instagram,
    facebook: CONTACT.facebook,
    logo_url: ASSETS.logo,
  })
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setLoaded(true)
      return
    }

    Promise.allSettled([
      getHomepageContent(),
      getServices(true),
      getPortfolioItems(true),
      getCEOProfile(),
      getTestimonials(true),
      getSiteSettings(),
    ]).then(([hpRes, svcRes, portRes, ceoRes, testRes, setRes]) => {
      if (hpRes.status === 'fulfilled' && hpRes.value) setHomepage(hpRes.value)
      if (svcRes.status === 'fulfilled' && svcRes.value?.length) setServices(svcRes.value)
      if (portRes.status === 'fulfilled' && portRes.value?.length) setPortfolio(portRes.value)
      if (ceoRes.status === 'fulfilled' && ceoRes.value) setCeo(ceoRes.value)
      if (testRes.status === 'fulfilled' && testRes.value?.length) setTestimonials(testRes.value)
      if (setRes.status === 'fulfilled' && setRes.value) {
        setSettings(prev => ({ ...prev, ...setRes.value }))
      }
      setLoaded(true)
    })
  }, [])

  return (
    <SiteContentContext.Provider value={{
      homepage,
      services,
      portfolio,
      ceo,
      testimonials,
      settings,
      loaded,
      isSupabaseConfigured: isSupabaseConfigured(),
    }}>
      {children}
    </SiteContentContext.Provider>
  )
}

export function useSiteContent() {
  return useContext(SiteContentContext)
}
