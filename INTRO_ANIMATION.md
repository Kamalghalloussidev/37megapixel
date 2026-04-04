# 🎬 Animation d'Introduction - Documentation

## 📋 Vue d'ensemble

Animation d'introduction moderne et fluide pour le site 37 MEGAPIXELS, créée avec **Framer Motion** et **Next.js**.

### ✨ Caractéristiques

- 🎾 **Boule animée** avec physique réaliste (chute, rebonds, squash & stretch)
- 🎨 **Transition de couleur** fluide (vert vif → gris doux)
- 🌈 **Transformation du fond** (noir → clair)
- 💫 **Morphing final** de la boule vers l'élément circulaire du Hero
- ⚡ **Performance optimisée** (60fps)
- 🎯 **UX premium** avec possibilité de sauter l'animation
- 💾 **Session storage** - l'animation ne se joue qu'une fois par session

---

## 🚀 Utilisation

### Activation/Désactivation

Pour **désactiver** l'animation temporairement, modifiez `app/page.js` :

```javascript
const { shouldShowIntro, isComplete, handleComplete } = useIntroAnimation(false) // false = désactivé
```

### Personnalisation de la durée

Dans `components/IntroAnimation.js`, ajustez la propriété `duration` :

```javascript
transition: {
  duration: 2.5, // Durée totale en secondes (par défaut: 2.5s)
  // ...
}
```

### Modification des couleurs

#### Couleur de la boule initiale
```javascript
backgroundColor: isComplete 
  ? 'rgba(0, 0, 0, 0.03)' 
  : '#10B981', // Remplacez par votre couleur (ex: '#FF5733')
```

#### Couleur de l'ombre/glow
```javascript
boxShadow: isComplete 
  ? 'none' 
  : '0 0 60px rgba(16, 185, 129, 0.6)' // Changez les valeurs RGB
```

---

## ⚙️ Configuration avancée

### Ajustement de la physique des rebonds

Les rebonds sont définis par des keyframes dans le tableau `y` :

```javascript
y: [
  -100,                      // Départ (hors écran)
  window.innerHeight * 0.7,  // Premier impact (70% de hauteur)
  window.innerHeight * 0.4,  // Remontée 1
  window.innerHeight * 0.65, // Rebond 2
  // ...
]
```

**Conseil** : Augmentez les valeurs pour des rebonds plus hauts, diminuez-les pour des rebonds plus courts.

### Personnalisation de l'easing

Chaque phase du mouvement a son propre easing pour un résultat naturel :

```javascript
ease: [
  [0.34, 1.56, 0.64, 1],    // Chute initiale (bounce fort)
  [0.5, 0, 0.75, 1],         // Remontée (elastic)
  // ...
]
```

Utilisez [cubic-bezier.com](https://cubic-bezier.com) pour créer vos propres courbes.

### Taille de la boule

```javascript
// Taille initiale
width: '80px',
height: '80px',

// Taille finale (doit correspondre au cercle du Hero)
width: isComplete ? ['80px', '300px'] : '80px',
height: isComplete ? ['80px', '300px'] : '80px',
```

---

## 🎨 Styles et effets

### Effet de flou pendant la transformation

```javascript
filter: isComplete 
  ? ['blur(0px)', 'blur(4px)', 'blur(0px)'] // Animation de flou
  : 'blur(0px)'
```

### Brillance interne (reflet premium)

```javascript
background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.8), transparent 50%)'
```

Ajustez la position (`30% 30%`) et l'intensité (`0.8`) de la brillance.

---

## 🔧 Optimisations possibles

### 1. Désactiver sur mobile

```javascript
const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
const { shouldShowIntro, isComplete, handleComplete } = useIntroAnimation(!isMobile)
```

### 2. Toujours jouer l'animation (ignorer sessionStorage)

Dans `components/useIntroAnimation.js`, commentez ces lignes :

```javascript
// const hasSeenIntro = sessionStorage.getItem('hasSeenIntro')
// if (hasSeenIntro === 'true') { ... }
```

### 3. Ajouter un préchargement

Pour éviter les saccades, ajoutez `will-change` en CSS :

```javascript
className="rounded-full shadow-2xl"
style={{
  willChange: 'transform, opacity, filter'
}}
```

---

## 🐛 Dépannage

### L'animation ne se joue pas
- Vérifiez que `useIntroAnimation(true)` est bien sur `true`
- Videz le sessionStorage : `sessionStorage.clear()` dans la console

### Performance dégradée
- Réduisez la taille de l'ombre : `boxShadow: '0 0 30px rgba(16, 185, 129, 0.4)'`
- Désactivez le flou : `filter: 'blur(0px)'`

### La boule ne s'aligne pas avec le cercle du Hero
- Ajustez les dimensions finales de la boule pour correspondre au cercle du Hero
- Vérifiez la position avec : `left: '50%', x: '-50%'`

---

## 📦 Fichiers impliqués

```
components/
├── IntroAnimation.js      # Composant principal de l'animation
├── useIntroAnimation.js   # Hook de gestion d'état
└── Hero.js                # Contient le cercle de destination

app/
└── page.js                # Page principale avec intégration
```

---

## 🎯 Raccourcis clavier

- **ESC** : Sauter l'animation
- **Bouton "Passer"** : Apparaît après 1 seconde

---

## 🤝 Contribution

Pour modifier l'animation :

1. Testez vos changements dans `IntroAnimation.js`
2. Ajustez les timings et easings pour un rendu fluide
3. Vérifiez la performance avec l'outil de performance de Chrome (60fps minimum)

---

## 📄 Licence

Partie du projet 37 MEGAPIXELS © 2026
