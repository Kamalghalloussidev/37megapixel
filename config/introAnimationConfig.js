/**
 * Configuration de l'animation d'introduction
 * Centralisez ici tous les paramètres personnalisables
 */

export const introAnimationConfig = {
  // 🎬 Activation de l'animation
  enabled: true,
  
  // ⏱️ Timings
  duration: {
    bounce: 2.5,           // Durée totale (descente + remontée rapide)
    colorTransition: 1.0,   // Durée du changement de couleur
    backgroundFade: 1.2,    // Durée de la transition du fond
    contentFadeIn: 0.8,     // Durée d'apparition du contenu
    skipButtonDelay: 1500   // Délai avant affichage du bouton "Passer" (ms)
  },
  
  // 🎨 Couleurs
  colors: {
    initial: '#10B981',                      // Vert vif (couleur de départ)
    final: 'rgba(0, 0, 0, 0.03)',           // Gris transparent (couleur finale)
    backgroundStart: '#000000',              // Noir (fond initial)
    backgroundEnd: 'rgba(250, 250, 250, 0)' // Transparent (fond final)
  },
  
  // 💫 Effets visuels
  effects: {
    glow: {
      enabled: true,
      color: 'rgba(16, 185, 129, 0.6)', // Couleur de l'ombre lumineuse
      spread: '0 0 60px rgba(16, 185, 129, 0.6), 0 0 100px rgba(16, 185, 129, 0.3)'
    },
    blur: {
      enabled: true,
      intensity: 4 // Intensité maximale du flou (px)
    },
    shine: {
      enabled: true,
      opacity: [0.6, 0.8, 0.6], // Animation de la brillance
      gradient: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.8), transparent 50%)'
    }
  },
  
  // 📏 Dimensions
  sizes: {
    initial: {
      width: 200,   // Largeur initiale (px) - beaucoup plus grande
      height: 200   // Hauteur initiale (px)
    },
    final: {
      width: 500,  // Largeur finale - doit correspondre au cercle du Hero (px)
      height: 500  // Hauteur finale (px)
    }
  },
  
  // 🎾 Physique des rebonds
  // Valeurs en pourcentage de la hauteur de l'écran
  bouncePhysics: {
    startY: -200,              // Position de départ (hors écran en haut)
    firstImpact: 0.75,         // Descend en bas (75%)
    firstReturn: 0.50,         // Remonte directement au centre (50%)
    secondImpact: 0.50,        // Reste au centre
    secondReturn: 0.50,        // Reste au centre
    thirdImpact: 0.50,         // Reste au centre
    finalPosition: 0.50        // Position finale au centre (50%)
  },
  
  // 🎭 Easing (courbes de Bézier)
  easings: {
    bounceDrop: [0.25, 0.1, 0.25, 1],    // Descente fluide
    elasticRise: [0.16, 1, 0.3, 1],       // Remontée TRÈS rapide (ease-out expo)
    softBounce: [0.25, 0.8, 0.5, 1],     // Non utilisé
    smoothFinish: [0.25, 0.1, 0.25, 1]   // Arrivée douce
  },
  
  // 🔄 Squash & Stretch
  squashStretch: {
    enabled: true,
    scaleY: [1, 1, 0.90, 1.05, 1, 1, 1, 1],  // Compression au contact puis étirement à la remontée
    scaleX: [1, 1, 1.10, 0.95, 1, 1, 1, 1]   // Étirement au contact puis compression à la remontée
  },
  
  // 🎯 Options UX
  ux: {
    allowSkip: true,              // Autoriser le bouton "Passer"
    skipWithEscape: true,         // Autoriser ESC pour sauter
    playOncePerSession: true,     // Jouer une seule fois par session
    showOnMobile: true            // Afficher sur mobile
  }
}

export default introAnimationConfig
