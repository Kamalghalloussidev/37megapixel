# 37 MEGAPIXELS - Studio Photo Mobile

Site web professionnel pour un studio photo mobile premium basé en Indre-et-Loire (37).

## 🚀 Caractéristiques

### Pages principales
- **Accueil** - Vue d'ensemble avec toutes les sections + derniers articles
- **Studio** - Présentation détaillée, processus, équipement, photographe
- **Réalisations (Blog)** - Articles, interviews, conseils, études de cas
- **Contact** - Formulaire, prise de RDV Calendly, multiples options de contact

### Sections de la page d'accueil
- **Hero** - Section d'accueil impactante avec CTA
- **About** - Présentation du studio mobile
- **Services** - 4 prestations détaillées
- **Portfolio** - Galerie photos filtrée par catégories
- **Latest Articles** - Derniers articles du blog
- **Clients** - Logos entreprises clientes + témoignages
- **Testimonials** - Avis clients en défilement
- **Tarifs** - 3 formules avec détails
- **Footer** - Contact + réseaux sociaux
- **WhatsApp Button** - Bouton flottant pour contact rapide

### Fonctionnalités avancées
- ✅ Système de blog/réalisations complet avec articles
- ✅ Pages individuelles d'articles avec contenu riche
- ✅ Filtres par catégories (blog + portfolio)
- ✅ Section logos clients avec hover effects
- ✅ Intégration Calendly pour prise de RDV
- ✅ Navigation multi-pages avec Next.js
- ✅ Animations Framer Motion sur toutes les pages
- ✅ Design responsive mobile-first
- ✅ Pages d'erreur personnalisées (404, erreur)

## 🛠️ Tech Stack

- **Framework** : Next.js 16 (App Router)
- **React** : 18.3
- **Styling** : Tailwind CSS 3.4
- **Animations** : Framer Motion 11
- **Fonts** : Inter (Google Fonts)

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Ouvrir http://localhost:3000
```

## 🏗️ Structure du projet

```
37MEGAPIXELS/
├── app/
│   ├── realisations/
│   │   ├── page.js              # Liste des articles
│   │   └── [slug]/
│   │       └── page.js          # Article individuel
│   ├── studio/
│   │   └── page.js              # Page Studio dédiée
│   ├── contact/
│   │   └── page.js              # Page Contact avec Calendly
│   ├── layout.js                # Layout principal
│   ├── page.js                  # Page d'accueil
│   ├── error.js                 # Page d'erreur
│   ├── not-found.js             # Page 404
│   └── globals.css              # Styles globaux
├── components/
│   ├── Navbar.js                # Navigation principale
│   ├── FullscreenMenu.js        # Menu mobile fullscreen
│   ├── Hero.js                  # Section hero
│   ├── About.js                 # Section à propos
│   ├── Services.js              # Section services
│   ├── Portfolio.js             # Galerie portfolio
│   ├── LatestArticles.js        # Derniers articles blog
│   ├── ClientsSection.js        # Logos clients
│   ├── Testimonials.js          # Témoignages
│   ├── Tarifs.js                # Section tarifs
│   ├── Footer.js                # Pied de page
│   └── WhatsAppButton.js        # Bouton WhatsApp
├── constants/
│   ├── blogData.js              # Articles et catégories
│   ├── clientsData.js           # Données clients
│   ├── portfolioData.js         # Portfolio items
│   ├── servicesData.js          # Services
│   ├── pricingData.js           # Tarifs
│   └── testimonialsData.js      # Témoignages
├── public/
│   └── assets/
│       ├── logo-transparent.png
│       ├── logo-dark.png
│       └── clients/             # Logos clients (à créer)
├── .env.example                 # Variables d'environnement
├── CALENDLY_INTEGRATION.md      # Guide Calendly
├── CLIENTS_LOGOS.md             # Guide logos clients
└── README.md
```

## 📝 Configuration

### 1. Variables d'environnement

Créez un fichier `.env.local` basé sur `.env.example` :

```bash
cp .env.example .env.local
```

Remplissez vos informations :
```env
NEXT_PUBLIC_CONTACT_EMAIL="votre-email@37megapixels.fr"
NEXT_PUBLIC_CONTACT_PHONE="+33 6 XX XX XX XX"
NEXT_PUBLIC_WHATSAPP_NUMBER="+33XXXXXXXXX"
```

### 2. Logos clients

Suivez le guide dans `CLIENTS_LOGOS.md` pour ajouter vos logos d'entreprises clientes.

### 3. Intégration Calendly

Suivez le guide dans `CALENDLY_INTEGRATION.md` pour configurer la prise de RDV.

### 4. Contenu des articles

Modifiez `constants/blogData.js` pour :
- Ajouter de nouveaux articles
- Modifier le contenu existant
- Changer les catégories
- Marquer des articles comme "featured"

## 🎨 Personnalisation

### Couleurs

Les couleurs principales sont définies dans `tailwind.config.js` :
- Vert principal : `#16a34a` (green-600)
- Arrière-plan : `#FAFAFA`
- Texte : `#000000`

### Animations

Les animations utilisent Framer Motion. Personnalisez dans chaque composant :
```jsx
const itemVariants = {
  hidden: { y: 60, opacity: 0 },
  visible: { y: 0, opacity: 1 }
}
```

## 🚀 Déploiement

### Vercel (Recommandé)

1. Connectez votre repo GitHub à Vercel
2. Les variables d'environnement seront détectées automatiquement
3. Le site sera déployé en quelques minutes

```bash
# Ou via CLI
npm i -g vercel
vercel
```

### Autres plateformes

Le projet Next.js est compatible avec :
- Netlify
- AWS Amplify
- Railway
- Render

## ✅ Checklist avant mise en production

- [ ] Remplacer les numéros de téléphone placeholder
- [ ] Remplacer les emails placeholder
- [ ] Ajouter les vrais logos clients dans `/public/assets/clients/`
- [ ] Configurer et intégrer Calendly
- [ ] Ajouter de vrais articles dans `blogData.js`
- [ ] Remplacer les images Unsplash par vos vraies photos
- [ ] Tester sur mobile et desktop
- [ ] Vérifier tous les liens
- [ ] Optimiser les images
- [ ] Configurer Google Analytics (optionnel)
- [ ] Tester les formulaires de contact
- [ ] Vérifier le référencement (meta tags)

## 📊 Résumé du projet

- **Pages** : 7 (Accueil, Studio, Réalisations, Articles individuels, Contact, 404, Erreur)
- **Composants** : 15+
- **Articles blog** : 6 exemples pré-configurés
- **Technologies** : Next.js 16, React 18, Tailwind CSS, Framer Motion
- **Responsive** : 100% mobile-first

## 🤝 Support

Pour toute question sur la configuration ou personnalisation, consultez :
- `CALENDLY_INTEGRATION.md` - Intégration système de RDV
- `CLIENTS_LOGOS.md` - Ajout de logos clients
- Documentation Next.js : https://nextjs.org/docs
- Documentation Tailwind : https://tailwindcss.com/docs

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
