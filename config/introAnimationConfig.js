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
    final: 'rgba(128, 128, 128, 0.25)',     // Gris clair semi-transparent (couleur finale)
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
      width: 400,   // Largeur initiale (px) - doublée pour être bien visible
      height: 400   // Hauteur initiale (px)
    },
    final: {
      width: 1000,  // Largeur finale - très grande pour impact visuel
      height: 1000  // Hauteur finale (px)
    }
  },
  
  // 🎾 Physique de l'animation (contrôle précis en pixels via le code)
  // Les positions sont calculées dynamiquement en fonction de l'écran du client
  // bottomOffset: distance en dessous du centre pour la position basse (0.35 = 35% de l'écran)
  physics: {
    bottomOffset: 0.35,  // Distance en dessous du centre (ajustable)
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
