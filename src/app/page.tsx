import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import MenuSection from '@/components/menu-section'
import FlavorsSection from '@/components/flavors-section'
import AboutSection from '@/components/about-section'
import TestimonialsSection from '@/components/testimonials-section'
import ContactSection from '@/components/contact-section'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <MenuSection />
      <FlavorsSection />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
