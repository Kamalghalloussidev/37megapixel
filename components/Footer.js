'use client'

import { motion } from 'framer-motion'

export default function Footer() {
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
          {/* CTA */}
          <motion.div variants={itemVariants}>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-8">
              Prêt à créer
              <br />
              quelque chose
              <br />
              d'extraordinaire ?
            </h2>
            <a
              href="mailto:contact@37megapixels.com"
              className="inline-block text-xl lg:text-2xl font-semibold underline underline-offset-8 hover:no-underline transition-all"
            >
              contact@37megapixels.com
            </a>
          </motion.div>

          {/* Liens */}
          <motion.div variants={itemVariants} className="lg:pt-12">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="text-sm font-semibold mb-4 text-gray-400">NAVIGATION</h3>
                <ul className="space-y-3">
                  <li><a href="#propos" className="text-base hover:text-gray-400 transition-colors">À propos</a></li>
                  <li><a href="#services" className="text-base hover:text-gray-400 transition-colors">Services</a></li>
                  <li><a href="#contact" className="text-base hover:text-gray-400 transition-colors">Contact</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold mb-4 text-gray-400">SUIVEZ-NOUS</h3>
                <ul className="space-y-3">
                  <li><a href="#" className="text-base hover:text-gray-400 transition-colors">Instagram</a></li>
                  <li><a href="#" className="text-base hover:text-gray-400 transition-colors">Behance</a></li>
                  <li><a href="#" className="text-base hover:text-gray-400 transition-colors">LinkedIn</a></li>
                </ul>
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
          className="pt-12 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <div className="text-2xl lg:text-3xl font-bold">37 MEGAPIXELS</div>
          <div className="text-sm text-gray-400">
            © 2026 37 Megapixels. Tous droits réservés.
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
