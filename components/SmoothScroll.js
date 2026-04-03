'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'

export default function SmoothScroll({ children }) {
  useEffect(() => {
    // Initialiser Lenis avec des paramètres cinématiques
    const lenis = new Lenis({
      duration: 1.2,        // Durée du scroll (plus = plus lent et fluide)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easing personnalisé
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,   // Sensibilité de la molette
      smoothTouch: false,   // Désactivé sur mobile pour garder le comportement natif
      touchMultiplier: 2,
      infinite: false,
      wrapper: window,      // Utiliser window comme wrapper
      content: document.documentElement, // Utiliser html comme content
    })

    // Synchroniser Lenis avec requestAnimationFrame
    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // Nettoyer à la destruction
    return () => {
      lenis.destroy()
    }
  }, [])

  return <div style={{ position: 'relative' }}>{children}</div>
}
