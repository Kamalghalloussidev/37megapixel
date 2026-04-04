'use client'

import { useState, useEffect, useCallback } from 'react'
import config from '@/config/introAnimationConfig'

/**
 * Hook personnalisé pour gérer l'animation d'introduction
 * - Ne joue l'animation qu'une seule fois par session (configurable)
 * - Permet de sauter l'animation avec ESC ou un clic (configurable)
 * @param {boolean} enable - Active ou désactive l'animation
 * @returns {object} État et fonctions de contrôle de l'animation
 */
export function useIntroAnimation(enable = true) {
  const [shouldShowIntro, setShouldShowIntro] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    // Si l'animation est désactivée globalement ou localement
    if (!config.enabled || !enable) {
      setIsComplete(true)
      return
    }

    // Vérifier si l'animation a déjà été vue dans cette session
    if (config.ux.playOncePerSession) {
      const hasSeenIntro = sessionStorage.getItem('hasSeenIntro')
      
      if (hasSeenIntro === 'true') {
        setIsComplete(true)
        setShouldShowIntro(false)
      } else {
        setShouldShowIntro(true)
      }
    } else {
      // Toujours jouer l'animation
      setShouldShowIntro(true)
    }
  }, [enable])

  const skipIntro = useCallback(() => {
    setShouldShowIntro(false)
    setIsComplete(true)
    if (config.ux.playOncePerSession) {
      sessionStorage.setItem('hasSeenIntro', 'true')
    }
  }, [])

  const handleComplete = useCallback(() => {
    setShouldShowIntro(false)
    setIsComplete(true)
    if (config.ux.playOncePerSession) {
      sessionStorage.setItem('hasSeenIntro', 'true')
    }
  }, [])

  // Écouter la touche ESC pour sauter l'animation
  useEffect(() => {
    if (!shouldShowIntro || !config.ux.skipWithEscape) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        skipIntro()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [shouldShowIntro, skipIntro])

  return {
    shouldShowIntro,
    isComplete,
    skipIntro,
    handleComplete
  }
}
