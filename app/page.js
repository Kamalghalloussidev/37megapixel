'use client'

import { motion, AnimatePresence } from 'framer-motion'
import IntroAnimation from '@/components/IntroAnimation'
import { useIntroAnimation } from '@/components/useIntroAnimation'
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
  const { shouldShowIntro, isComplete, handleComplete } = useIntroAnimation(true)

  return (
    <>
      {/* Animation d'introduction */}
      <AnimatePresence mode="wait">
        {shouldShowIntro && (
          <IntroAnimation onComplete={handleComplete} />
        )}
      </AnimatePresence>

      {/* Contenu principal - apparaît progressivement après l'intro */}
      <motion.main 
        className="min-h-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: isComplete ? 1 : 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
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
      </motion.main>
    </>
  )
}
