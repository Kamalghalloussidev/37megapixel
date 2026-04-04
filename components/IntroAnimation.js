'use client'

import { motion, useAnimation } from 'framer-motion'
import { useEffect, useState } from 'react'
import config from '@/config/introAnimationConfig'

export default function IntroAnimation({ onComplete, onSkip }) {
  const [isComplete, setIsComplete] = useState(false)
  const [showSkipButton, setShowSkipButton] = useState(false)
  const [showText, setShowText] = useState(false)
  const [explodeText, setExplodeText] = useState(false)
  const [circleSize, setCircleSize] = useState({ initial: 400, final: 1000 })
  const controls = useAnimation()

  // Adapter la taille du cercle selon la taille d'écran
  useEffect(() => {
    const updateSize = () => {
      const isMobile = window.innerWidth < 768
      setCircleSize({
        initial: isMobile ? 200 : 400,
        final: isMobile ? 500 : 1000
      })
    }
    
    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [])

  // Afficher le bouton "Passer" selon la config
  useEffect(() => {
    if (!config.ux.allowSkip) return
    const timer = setTimeout(() => setShowSkipButton(true), config.duration.skipButtonDelay)
    return () => clearTimeout(timer)
  }, [])

  // Afficher le texte après un court délai
  useEffect(() => {
    const timer = setTimeout(() => setShowText(true), 800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const runAnimation = async () => {
      const { duration, easings, physics } = config
      
      // Calculer les vraies positions en pixels basées sur l'écran du client
      const screenHeight = window.innerHeight
      const screenCenter = 0 // La div parente centre déjà la boule (0 = centre parfait)
      const bottomPosition = screenHeight * physics.bottomOffset // Position basse
      
      // Séquence d'animation complète
      await controls.start({
        y: [
          -screenHeight,      // Position de départ (hors écran en haut)
          bottomPosition,     // Descend vers le bas
          screenCenter,       // Remonte AU CENTRE EXACT (0 = centre de l'écran)
          screenCenter,       // Reste au centre
          screenCenter,       // Reste au centre
          screenCenter,       // Reste au centre
          screenCenter        // Position finale au centre
        ],
        transition: {
          duration: duration.bounce,
          times: [0, 0.45, 0.65, 0.75, 0.85, 0.90, 1],
          ease: [
            easings.bounceDrop,
            easings.elasticRise,
            easings.bounceDrop,
            easings.elasticRise,
            easings.softBounce,
            easings.smoothFinish
          ]
        }
      })

      // Attendre que la boule arrive au centre
      await new Promise(resolve => setTimeout(resolve, 200))
      
      // Déclencher l'explosion du texte
      setExplodeText(true)
      
      // Attendre la fin de l'explosion
      await new Promise(resolve => setTimeout(resolve, 800))
      
      // Marquer comme terminé
      setIsComplete(true)
      
      // Notifier le parent après un court délai
      setTimeout(() => {
        if (onComplete) onComplete()
      }, duration.colorTransition * 1000)
    }

    runAnimation()
  }, [controls, onComplete])

  const handleSkip = () => {
    setExplodeText(true)
    setTimeout(() => {
      setIsComplete(true)
      controls.stop()
      if (onSkip) onSkip()
      else if (onComplete) onComplete()
    }, 500)
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isComplete ? 0 : 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      style={{ pointerEvents: isComplete ? 'none' : 'auto' }}
      className="fixed inset-0 z-50 flex items-center justify-center"
    >
      {/* Fond noir qui devient transparent */}
      <motion.div
        initial={{ backgroundColor: config.colors.backgroundStart }}
        animate={{ 
          backgroundColor: isComplete ? config.colors.backgroundEnd : config.colors.backgroundStart
        }}
        transition={{ 
          duration: config.duration.backgroundFade, 
          ease: 'easeInOut', 
          delay: isComplete ? 0 : config.duration.bounce 
        }}
        className="absolute inset-0"
      />

      {/* Bouton "Passer" */}
      {config.ux.allowSkip && showSkipButton && !isComplete && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          onClick={handleSkip}
          className="absolute bottom-8 right-8 md:bottom-12 md:right-12 px-6 py-3 text-sm font-medium text-white/70 hover:text-white border border-white/20 hover:border-white/40 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-105 z-10"
          aria-label="Passer l'animation"
        >
          Passer
        </motion.button>
      )}

      {/* Boule animée avec effet squash/stretch */}
      <motion.div
        animate={controls}
        style={{
          position: 'absolute',
          left: '50%',
          x: '-50%'
        }}
        className="relative"
      >
        <motion.div
          animate={{
            // Couleur : vert vif → gris doux
            backgroundColor: isComplete 
              ? config.colors.final 
              : config.colors.initial,
            // Effet squash/stretch pendant les rebonds
            scaleY: config.squashStretch.enabled ? config.squashStretch.scaleY : 1,
            scaleX: config.squashStretch.enabled ? config.squashStretch.scaleX : 1,
            // Taille finale plus grande pour correspondre au cercle du Hero
            width: isComplete 
              ? [`${circleSize.initial}px`, `${circleSize.final}px`] 
              : `${circleSize.initial}px`,
            height: isComplete 
              ? [`${circleSize.initial}px`, `${circleSize.final}px`] 
              : `${circleSize.initial}px`,
            // Flou léger pendant la transformation
            filter: config.effects.blur.enabled && isComplete
              ? ['blur(0px)', `blur(${config.effects.blur.intensity}px)`, 'blur(0px)']
              : 'blur(0px)'
          }}
          transition={{
            backgroundColor: {
              duration: config.duration.colorTransition,
              delay: config.duration.bounce - 0.5,
              ease: 'easeInOut'
            },
            scaleY: {
              duration: config.duration.bounce,
              times: [0, 0.43, 0.45, 0.65, 0.75, 0.85, 0.90, 1],
              ease: 'easeOut'
            },
            scaleX: {
              duration: config.duration.bounce,
              times: [0, 0.43, 0.45, 0.65, 0.75, 0.85, 0.90, 1],
              ease: 'easeOut'
            },
            width: {
              duration: config.duration.colorTransition,
              ease: config.easings.smoothFinish,
              delay: isComplete ? 0 : 0
            },
            height: {
              duration: config.duration.colorTransition,
              ease: config.easings.smoothFinish,
              delay: isComplete ? 0 : 0
            },
            filter: {
              duration: config.duration.colorTransition,
              times: [0, 0.5, 1],
              delay: isComplete ? 0 : 0
            }
          }}
          className="rounded-full shadow-2xl flex items-center justify-center"
          style={{
            width: `${circleSize.initial}px`,
            height: `${circleSize.initial}px`,
            boxShadow: isComplete || !config.effects.glow.enabled
              ? 'none' 
              : config.effects.glow.spread
          }}
        >
          {/* Brillance interne pour effet premium */}
          {config.effects.shine.enabled && (
            <motion.div
              animate={{
                opacity: isComplete ? 0 : config.effects.shine.opacity
              }}
              transition={{
                opacity: {
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }
              }}
              className="absolute inset-0 rounded-full"
              style={{
                background: config.effects.shine.gradient
              }}
            />
          )}
          
          {/* Logo au centre */}
          <motion.img
            src="/assets/logo-transparent.png"
            alt="37MEGAPIXELS"
            className="relative z-10 w-[55%] h-auto object-contain"
            animate={{
              scale: isComplete ? [1, 1.2, 0] : 1,
              opacity: isComplete ? [1, 0.8, 0] : 1
            }}
            transition={{
              duration: 0.8,
              ease: 'easeInOut'
            }}
          />
        </motion.div>
      </motion.div>

      {/* Texte "37MEGAPIXELS" en bas de l'écran */}
      {showText && (
        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ 
            opacity: explodeText ? 0 : 1, 
            y: explodeText ? 30 : 0,
            filter: explodeText ? 'blur(10px)' : 'blur(0px)'
          }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute bottom-12 md:bottom-24 w-full pointer-events-none px-4"
        >
          <div className="flex justify-center items-center gap-0.5 sm:gap-1 text-3xl sm:text-5xl md:text-8xl lg:text-9xl font-black tracking-tighter">
            {['3', '7', 'M', 'E', 'G', 'A', 'P', 'I', 'X', 'E', 'L', 'S'].map((letter, index) => {
              // Générer des directions aléatoires pour l'explosion
              const randomX = (Math.random() - 0.5) * 800
              const randomY = (Math.random() - 0.5) * 800
              const randomRotate = (Math.random() - 0.5) * 720
              
              return (
                <motion.span
                  key={index}
                  animate={explodeText ? {
                    x: randomX,
                    y: randomY,
                    rotate: randomRotate,
                    opacity: 0,
                    scale: [1, 1.2, 0.5],
                    filter: ['blur(0px)', 'blur(2px)', 'blur(10px)']
                  } : {}}
                  transition={{
                    duration: 1,
                    delay: index * 0.03,
                    ease: [0.6, 0.01, 0.05, 0.95]
                  }}
                  className={letter === 'S' ? 'text-green-500' : 'text-white'}
                  style={{ display: 'inline-block' }}
                >
                  {letter}
                </motion.span>
              )
            })}
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

