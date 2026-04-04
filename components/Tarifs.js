'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const packs = [
  {
    name: 'Essentiel',
    price: 'Sur devis',
    description: 'Parfait pour les petits événements',
    features: [
      '2 heures de prestation',
      'Installation complète du studio',
      'Fond personnalisable',
      'Jusqu\'à 50 photos',
      'Galerie privée en ligne',
      'Déplacement inclus (37)'
    ],
    popular: false
  },
  {
    name: 'Premium',
    price: 'Sur devis',
    description: 'Le plus demandé pour les mariages',
    features: [
      '4 heures de prestation',
      'Installation complète du studio',
      '2 fonds au choix',
      'Photos illimitées',
      'Galerie privée + téléchargement',
      'Photo booth inclus',
      'Impressions instantanées',
      'Déplacement inclus (37)'
    ],
    popular: true
  },
  {
    name: 'Sur mesure',
    price: 'Contactez-nous',
    description: 'Pour les événements d\'exception',
    features: [
      'Durée flexible',
      'Installation sur mesure',
      'Décors personnalisés',
      'Photos illimitées',
      'Équipe dédiée',
      'Prestations additionnelles',
      'Post-production incluse',
      'Zone étendue possible'
    ],
    popular: false
  }
]

export default function Tarifs() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section id="tarifs" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-4 md:mb-6">
            Nos <span className="text-green-600">tarifs</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Des formules adaptées à tous vos événements
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {packs.map((pack) => (
            <motion.div
              key={pack.name}
              variants={itemVariants}
              className={`relative p-6 md:p-8 lg:p-10 bg-white border-2 transition-all duration-300 hover:shadow-2xl ${
                pack.popular
                  ? 'border-green-600 shadow-xl scale-105'
                  : 'border-gray-200 hover:border-green-600'
              }`}
            >
              {pack.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-green-600 text-white text-sm font-bold">
                  LE PLUS POPULAIRE
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-3xl font-bold mb-2">{pack.name}</h3>
                <p className="text-gray-600 text-sm">{pack.description}</p>
              </div>

              <div className="mb-8">
                <div className="text-4xl font-bold text-green-600">{pack.price}</div>
              </div>

              <ul className="space-y-4 mb-8">
                {pack.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block w-full py-4 text-center font-bold transition-all duration-300 ${
                  pack.popular
                    ? 'bg-green-600 text-white hover:bg-green-700'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                Demander un devis
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* Options supplémentaires */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 p-8 bg-gray-50"
        >
          <h3 className="text-2xl font-bold mb-6">Options supplémentaires</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <span className="text-green-600 text-2xl">📸</span>
              <div>
                <div className="font-semibold mb-1">Impressions instantanées</div>
                <div className="text-sm text-gray-600">Souvenirs imprimés sur place</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-green-600 text-2xl">🎨</span>
              <div>
                <div className="font-semibold mb-1">Décors personnalisés</div>
                <div className="text-sm text-gray-600">Fonds et accessoires sur mesure</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-green-600 text-2xl">🚗</span>
              <div>
                <div className="font-semibold mb-1">Déplacement longue distance</div>
                <div className="text-sm text-gray-600">Hors département 37</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
