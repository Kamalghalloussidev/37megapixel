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
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-8">
              Prêt à immortaliser
              <br />
              vos <span className="text-green-500">moments précieux</span> ?
            </h2>
            <p className="text-xl text-gray-400 mb-8">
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
                className="w-full px-8 py-5 bg-green-600 text-white font-bold text-lg hover:bg-green-700 transition-colors duration-300"
              >
                Obtenir mon devis gratuit
              </button>
            </form>
          </motion.div>

          {/* Infos de contact */}
          <motion.div variants={itemVariants} className="lg:pt-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-semibold mb-4 text-gray-400">CONTACTEZ-NOUS DIRECTEMENT</h3>
                <div className="space-y-4">
                  <a
                    href="mailto:contact@37megapixels.com"
                    className="flex items-center gap-3 text-xl font-semibold hover:text-green-500 transition-colors group"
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
                    href="https://wa.me/33XXXXXXXXX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-xl font-semibold hover:text-green-500 transition-colors group"
                  >
                    <span className="text-2xl">💬</span>
                    <span>WhatsApp</span>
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
