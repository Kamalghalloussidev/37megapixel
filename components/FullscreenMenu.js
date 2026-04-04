'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import Link from 'next/link'

export default function FullscreenMenu({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const menuItems = [
    { label: 'Accueil', href: '/', isAnchor: false },
    { label: 'Prestations', href: '/#services', isAnchor: true },
    { label: 'Portfolio', href: '/#portfolio', isAnchor: true },
    { label: 'Réalisations', href: '/realisations', isAnchor: false },
    { label: 'Studio', href: '/studio', isAnchor: false },
    { label: 'Tarifs', href: '/#tarifs', isAnchor: true },
    { label: 'Contact', href: '/contact', isAnchor: false }
  ]

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.3 }
    },
    exit: { 
      opacity: 0,
      transition: { duration: 0.3, delay: 0.3 }
    }
  }

  const menuVariants = {
    hidden: { x: '100%' },
    visible: {
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.6, 0.05, 0.01, 0.9]
      }
    },
    exit: {
      x: '100%',
      transition: {
        duration: 0.6,
        ease: [0.6, 0.05, 0.01, 0.9],
        delay: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: (i) => ({
      x: 0,
      opacity: 1,
      transition: {
        delay: 0.3 + i * 0.1,
        duration: 0.6,
        ease: [0.6, 0.05, 0.01, 0.9]
      }
    }),
    exit: {
      x: 50,
      opacity: 0,
      transition: { duration: 0.2 }
    }
  }

  const handleClick = (href, isAnchor) => {
    onClose()
    if (isAnchor && href.includes('#')) {
      // Pour les ancres, scroll vers la section
      setTimeout(() => {
        const target = href.split('#')[1]
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })
      }, 600)
    }
    // Pour les vrais liens (pages), Next.js Link s'en charge
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90]"
          />

          {/* Menu Panel */}
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 bottom-0 w-full md:w-[500px] bg-white z-[100] shadow-2xl"
          >
            <div className="h-full flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between px-8 py-8 border-b border-gray-200">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-2xl font-bold"
                >
                  Menu
                </motion.div>
                <motion.button
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  transition={{ delay: 0.4 }}
                  onClick={onClose}
                  className="w-12 h-12 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </motion.button>
              </div>

              {/* Menu Items */}
              <nav className="flex-1 flex flex-col justify-center px-12 space-y-2">
                {menuItems.map((item, i) => (
                  item.isAnchor ? (
                    <motion.button
                      key={item.href}
                      custom={i}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      onClick={() => handleClick(item.href, true)}
                      className="group text-left py-4 border-b border-gray-100 hover:border-green-600 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-4xl md:text-5xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                          {item.label}
                        </span>
                        <motion.span
                          initial={{ x: -10, opacity: 0 }}
                          whileHover={{ x: 0, opacity: 1 }}
                          className="text-2xl text-green-600"
                        >
                          →
                        </motion.span>
                      </div>
                    </motion.button>
                  ) : (
                    <motion.div
                      key={item.href}
                      custom={i}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      onClick={() => handleClick(item.href, false)}
                    >
                      <Link 
                        href={item.href}
                        className="group block py-4 border-b border-gray-100 hover:border-green-600 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-4xl md:text-5xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                            {item.label}
                          </span>
                          <motion.span
                            initial={{ x: -10, opacity: 0 }}
                            whileHover={{ x: 0, opacity: 1 }}
                            className="text-2xl text-green-600"
                          >
                            →
                          </motion.span>
                        </div>
                      </Link>
                    </motion.div>
                  )
                ))}
              </nav>

              {/* Footer */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="px-12 py-8 border-t border-gray-200 space-y-4"
              >
                <div className="text-sm font-medium text-gray-500">
                  Contactez-nous
                </div>
                <div className="space-y-2">
                  <a href="mailto:contact@37megapixels.com" className="block text-lg font-semibold hover:text-green-600 transition-colors">
                    contact@37megapixels.com
                  </a>
                  <a href="tel:06XXXXXXXX" className="block text-lg font-semibold hover:text-green-600 transition-colors">
                    06 XX XX XX XX
                  </a>
                </div>
                <div className="text-sm text-gray-500">
                  📍 Indre-et-Loire (37)
                </div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
