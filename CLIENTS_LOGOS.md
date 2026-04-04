# 📍 Instructions pour ajouter vos logos clients

## 🎨 Préparation des logos

### Format recommandé
- **Format** : SVG (vecteur) ou PNG avec fond transparent
- **Dimensions** : 200x200px minimum
- **Poids** : < 50KB par logo
- **Couleurs** : Version monochrome recommandée pour cohérence visuelle

### Exemples de nommage
```
client-1.svg  → TechInnovate
client-2.svg  → Château de Valmer
client-3.svg  → Loire Digital
...
```

## 📂 Structure des fichiers

1. Créez le dossier `/public/assets/clients/` :
```bash
mkdir public/assets/clients
```

2. Placez vos logos dans ce dossier avec la nomenclature :
```
public/
└── assets/
    └── clients/
        ├── client-1.svg
        ├── client-2.svg
        ├── client-3.svg
        └── ...
```

## 🔧 Mise à jour des données

Éditez le fichier `constants/clientsData.js` :

```javascript
export const clients = [
  {
    id: 1,
    name: 'Nom de votre client',
    logo: '/assets/clients/client-1.svg',  // ← Chemin vers votre logo
    category: 'Catégorie',                  // Ex: 'Startup Tech', 'Événementiel'
    testimonial: 'Citation du client...',
    project: 'Type de projet réalisé'
  },
  // Ajoutez autant de clients que nécessaire
]
```

## 🎯 Alternative temporaire (placeholder)

Si vous n'avez pas encore les logos, le système affiche automatiquement les initiales du nom de l'entreprise en attendant.

Pour remplacer le placeholder par de vrais logos :

1. Téléchargez vos logos
2. Placez-les dans `/public/assets/clients/`
3. Mettez à jour le chemin dans `clientsData.js`
4. Le composant `ClientsSection.js` se mettra à jour automatiquement

## ✅ Vérification

Après ajout de vos logos :
1. Redémarrez le serveur de développement : `npm run dev`
2. Visitez la page d'accueil
3. Scrollez jusqu'à la section "Ils nous font confiance"
4. Les logos doivent s'afficher

## 💡 Conseils

- Utilisez des logos en noir et blanc pour une meilleure cohérence
- Optimisez vos images avec [TinyPNG](https://tinypng.com) ou [SVGOMG](https://jakearchibald.github.io/svgomg/)
- Gardez une taille similaire pour tous les logos
