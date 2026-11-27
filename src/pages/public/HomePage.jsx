import { useSiteContent } from '../../contexts/SiteContentContext.jsx'
import HeroSection from '../../components/public/HeroSection.jsx'
import AboutSection from '../../components/public/AboutSection.jsx'
import ServicesSection from '../../components/public/ServicesSection.jsx'
import PortfolioSection from '../../components/public/PortfolioSection.jsx'
import CEOSection from '../../components/public/CEOSection.jsx'
import WhyChooseSection from '../../components/public/WhyChooseSection.jsx'
import TestimonialsSection from '../../components/public/TestimonialsSection.jsx'
import ContactSection from '../../components/public/ContactSection.jsx'

export default function HomePage() {
  const { homepage, ceo } = useSiteContent()

  return (
    <>
      <HeroSection />
      {homepage?.show_about !== false && <AboutSection />}
      {homepage?.show_services !== false && <ServicesSection />}
      {homepage?.show_portfolio !== false && <PortfolioSection />}
      {homepage?.show_ceo !== false && ceo?.visible !== false && <CEOSection />}
      {homepage?.show_why_choose !== false && <WhyChooseSection />}
      <TestimonialsSection />
      <ContactSection />
    </>
  )
}
