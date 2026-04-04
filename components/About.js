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
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6 md:mb-8">
              Une expérience
              <br />
              photo unique,
              <br />
              chez vous
            </h2>
          </motion.div>

          {/* Description */}
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              Notre studio photo mobile est conçu pour offrir une expérience professionnelle 
              sans contrainte de déplacement. Nous apportons tout le matériel nécessaire : 
              éclairages, fonds, accessoires…
            </p>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              Pour recréer un véritable studio, où que vous soyez dans le département de 
              l'Indre-et-Loire (37). Mariages, anniversaires, événements d'entreprise ou 
              séances personnalisées : chaque instant mérite d'être capturé avec qualité et créativité.
            </p>
            
            <motion.div
              variants={itemVariants}
              className="pt-8 space-y-4"
            >
              <div className="flex items-start gap-3">
                <span className="text-green-500 text-2xl">✔</span>
                <span className="text-lg">Qualité professionnelle</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-500 text-2xl">✔</span>
                <span className="text-lg">Installation rapide et discrète</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-500 text-2xl">✔</span>
                <span className="text-lg">Ambiance conviviale</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-500 text-2xl">✔</span>
                <span className="text-lg">Photos livrées rapidement en galerie privée</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
