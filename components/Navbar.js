'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import FullscreenMenu from './FullscreenMenu'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const { scrollY } = useScroll()
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(250, 250, 250, 0)', 'rgba(250, 250, 250, 0.95)']
  )

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Animation de la bordure verte : longueur de 0 à 100%
  const borderProgress = useTransform(scrollY, [0, 100], [0, 100])

  const menuItems = [
    { label: 'Prestations', href: '/#services', isAnchor: true },
    { label: 'Portfolio', href: '/#portfolio', isAnchor: true },
    { label: 'Réalisations', href: '/realisations', isAnchor: false },
    { label: 'Studio', href: '/studio', isAnchor: false },
    { label: 'Tarifs', href: '/#tarifs', isAnchor: true },
    { label: 'Contact', href: '/contact', isAnchor: false }
  ]

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'px-4 md:px-8 lg:px-12 pt-4' : ''
        }`}
      >
        <motion.div
          style={{ 
            backgroundColor: isScrolled ? 'rgba(250, 250, 250, 0.95)' : backgroundColor 
          }}
          className={`relative transition-all duration-500 ${
            isScrolled 
              ? 'rounded-[2rem] md:rounded-[2.5rem] backdrop-blur-lg shadow-lg max-w-6xl mx-auto border-2 border-green-600' 
              : 'backdrop-blur-lg shadow-sm'
          }`}
        >
          
          <div className={`${isScrolled ? 'max-w-6xl mx-auto' : 'max-w-7xl mx-auto'} px-6 lg:px-12`}>
            <div className="flex items-center justify-between h-20 lg:h-24">
              {/* Logo */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex items-center"
              >
                <Link href="/">
                  <img 
                    src="/assets/logo-transparent.png" 
                    alt="37 MEGAPIXELS" 
                    className="h-16 sm:h-20 md:h-24 lg:h-28 xl:h-32 w-auto cursor-pointer"
                  />
                </Link>
              </motion.div>

              {/* Menu Desktop */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="hidden lg:flex items-center space-x-8 xl:space-x-12"
              >
                {menuItems.map((item) => (
                  item.isAnchor ? (
                    <a
                      key={item.href}
                      href={item.href}
                      className="text-sm xl:text-base font-medium hover:text-green-600 transition-colors duration-300"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-sm xl:text-base font-medium hover:text-green-600 transition-colors duration-300"
                    >
                      {item.label}
                    </Link>
                  )
                ))}
                <Link
                  href="/contact"
                  className="px-6 py-3 bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors duration-300"
                >
                  Réserver
                </Link>
              </motion.div>

              {/* Menu Burger */}
              <motion.button
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                onClick={() => setMenuOpen(true)}
                className="lg:hidden flex flex-col items-center justify-center w-12 h-12 space-y-1.5 group"
              >
                <span className="block w-7 h-0.5 bg-black group-hover:bg-green-600 transition-colors"></span>
                <span className="block w-7 h-0.5 bg-black group-hover:bg-green-600 transition-colors"></span>
                <span className="block w-7 h-0.5 bg-black group-hover:bg-green-600 transition-colors"></span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.nav>

      {/* Fullscreen Menu */}
      <FullscreenMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
