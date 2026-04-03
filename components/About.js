'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, 0.05, 0.01, 0.9]
      }
    }
  }

  return (
    <section id="propos" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          {/* Titre */}
          <motion.div variants={itemVariants}>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-8">
              L'art de créer
              <br />
              des expériences
              <br />
              mémorables
            </h2>
          </motion.div>

          {/* Description */}
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              Nous sommes une agence créative passionnée par le design et l'innovation. 
              Notre mission est de transformer vos idées en expériences visuelles qui marquent les esprits.
            </p>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              Avec une approche centrée sur l'utilisateur et un œil affûté pour les détails, 
              nous créons des identités de marque distinctives et des expériences digitales exceptionnelles.
            </p>
            
            <motion.div
              variants={itemVariants}
              className="pt-8 grid grid-cols-3 gap-8"
            >
              <div>
                <div className="text-4xl lg:text-5xl font-bold mb-2">150+</div>
                <div className="text-sm text-gray-600 font-medium">Projets</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl font-bold mb-2">50+</div>
                <div className="text-sm text-gray-600 font-medium">Clients</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl font-bold mb-2">8</div>
                <div className="text-sm text-gray-600 font-medium">Années</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
