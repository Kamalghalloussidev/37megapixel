'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

/**
 * Composant de transition entre sections
 * Crée un effet de profondeur et de fluidité lors du scroll
 */
export default function SectionTransition({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  // Transformations pour créer une expérience fluide
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.8])
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 1.02])
  const y = useTransform(scrollYProgress, [0, 1], ['5%', '-5%'])

  return (
    <motion.div
      ref={ref}
      style={{
        opacity,
        scale,
        y
      }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-50px" }}
      transition={{
        duration: 1,
        delay,
        ease: [0.6, 0.05, 0.01, 0.9]
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
