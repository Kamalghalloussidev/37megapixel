/**
 * Configuration de l'animation d'introduction
 * Centralisez ici tous les paramètres personnalisables
 */

export const introAnimationConfig = {
  // 🎬 Activation de l'animation
  enabled: true,
  
  // ⏱️ Timings
  duration: {
    bounce: 3.8,           // Durée totale des rebonds (secondes) - ralentie pour plus d'élégance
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
    firstImpact: 0.50,         // Premier impact EXACTEMENT AU CENTRE (50%)
    firstReturn: 0.25,         // Première remontée vers le haut (25%)
    secondImpact: 0.50,        // Deuxième rebond (CENTRE - 50%)
    secondReturn: 0.40,        // Deuxième remontée (40%)
    thirdImpact: 0.50,         // Troisième rebond (CENTRE - 50%)
    finalPosition: 0.50        // Position finale exactement au centre (50%)
  },
  
  // 🎭 Easing (courbes de Bézier)
  easings: {
    bounceDrop: [0.25, 1.0, 0.5, 1],     // Chute plus douce et contrôlée
    elasticRise: [0.33, 0, 0.66, 1],      // Remontée plus fluide
    softBounce: [0.25, 0.8, 0.5, 1],     // Rebond très doux
    smoothFinish: [0.25, 0.1, 0.25, 1]   // Arrivée douce
  },
  
  // 🔄 Squash & Stretch
  squashStretch: {
    enabled: true,
    scaleY: [1, 1, 0.85, 1.1, 0.9, 1.05, 0.95, 1],  // Compression verticale
    scaleX: [1, 1, 1.15, 0.9, 1.1, 0.95, 1.05, 1]   // Étirement horizontal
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
