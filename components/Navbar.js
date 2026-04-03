'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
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

  const menuItems = ['À propos', 'Services', 'Contact']

  return (
    <motion.nav
      style={{ backgroundColor }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'backdrop-blur-lg shadow-sm' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl lg:text-2xl font-bold tracking-tight"
          >
            37MP
          </motion.div>

          {/* Menu Desktop */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="hidden md:flex items-center space-x-8 lg:space-x-12"
          >
            {menuItems.map((item, index) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace('à ', '')}`}
                className="text-sm lg:text-base font-medium hover:opacity-60 transition-opacity duration-300"
              >
                {item}
              </a>
            ))}
          </motion.div>

          {/* Menu Mobile */}
          <div className="md:hidden">
            <button className="text-sm font-medium">Menu</button>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
