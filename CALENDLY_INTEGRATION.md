# 📅 Intégration Calendly - Guide complet

## 🎯 Objectif

Intégrer le système de prise de rendez-vous Calendly sur votre page Contact pour permettre aux clients de réserver un créneau directement.

## 📋 Étapes d'intégration

### 1. Créer votre compte Calendly

1. Rendez-vous sur [https://calendly.com](https://calendly.com)
2. Cliquez sur **Sign Up** (gratuit)
3. Créez votre compte avec votre email professionnel

### 2. Configurer vos disponibilités

1. Dans le tableau de bord, cliquez sur **Event Types**
2. Créez un nouvel événement : **"Consultation 37 MEGAPIXELS"**
3. Configurez :
   - **Durée** : 30 minutes (recommandé pour première prise de contact)
   - **Disponibilités** : Définissez vos créneaux horaires
   - **Questions** : Ajoutez des questions personnalisées (type d'événement, date souhaitée, etc.)

### 3. Personnaliser votre page Calendly

1. Ajoutez votre logo 37 MEGAPIXELS
2. Personnalisez les couleurs (Vert #16a34a pour cohérence avec le site)
3. Ajoutez une description accueillante

### 4. Obtenir le code d'intégration

#### Option A : Widget Inline (Recommandé)

1. Dans Calendly, allez dans votre événement
2. Cliquez sur **Share** → **Add to Website**
3. Sélectionnez **Inline Embed**
4. Copiez le code fourni

Le code ressemblera à :
```html
<!-- Calendly inline widget begin -->
<div class="calendly-inline-widget" data-url="https://calendly.com/votre-lien" style="min-width:320px;height:700px;"></div>
<script type="text/javascript" src="https://assets.calendly.com/assets/external/widget.js" async></script>
<!-- Calendly inline widget end -->
```

#### Option B : Popup Widget

Pour un bouton qui ouvre Calendly en popup :
```html
<!-- Calendly link widget begin -->
<link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet">
<script src="https://assets.calendly.com/assets/external/widget.js" type="text/javascript" async></script>
<a href="" onclick="Calendly.initPopupWidget({url: 'https://calendly.com/votre-lien'});return false;">Prendre rendez-vous</a>
<!-- Calendly link widget end -->
```

### 5. Intégrer dans votre site

#### Méthode 1 : Remplacement direct dans contact/page.js

1. Ouvrez le fichier : `app/contact/page.js`
2. Trouvez la section avec `id="calendly-section"` (ligne ~200)
3. Remplacez tout le contenu de la div par votre code Calendly :

```jsx
<section id="calendly-section" className="py-20 lg:py-32 bg-white">
  <div className="max-w-6xl mx-auto px-6 lg:px-12">
    <motion.div
      initial={{ y: 60, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="text-center mb-12"
    >
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
        Réservez un créneau
      </h2>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        Échangeons sur votre projet lors d'un appel de 30 minutes
      </p>
    </motion.div>

    <motion.div
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      {/* VOTRE CODE CALENDLY ICI */}
      <div 
        className="calendly-inline-widget" 
        data-url="https://calendly.com/VOTRE-LIEN" 
        style={{minWidth: '320px', height: '700px'}}
      ></div>
      <script 
        type="text/javascript" 
        src="https://assets.calendly.com/assets/external/widget.js" 
        async
      ></script>
    </motion.div>
  </div>
</section>
```

#### Méthode 2 : Composant Next.js (Plus propre)

Créez un nouveau composant `components/CalendlyWidget.js` :

```jsx
'use client'

import { useEffect } from 'react'

export default function CalendlyWidget({ url }) {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  return (
    <div 
      className="calendly-inline-widget" 
      data-url={url}
      style={{ minWidth: '320px', height: '700px' }}
    />
  )
}
```

Puis dans `app/contact/page.js`, importez et utilisez :

```jsx
import CalendlyWidget from '@/components/CalendlyWidget'

// Dans la section Calendly :
<CalendlyWidget url="https://calendly.com/VOTRE-LIEN" />
```

### 6. Tester l'intégration

1. Redémarrez votre serveur : `npm run dev`
2. Allez sur `/contact`
3. Scrollez jusqu'à la section "Réservez un créneau"
4. Le widget Calendly doit s'afficher
5. Testez la réservation d'un créneau

## 🎨 Personnalisation avancée

### Couleurs personnalisées

Ajoutez des paramètres à l'URL Calendly :
```
https://calendly.com/votre-lien?primary_color=16a34a
```

### Questions pré-remplies

Avec React, vous pouvez pré-remplir certaines informations :

```jsx
<div 
  className="calendly-inline-widget" 
  data-url="https://calendly.com/votre-lien?name=Jean&email=jean@email.com"
  style={{ minWidth: '320px', height: '700px' }}
/>
```

## 🔗 Liens utiles

- [Documentation Calendly](https://help.calendly.com/hc/en-us/articles/223147027-Embed-options-overview)
- [Générateur de widgets](https://calendly.com/event_types/user/me)
- [Personnalisation CSS](https://help.calendly.com/hc/en-us/articles/360006384614)

## ✅ Checklist finale

- [ ] Compte Calendly créé
- [ ] Disponibilités configurées
- [ ] Page de réservation personnalisée
- [ ] Code d'intégration copié
- [ ] Intégré dans le site
- [ ] Testé en conditions réelles
- [ ] Email de confirmation configuré
- [ ] Rappels automatiques activés

## 💡 Conseils

- Activez les notifications par email dans Calendly
- Configurez un tampon entre les rendez-vous (15 min)
- Ajoutez des rappels automatiques 24h avant
- Synchronisez avec votre Google Calendar
- Testez sur mobile et desktop
