# 🎬 Animation d'Introduction - Aide-Mémoire

## 🎯 Modification rapide des paramètres

### Couleur de la boule
```javascript
// config/introAnimationConfig.js

colors: {
  initial: '#10B981',  // 🟢 Vert vif → Changez ici !
  final: 'rgba(0, 0, 0, 0.03)',
}
```

**Exemples de couleurs** :
- `'#10B981'` : Vert (actuel)
- `'#3B82F6'` : Bleu
- `'#F59E0B'` : Orange
- `'#EF4444'` : Rouge
- `'#8B5CF6'` : Violet

---

### Vitesse de l'animation
```javascript
duration: {
  bounce: 2.5,  // ⏱️ 2.5s → Plus petit = plus rapide
}
```

**Suggestions** :
- `1.8` : Très rapide (dynamique)
- `2.5` : Standard (actuel)
- `3.5` : Lent (élégant)

---

### Activer/Désactiver
```javascript
// Option 1 : Désactiver globalement
enabled: false,  // Dans config/introAnimationConfig.js

// Option 2 : Désactiver localement
useIntroAnimation(false)  // Dans app/page.js
```

---

### Hauteur des rebonds
```javascript
bouncePhysics: {
  firstImpact: 0.7,   // 70% de hauteur → Plus grand = rebond plus bas
  firstReturn: 0.4,   // 40% de hauteur → Plus petit = remontée plus haute
  // ...
}
```

---

### Taille de la boule
```javascript
sizes: {
  initial: {
    width: 80,   // 80px → Taille de départ
    height: 80
  },
  final: {
    width: 300,  // 300px → Taille finale (doit correspondre au Hero)
    height: 300
  }
}
```

---

## 🎨 Effets visuels ON/OFF

### Désactiver le glow (lueur)
```javascript
effects: {
  glow: {
    enabled: false,  // true → false
  }
}
```

### Désactiver le blur (flou)
```javascript
effects: {
  blur: {
    enabled: false,  // true → false
  }
}
```

### Désactiver la brillance
```javascript
effects: {
  shine: {
    enabled: false,  // true → false
  }
}
```

---

## 🔧 Options UX

### Désactiver le bouton "Passer"
```javascript
ux: {
  allowSkip: false,  // true → false
}
```

### Désactiver la touche ESC
```javascript
ux: {
  skipWithEscape: false,  // true → false
}
```

### Jouer à chaque visite (pas qu'une fois)
```javascript
ux: {
  playOncePerSession: false,  // true → false
}
```

### Cacher sur mobile
```javascript
ux: {
  showOnMobile: false,  // true → false
}
```

---

## 📱 Désactiver uniquement sur mobile

Dans `app/page.js` :
```javascript
const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

const { shouldShowIntro, isComplete, handleComplete } = 
  useIntroAnimation(!isMobile)  // false si mobile
```

---

## 🐛 Réinitialiser l'animation

Si l'animation ne se rejoue pas, ouvrez la console (F12) :
```javascript
sessionStorage.clear()
```

Puis rechargez la page (F5).

---

## 📊 Structure des fichiers

```
📁 components/
   ├── IntroAnimation.js      ← Composant de l'animation
   └── useIntroAnimation.js   ← Hook de gestion

📁 config/
   └── introAnimationConfig.js ← 🎯 CONFIGURATION (modifiez ici !)

📁 app/
   └── page.js                ← Intégration

📄 INTRO_ANIMATION.md         ← Documentation complète
📄 QUICKSTART_INTRO.md        ← Guide rapide
📄 ANIMATION_CHANGELOG.md     ← Récapitulatif des modifs
```

---

## ⚡ Modifications les plus courantes

### 1️⃣ Changer la couleur → `config/introAnimationConfig.js` → `colors.initial`
### 2️⃣ Rendre plus rapide → `config/introAnimationConfig.js` → `duration.bounce`
### 3️⃣ Désactiver → `config/introAnimationConfig.js` → `enabled: false`
### 4️⃣ Retirer le bouton → `config/introAnimationConfig.js` → `ux.allowSkip: false`

---

## 🎓 Guide de lecture

1. **Débutant** → Lisez `QUICKSTART_INTRO.md`
2. **Modification simple** → Utilisez ce fichier (CHEATSHEET.md)
3. **Personnalisation avancée** → Consultez `INTRO_ANIMATION.md`
4. **Comprendre les changements** → Voir `ANIMATION_CHANGELOG.md`

---

## 🚀 Test rapide

```bash
# Dans le terminal
npm run dev

# Dans le navigateur
http://localhost:3000

# Pour rejouer l'animation
sessionStorage.clear()  # Dans la console (F12)
```

---

**Besoin de plus d'aide ?** → Consultez `INTRO_ANIMATION.md` 📚
