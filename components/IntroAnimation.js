'use client'

import { motion, useAnimation } from 'framer-motion'
import { useEffect, useState } from 'react'
import config from '@/config/introAnimationConfig'

export default function IntroAnimation({ onComplete, onSkip }) {
  const [isComplete, setIsComplete] = useState(false)
  const [showSkipButton, setShowSkipButton] = useState(false)
  const controls = useAnimation()

  // Afficher le bouton "Passer" selon la config
  useEffect(() => {
    if (!config.ux.allowSkip) return
    const timer = setTimeout(() => setShowSkipButton(true), config.duration.skipButtonDelay)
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

      // Petit délai avant la transformation finale
      await new Promise(resolve => setTimeout(resolve, 300))
      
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
    setIsComplete(true)
    controls.stop()
    if (onSkip) onSkip()
    else if (onComplete) onComplete()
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
              ? [`${config.sizes.initial.width}px`, `${config.sizes.final.width}px`] 
              : `${config.sizes.initial.width}px`,
            height: isComplete 
              ? [`${config.sizes.initial.height}px`, `${config.sizes.final.height}px`] 
              : `${config.sizes.initial.height}px`,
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
          className="rounded-full shadow-2xl"
          style={{
            width: `${config.sizes.initial.width}px`,
            height: `${config.sizes.initial.height}px`,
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
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

