import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Portfolio from '@/components/Portfolio'
import LatestArticles from '@/components/LatestArticles'
import ClientsSection from '@/components/ClientsSection'
import Testimonials from '@/components/Testimonials'
import Tarifs from '@/components/Tarifs'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <LatestArticles />
      <ClientsSection />
      <Testimonials />
      <Tarifs />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
