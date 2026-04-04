'use client'

import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0])

  // Suivi de la souris
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const [isMouseMoving, setIsMouseMoving] = useState(false)
  
  // Suivi plus précis avec un spring plus rapide
  const springConfig = { damping: 20, stiffness: 200 }
  const circleX = useSpring(mouseX, springConfig)
  const circleY = useSpring(mouseY, springConfig)

  useEffect(() => {
    let timeoutId = null

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e
      const centerX = window.innerWidth / 2
      const centerY = window.innerHeight / 2
      
      // Suivi plus précis avec facteur augmenté
      const moveX = (clientX - centerX) * 0.25
      const moveY = (clientY - centerY) * 0.25
      
      mouseX.set(moveX)
      mouseY.set(moveY)
      
      // Détecter le mouvement
      setIsMouseMoving(true)
      
      // Réinitialiser le timeout
      if (timeoutId) clearTimeout(timeoutId)
      
      // Après 1.5 secondes sans mouvement, considérer que la souris est arrêtée
      timeoutId = setTimeout(() => {
        setIsMouseMoving(false)
      }, 1500)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [mouseX, mouseY])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1,
        ease: [0.6, 0.05, 0.01, 0.9]
      }
    }
  }

  return (
    <section 
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#FAFAFA]"
    >
      {/* Cercle animé en arrière-plan qui suit la souris */}
      <motion.div
        className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] lg:w-[700px] lg:h-[700px] rounded-full pointer-events-none transition-all duration-700"
        style={{ 
          x: circleX,
          y: circleY,
          backgroundColor: isMouseMoving ? 'rgba(0, 0, 0, 0.03)' : 'rgba(34, 197, 94, 0.08)'
        }}
        animate={{
          scale: isMouseMoving ? 1 : [1, 1.2, 1]
        }}
        transition={{
          scale: {
            duration: 2,
            repeat: isMouseMoving ? 0 : Infinity,
            ease: "easeInOut"
          }
        }}
      >
        {/* Effet pulse vert quand la souris est arrêtée */}
        {!isMouseMoving && (
          <motion.span 
            className="absolute inset-0 rounded-full bg-green-500 opacity-20"
            initial={{ scale: 1, opacity: 0.2 }}
            animate={{ scale: 1.3, opacity: 0 }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut"
            }}
          />
        )}
      </motion.div>

      {/* Contenu principal */}
      <motion.div
        style={{ opacity }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center"
      >
        <motion.h1 
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-[0.95] tracking-[-0.02em] mb-6 md:mb-8"
        >
          Le studio photo
          <br />
          <span className="text-green-600">qui vient à vous</span>
        </motion.h1>
        
        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-4 md:mb-6 leading-relaxed"
        >
          Studio photo mobile premium en Indre-et-Loire
        </motion.p>
        
        <motion.p
          variants={itemVariants}
          className="text-sm sm:text-base md:text-lg text-gray-500 max-w-3xl mx-auto mb-8 md:mb-12"
        >
          Mariage • Événement pro • Portrait • Photo Booth
        </motion.p>
        
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center w-full sm:w-auto px-4 sm:px-0"
        >
          <a
            href="#contact"
            className="group w-full sm:w-auto px-6 sm:px-8 md:px-10 py-4 md:py-5 bg-green-600 text-white font-bold text-base md:text-lg hover:bg-green-700 transition-all duration-300 relative overflow-hidden text-center"
          >
            <motion.div
              className="absolute inset-0 bg-black"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
            <span className="relative z-10 group-hover:text-white transition-colors">Réserver maintenant</span>
          </a>
          <a
            href="#tarifs"
            className="w-full sm:w-auto px-6 sm:px-8 md:px-10 py-4 md:py-5 border-2 border-black font-bold text-base md:text-lg hover:bg-black hover:text-white transition-all duration-300 text-center"
          >
            Voir les tarifs
          </a>
        </motion.div>
      </motion.div>

      {/* Indicateur de scroll */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-black rounded-full flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-black rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
