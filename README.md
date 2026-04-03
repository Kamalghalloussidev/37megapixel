# 37 MEGAPIXELS - Agence Créative

Site web moderne pour une agence créative avec un design minimaliste et des animations fluides.

## 🚀 Caractéristiques

- **Design minimaliste** avec fond clair et typographie bold
- **Hero section** avec texte sur 3 lignes animé
- **Cercle géométrique animé** en arrière-plan
- **Animations fluides** au scroll et au chargement (Framer Motion)
- **Layout responsive** mobile et desktop
- **Style premium** inspiré des agences design modernes (Webflow, Framer)

## 🛠️ Tech Stack

- **Next.js 14** - Framework React
- **React 18** - Bibliothèque UI
- **Tailwind CSS** - Framework CSS utilitaire
- **Framer Motion** - Bibliothèque d'animations

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Ouvrir http://localhost:3000 dans votre navigateur
```

## 🏗️ Structure du projet

```
37MEGAPIXELS/
├── app/
│   ├── layout.js          # Layout principal
│   ├── page.js            # Page d'accueil
│   └── globals.css        # Styles globaux
├── components/
│   ├── Navbar.js          # Navigation
│   ├── Hero.js            # Section hero
│   ├── About.js           # Section à propos
│   ├── Services.js        # Section services
│   └── Footer.js          # Pied de page
├── tailwind.config.js     # Configuration Tailwind
├── next.config.js         # Configuration Next.js
└── package.json           # Dépendances
```

## 🎨 Sections

- **Navbar** - Menu de navigation avec effet au scroll
- **Hero** - Grande typographie avec animation de fade + slide
- **About** - Présentation de l'agence avec statistiques
- **Services** - Liste des services avec numérotation
- **Footer** - Contact et liens sociaux

## 🚢 Déploiement

```bash
# Build pour la production
npm run build

# Lancer en production
npm start
```

Déployez facilement sur [Vercel](https://vercel.com) :

```bash
npm i -g vercel
vercel
```

## 📝 Personnalisation

- Modifiez les couleurs dans `tailwind.config.js`
- Ajustez les animations dans les composants avec Framer Motion
- Changez le contenu dans chaque composant
- Modifiez la typographie dans `app/layout.js`

## 📄 Licence

© 2026 37 Megapixels. Tous droits réservés.
