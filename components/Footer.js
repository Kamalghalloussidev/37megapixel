'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Footer() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Traiter le formulaire
    console.log('Form submitted:', formData)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.6, 0.05, 0.01, 0.9]
      }
    }
  }

  return (
    <footer id="contact" className="bg-black text-white py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-20"
        >
          {/* Formulaire */}
          <motion.div variants={itemVariants}>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6 md:mb-8">
              Prêt à immortaliser
              <br />
              vos <span className="text-green-500">moments précieux</span> ?
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 mb-6 md:mb-8">
              Obtenez votre devis gratuit en 24h
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Votre nom *"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Votre email *"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Votre téléphone *"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <textarea
                  name="message"
                  placeholder="Parlez-nous de votre projet *"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none transition-colors resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full px-6 md:px-8 py-4 md:py-5 bg-green-600 text-white font-bold text-base md:text-lg hover:bg-green-700 transition-colors duration-300"
              >
                Obtenir mon devis gratuit
              </button>
            </form>

            {/* Bouton WhatsApp visible */}
            <div className="mt-6 md:mt-8">
              <div className="text-center text-gray-400 text-xs md:text-sm mb-3 md:mb-4">
                — OU —
              </div>
              <a
                href="https://wa.me/33642790685?text=Bonjour%20je%20souhaite%20me%20renseigner%20sur%20vos%20prestations"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 md:gap-3 w-full px-6 md:px-8 py-4 md:py-5 bg-green-500 hover:bg-green-600 text-white font-bold text-base md:text-lg transition-colors duration-300"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                <span>Réponse rapide sur WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Infos de contact */}
          <motion.div variants={itemVariants} className="lg:pt-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-semibold mb-4 text-gray-400">CONTACTEZ-NOUS DIRECTEMENT</h3>
                <div className="space-y-4">
                  <a
                    href="mailto:contact@37megapixels.com"
                    className="flex items-center gap-2 md:gap-3 text-lg md:text-xl font-semibold hover:text-green-500 transition-colors group"
                  >
                    <span className="text-2xl">📧</span>
                    <span>contact@37megapixels.com</span>
                  </a>
                  <a
                    href="tel:06XXXXXXXX"
                    className="flex items-center gap-3 text-xl font-semibold hover:text-green-500 transition-colors group"
                  >
                    <span className="text-2xl">📱</span>
                    <span>06 XX XX XX XX</span>
                  </a>
                  <a
                    href="https://wa.me/33642790685?text=Bonjour%20je%20souhaite%20me%20renseigner%20sur%20vos%20prestations"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-xl font-semibold text-green-500 hover:text-green-400 transition-colors group"
                  >
                    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    <span>Discuter sur WhatsApp</span>
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-4 text-gray-400">ZONE D'INTERVENTION</h3>
                <div className="text-gray-300 space-y-2">
                  <p className="flex items-start gap-2">
                    <span className="text-green-500">📍</span>
                    <span>Indre-et-Loire (37)</span>
                  </p>
                  <p className="text-sm text-gray-400">
                    Tours • Amboise • Chinon • Loches • Joué-lès-Tours et alentours
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-white/20">
                <h3 className="text-sm font-semibold mb-4 text-gray-400">NOS ATOUTS</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span className="text-sm">Déplacement inclus</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span className="text-sm">Installation rapide</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span className="text-sm">Livraison 48h</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span className="text-sm">Décor personnalisé</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="pt-12 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <div className="text-2xl lg:text-3xl font-bold">
            <span className="text-white">37 MEGA</span>
            <span className="text-green-500">PIXELS</span>
          </div>
          <div className="text-sm text-gray-400">
            © 2026 37 Megapixels. Tous droits réservés.
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
