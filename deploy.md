# 🚀 Guide de Déploiement - 37MEGAPIXELS

## ✅ Statut actuel
- ✅ Dépôt Git initialisé
- ✅ 21 fichiers commités (commit ea0b309)
- ✅ Branche `main` créée
- ✅ Projet prêt pour GitHub

---

## 📦 Étape 1 : Créer le dépôt GitHub

1. Allez sur : https://github.com/new
2. Configuration :
   - **Repository name** : `37megapixel`
   - **Description** : `Agence créative moderne - Next.js, Tailwind CSS, Framer Motion`
   - **Visibility** : Public ou Private (votre choix)
   - ⚠️ **NE PAS cocher** : Add README, Add .gitignore, Add license
3. Cliquez sur **Create repository**

---

## 🔗 Étape 2 : Connecter et pousser vers GitHub

Dans le terminal, exécutez ces commandes (remplacez `VOTRE_USERNAME` par votre nom d'utilisateur GitHub) :

```bash
cd "c:\Users\kamLG\Desktop\Projet Emre Ogurlu\37MEGAPIXELS"

# Ajouter le remote GitHub (choisissez HTTPS ou SSH)

# Option A - HTTPS (recommandé si pas de clé SSH)
git remote add origin https://github.com/VOTRE_USERNAME/37megapixel.git

# Option B - SSH (si vous avez configuré une clé SSH)
git remote add origin git@github.com:VOTRE_USERNAME/37megapixel.git

# Pousser le code vers GitHub
git push -u origin main
```

---

## 🌐 Étape 3 : Déployer sur Vercel (recommandé)

Vercel est la plateforme officielle pour Next.js et offre un déploiement gratuit ultra-rapide.

### Option A : Via l'interface web (plus simple)

1. Allez sur : https://vercel.com/new
2. Connectez-vous avec votre compte GitHub
3. Cliquez sur **Import Project**
4. Sélectionnez le dépôt `37megapixel`
5. Configuration (détection automatique) :
   - Framework Preset : **Next.js** ✓
   - Build Command : `npm run build`
   - Output Directory : `.next`
6. Cliquez sur **Deploy**
7. ⏱️ Attendez 2-3 minutes → Votre site sera en ligne !

### Option B : Via CLI Vercel

```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Déployer
vercel

# Pour déployer en production
vercel --prod
```

---

## 📊 Résumé du projet

- **Pages** : 3 (Accueil, Animations, Comète)
- **Composants** : 10+
- **Animations** : 5 animations uniques
- **Technologies** : Next.js 14, React 18, Tailwind CSS, Framer Motion 11
- **Taille** : 21 fichiers, 7440 lignes de code

---

## 🔄 Pour les mises à jour futures

Après avoir modifié le code :

```bash
git add .
git commit -m "Description de vos changements"
git push origin main
```

Si déployé sur Vercel, le site se mettra à jour automatiquement après chaque push !

---

## 📝 Notes importantes

- **node_modules/** est ignoré (.gitignore) - Normal !
- **.next/** est ignoré - Sera généré lors du build
- L'image dans `exemple type/` est incluse dans le dépôt
- Premier commit : ea0b309

---

## 🆘 En cas de problème

**Erreur : "remote origin already exists"**
```bash
git remote remove origin
# Puis refaites la commande git remote add
```

**Erreur lors du push :**
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

**Vercel build error :**
- Vérifiez que `package.json` contient toutes les dépendances
- Node version recommandée : 18.x ou 20.x

---

Bon déploiement ! 🎉
