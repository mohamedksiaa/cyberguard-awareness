# 🛡️ CyberGuard - Sensibilisation aux Cyberattaques

Une plateforme complète de sensibilisation aux cybermenaces pour lycéens et étudiants, incluant un site web statique et une extension Firefox.

**Version :** 1.0.0  
**Langue :** Français  
**Cible :** Lycéens et étudiants (14-25 ans)  
**Licence :** Open-source (libre d'utilisation)

---

## 📋 Table des Matières

1. [Structure du Projet](#structure-du-projet)
2. [Préparation](#préparation)
3. [Lancer le Site en Local](#lancer-le-site-en-local)
4. [Charger l'Extension Firefox](#charger-lextension-firefox)
5. [Publier sur GitHub Pages](#publier-sur-github-pages)
6. [Soumettre sur Firefox Add-ons](#soumettre-sur-firefox-add-ons)
7. [Dépannage](#dépannage)

---

## 📁 Structure du Projet

```
projet/
├── index.html                 ← Page d'accueil
├── threats.html              ← 4 menaces cyber (phishing, ransomware, etc.)
├── quiz.html                 ← Quiz 10 questions avec feedback immédiat
├── tips.html                 ← Checklist 10 réflexes de sécurité
├── style.css                 ← Styles responsifs (bleu/vert/sombre)
├── script.js                 ← JS partagé (navigation, utilitaires)
├── README.md                 ← Ce fichier
├── checklist.md              ← Checklist de validation
├── assets/                   ← Dossier vide (pour images futures)
└── cyberguard-extension/     ← Extension Firefox complète
    ├── manifest.json         ← Config extension
    ├── popup.html            ← Popup 350x400px
    ├── popup.css             ← Styles popup
    ├── popup.js              ← Logique popup + analyse URL
    ├── background.js         ← Service Worker
    ├── content.js            ← Script injecté dans pages
    ├── icons/                ← Icônes SVG (16, 48, 128)
    ├── README.md             ← Docs extension
    ├── INSTALLATION_GUIDE.md ← Guide installation
    └── TEST_PAGE.html        ← Page démo pour tester
```

---

## ✅ Préparation

### Avant de Commencer

Assurez-vous d'avoir :
- [ ] **Git** installé ([git-scm.com](https://git-scm.com))
- [ ] **Firefox 109+** installé ([mozilla.org](https://www.mozilla.org/fr/firefox))
- [ ] **Un compte GitHub** ([github.com](https://github.com))
- [ ] **Un navigateur web** (Chrome/Firefox/Edge)
- [ ] Tous les fichiers du projet

### Vérifier la Validité du Projet

```bash
# 1. Vérifiez que tous les fichiers existent
ls -la index.html themes.html quiz.html tips.html style.css script.js

# 2. Vérifiez la structure de l'extension
ls -la cyberguard-extension/manifest.json
ls -la cyberguard-extension/popup.html
```

---

## 🚀 Lancer le Site en Local

### Méthode 1 : Python (Recommandé)

**Python 3.x** :
```bash
cd C:\Users\GIGABYTE\Documents\projet
python -m http.server 8000
```

**Python 2.x** :
```bash
cd C:\Users\GIGABYTE\Documents\projet
python -m SimpleHTTPServer 8000
```

Puis ouvrez : **http://localhost:8000**

### Méthode 2 : Node.js (http-server)

```bash
# 1. Installez http-server (une fois)
npm install -g http-server

# 2. Lancez le serveur
cd C:\Users\GIGABYTE\Documents\projet
http-server -p 8000
```

Puis ouvrez : **http://localhost:8000**

### Méthode 3 : Live Server (VS Code)

```bash
# 1. Installez l'extension "Live Server" dans VS Code
# Ctrl+Shift+X → Cherchez "Live Server" → Installez

# 2. Clic droit sur index.html → "Open with Live Server"
# Navigateur s'ouvre automatiquement à http://127.0.0.1:5500
```

### Méthode 4 : PHP (Si disponible)

```bash
cd C:\Users\GIGABYTE\Documents\projet
php -S localhost:8000
```

Puis ouvrez : **http://localhost:8000**

### ✅ Vérifier que le Site Fonctionne

Une fois le serveur lancé, vérifiez :

```
1. http://localhost:8000 → Page d'accueil charge ✓
2. Cliquez "Menaces" → threats.html s'affiche ✓
3. Cliquez "Quiz" → quiz.html charge, questions visibles ✓
4. Cliquez "Conseils" → tips.html avec checklist ✓
5. Quiz : Répondez → feedback immédiat ✓
6. Tips : Cochez items → progression mise à jour ✓
7. Responsive : F12 (DevTools) → Responsive Design Mode
   - Mobile (375x667) → site s'affiche bien ✓
   - Tablette (768x1024) → adaptable ✓
   - Desktop (1920x1080) → complet ✓
```

---

## 🔌 Charger l'Extension Firefox

### Installation en Mode Développeur (Temporaire)

**Étape 1 : Ouvrir about:debugging**
```
1. Ouvrez Firefox
2. Barre d'adresse → about:debugging#/runtime/this-firefox
3. Appuyez Entrée
```

**Étape 2 : Charger l'extension**
```
1. Cliquez bouton "Load Temporary Add-on"
2. Naviguez jusqu'à : C:\Users\GIGABYTE\Documents\projet\cyberguard-extension
3. Sélectionnez manifest.json
4. Cliquez "Ouvrir"
```

**Étape 3 : Vérifier**
```
✓ Extension "CyberGuard" apparaît dans about:debugging
✓ Icône 🛡️ visible en haut à droite de Firefox
✓ Cliquez l'icône → Popup s'ouvre (350x400px)
```

### ⚠️ Points Importants

- **Extension temporaire** = Déchargée au redémarrage de Firefox
  - Solution : Rechargez via about:debugging à chaque session
  - Ou : Explorez les options de lancement permanent ci-dessous

### Tests de l'Extension

**Test 1 : Popup Affiche Conseil du Jour**
```
1. Cliquez icône 🛡️
2. Section "Conseil du Jour" visible
3. Cliquez "Nouveau Conseil" → conseil change
```

**Test 2 : Analyse de l'URL Actuelle**
```
1. Cliquez icône 🛡️
2. Section "Sécurité de cette page" affiche :
   - URL du site
   - Protocole (HTTPS/HTTP)
   - Risque détecté
```

**Test 3 : Bannière d'Avertissement**
```
1. Ouvrez TEST_PAGE.html (dans cyberguard-extension/)
2. Formulaire visible (username/password)
3. Si page est HTTP → bannière orange en haut
4. Bouton X pour fermer
```

**Test 4 : Détection Look-alikes**
```
1. Dans about:blank, allez à une page suspicious
2. Popup indique "Domaine suspect"
3. Badge devient rouge
```

---

## 🌐 Publier sur GitHub Pages

### Étape 1 : Créer un Dépôt GitHub

```bash
1. Allez sur https://github.com/new
2. Nom du dépôt : cyberguard-awareness
3. Description : "Sensibilisation aux cyberattaques"
4. Cochez "Public"
5. Cliquez "Create repository"
```

### Étape 2 : Initialiser Git Localement

**2 Options Disponibles :**

#### **OPTION A : Ligne de Commande (PowerShell)**

⚠️ **Important** : Toutes les commandes commencent par `git` !

```bash
# 1. Ouvrez PowerShell/Terminal dans le dossier projet
cd C:\Users\GIGABYTE\Documents\projet

# 2. Initialiser Git (créer le dépôt local)
git init

# 3. Ajouter tous les fichiers
git add .

# 4. Créer le premier commit
git commit -m "Initial commit: CyberGuard site et extension"

# 5. Ajouter le dépôt distant
# ⚠️ REMPLACEZ USERNAME par votre nom d'utilisateur GitHub !
git remote add origin https://github.com/USERNAME/cyberguard-awareness.git

# 6. Renommer la branche en "main"
git branch -M main

# 7. Pusher vers GitHub (envoyer le code)
git push -u origin main
```

⚠️ **Erreur courante** :
```
❌ remote add origin ...
✅ git remote add origin ...
```
Assurez-vous que chaque ligne commence par `git` !

---

#### **OPTION B : Git GUI (Interface Graphique) ⭐ RECOMMANDÉ POUR DÉBUTANTS**

Si vous avez **Git GUI** installé, c'est beaucoup plus facile !

##### **Étape 1 : Initialiser le Dépôt**

```
1. Clic droit sur le dossier C:\Users\GIGABYTE\Documents\projet
2. Menu contextuel → "Git GUI Here"
OU double-cliquez sur git-gui.exe
3. Une fenêtre s'ouvre
4. Cliquez "Create New Repository"
5. Chemin : C:\Users\GIGABYTE\Documents\projet
6. Cliquez "Create"
```

✅ Git initialise le dépôt local automatiquement !

##### **Étape 2 : Ajouter Tous les Fichiers**

```
1. Fenêtre Git GUI → Panneau gauche "Untracked Files"
2. Sélectionnez TOUS les fichiers (Ctrl+A)
3. Cliquez sur chaque fichier → Bouton "Stage Changed"
4. Les fichiers passent à "Staged Changes"
```

✅ Ou plus simple : Git GUI → Menu "Commit" → "Stage All"

##### **Étape 3 : Créer le Premier Commit**

```
1. Panneau droit → Champ "Commit Message"
2. Écrivez : "Initial commit: CyberGuard site et extension"
3. Cliquez bouton "Commit"
```

✅ Premier commit créé !

##### **Étape 4 : Ajouter le Dépôt GitHub**

```
1. Menu Git GUI → "Remote" → "Add"
2. Remote Name : "origin"
3. Repository URL : https://github.com/USERNAME/cyberguard-awareness.git
   (Remplacez USERNAME par votre nom d'utilisateur GitHub)
4. Cliquez "Add"
```

✅ Dépôt distant configuré !

##### **Étape 5 : Envoyer le Code sur GitHub**

```
1. Menu Git GUI → "Remote" → "Push"
2. Sélectionnez "origin" dans la liste
3. Branch : "main"
4. Cliquez "Push"
```

✅ Votre code est maintenant sur GitHub !

---

**Exemple Visuel Git GUI :**

```
┌─────────────────────────────────┐
│ Git GUI                         │
├─────────────────────────────────┤
│ [File] [Edit] [Commit] [Remote] │
├─────────────────────────────────┤
│ Untracked Files:    Staged:     │
│ ├─ index.html      ├─ index.html│
│ ├─ style.css       ├─ style.css │
│ ├─ quiz.html       ├─ quiz.html │
│                                   │
│ [Stage All] [Unstage All]         │
├─────────────────────────────────┤
│ Message: Initial commit...        │
│ [Commit]                          │
└─────────────────────────────────┘
```

---

**Avec Git GUI c'est BEAUCOUP plus simple !** ✨

**Exemple concret :**
```bash
# Si votre username GitHub est "jean-dupont"
Repository URL : https://github.com/jean-dupont/cyberguard-awareness.git
```

### Étape 3 : Activer GitHub Pages

```bash
1. Allez sur votre dépôt GitHub : https://github.com/USERNAME/cyberguard-awareness
2. Onglet "Settings"
3. Menu gauche → "Pages"
4. "Branch" → Sélectionnez "main"
5. Cliquez "Save"
6. Attendez 1 minute
7. Votre site est live : https://USERNAME.github.io/cyberguard-awareness/
```

### ✅ Vérifier la Publication

```
1. Ouvrez https://USERNAME.github.io/cyberguard-awareness/
2. Page d'accueil charge correctement ✓
3. Navigation fonctionne (Menaces, Quiz, Conseils) ✓
4. Quiz fonctionne ✓
5. Checklist sauvegarde les données ✓
```

### 🔄 Mettre à Jour le Site

#### **Avec PowerShell :**
```bash
# Depuis votre dossier projet
git add .
git commit -m "Description de la modification"
git push
```

#### **Avec Git GUI :**

```
1. Ouvrez Git GUI (clic droit → Git GUI Here)
2. Menu "Commit" → "Stage All"
3. Écrivez le message de modification
4. Cliquez "Commit"
5. Menu "Remote" → "Push"
6. Cliquez "Push"
```

✅ Votre site est mis à jour automatiquement après ~1 minute !

---

## 🦊 Soumettre sur Firefox Add-ons

### Préparation Avant Soumission

#### 1. Créer un Compte Développeur

```
1. Allez sur https://addons.mozilla.org
2. Coin haut droit → "Log in"
3. "Créer un compte" ou connectez-vous
4. Complétez votre profil développeur
```

#### 2. Préparer les Marketing Materials

**Screenshot 1 (1280x800px) - Hero:**
```
Montrez la popup avec conseil du jour + analyse URL
Texte : "CyberGuard - Conseil de sécurité du jour"
```

**Screenshot 2 (1280x800px) - Bannière:**
```
Montrez la bannière d'avertissement en action
Texte : "Avertissements automatiques sur pages suspectes"
```

**Screenshot 3 (1280x800px) - Quiz:**
```
Montrez l'site de sensibilisation (qu.html)
Texte : "10 questions de sensibilisation avec feedback"
```

**Description (80-200 caractères):**
```
"Sensibilisation aux cyberattaques pour lycéens. Conseils 
quotidiens, analyse des URLs, détection des domaines suspects."
```

**Détails Complets (500+ caractères):**
```
"CyberGuard est une extension éducative conçue pour 
sensibiliser les lycéens et étudiants aux cybermenaces.

✨ Fonctionnalités :
• 15 conseils de sécurité qui changent chaque jour
• Analyse instant des URLs (HTTP, domaines trompeurs)
• Détection de formulaires non sécurisés
• Bannière d'avertissement automatique
• Site complet : quiz 10 questions + checklist 10 réflexes
• Aucune collecte de données
• Code 100% transparent (open-source)

🎓 Idéal pour :
- Lycées et écoles (cours de cybersécurité)
- Parents (protéger les enfants)
- Utilisateurs conscients de la sécurité

💾 Stockage local uniquement. Zéro tracking."
```

#### 3. Vérifier la Signature et Empaqueter

```bash
# L'extension ne doit pas être signée initialement
# Firefox la signera après validation

# Créer un ZIP du projet (si nécessaire)
cd cyberguard-extension
Ctrl+A (Sélectionner tous les fichiers)
Clic droit → "Envoyer vers" → "Dossier compressé"
→ cyberguard-extension.zip
```

### Soumettre l'Extension

#### Étape 1 : Aller sur le Tableau de Bord Dev

```
1. https://addons.mozilla.org/developers
2. Cliquez "Soumettre une Extension"
3. Sélectionnez "Nouveau lancement"
```

#### Étape 2 : Uploader le Fichier

```
1. Téléchargez votre fichier ZIP ou le dossier
   (Firefox auto-compile si dossier + manifest.json)
2. Firefox valide la structure
3. Attendez la vérification initiale (~5 min)
```

#### Étape 3 : Remplir le Formulaire

**Informations Obligatoires :**
- [ ] **Nom** : "CyberGuard - Sensibilisation Cyberattaques"
- [ ] **Version** : "1.0.0"
- [ ] **Description courte** (80-200 caractères)
- [ ] **Description complète** (avec fonctionnalités)
- [ ] **Screenshots** (3 minimum, 1280x800px)
- [ ] **Catégories** : Sélectionnez "Privacy & Security"
- [ ] **Contact** : Email de support
- [ ] **Support URL** : Lien GitHub
- [ ] **Privacy** : "Cette extension ne collecte aucune donnée"

**Informations Optionnelles :**
- [ ] **Site Web** : Votre site GitHub Pages
- [ ] **Code Source** : URL du dépôt GitHub
- [ ] **Icône** : Uploadez icon-128.svg

#### Étape 4 : Révision

```
Processus :
1. Vérification automatique (~1h) → 99% passe ✓
2. Révision manuelle (~1-5 jours)
   - Vérification code
   - Pas de malveillance
   - Permissions justifiées
3. Approbation ou Demandes de Modifs

Une fois approuvée :
→ Extension disponible sur addons.mozilla.org
→ Installation 1-click pour tous les utilisateurs
→ Mise à jour automatique

```

### ⏸️ Pendant la Révision

```
FAQ Reviewer :
Q: Pourquoi besoin de permissions <all_urls> ?
A: Pour analyser les URLs et détecter les domaines suspects
   sur toutes les pages.

Q: Collectez-vous des données ?
A: Non. Zéro collecte. Tout est local. Code open-source.

Q: Pourquoi content.js ?
A: Pour injecter les bannières d'avertissement et analyser
   les formulaires en temps réel.
```

### ✅ Une Fois Approuvée

```
1. Email "Congratulations!" de Mozilla
2. Extension disponible à :
   https://addons.mozilla.org/fr/firefox/addon/cyberguard/
3. Les utilisateurs peuvent installer en 1 clic
4. Mises à jour automatiques

Partagez le lien :
https://addons.mozilla.org/fr/firefox/addon/cyberguard/
```

---

## 🐛 Dépannage

### Site Web

| Problème | Solution |
|----------|----------|
| **Page blanche au chargement** | Vérifiez chemins des fichiers dans HTML |
| **CSS ne s'applique pas** | Vérifiez `<link rel="stylesheet" href="style.css">` |
| **Menu hamburger ne marche pas** | Vérifiez script.js charge + class `.active` existe |
| **Quiz ne progresse pas** | Consultez [quiz-bug-fix.md](./quiz.html) |
| **Tips ne sauvegarde pas** | Vérifiez localStorage dans F12 → Storage |
| **Mobile pas responsive** | Vérifiez viewport meta et media queries CSS |

### Extension Firefox

| Problème | Solution |
|----------|----------|
| **Extension ne charge pas** | Vérifiez manifest.json syntaxe JSON valide |
| **Erreur "background.scripts missing"** | Remplacez `service_worker` par `scripts` |
| **Popup ne s'ouvre pas** | Vérifiez `action.default_popup` dans manifest |
| **Content script ne s'exécute pas** | Vérifiez `host_permissions: ["<all_urls>"]` |
| **Bannière ne s'affiche pas** | Ouvrez F12 → Console, cherchez erreurs |
| **Icône manquante** | Vérifiez chemins `icons/icon-*.svg` |
| **Permission refusée** | Acceptez permissions lors du chargement |

### GitHub Pages

| Problème | Solution |
|----------|----------|
| **Site ne charge pas** | Attendez 1-2 minutes après git push |
| **CSS manquant sur GitHub Pages** | Chemins relatifs : `./ index.html` au lieu `/ index.html` |
| **404 sur sous-pages** | Vérifiez les chemins sont relatifs (`threats.html` pas `/threats.html`) |
| **Extension ne marche pas** | Extension n'est pas lancée localement, utiliser about:debugging |

### Firefox Add-ons Store

| Problème | Solution |
|----------|----------|
| **Rejet lors révision** | Lisez feedback entièrement, modifiez, resoumettez |
| **Permissions refusées** | Expliquez besoin technique de chaque permission |
| **Pas de screenshots** | Uploadez 3 screenshots (1280x800px chacun) |
| **Versioning** | Augmentez version dans manifest pour mise à jour |

---

## 📚 Documentation Complète

### Site Web
- [README.md du site](./README.md) - Documentation du site

### Extension Firefox
- [README.md extension](./cyberguard-extension/README.md) - Docs techniques
- [INSTALLATION_GUIDE.md](./cyberguard-extension/INSTALLATION_GUIDE.md) - Guide d'installation détaillé
- [TEST_PAGE.html](./cyberguard-extension/TEST_PAGE.html) - Page de test local

### Validation
- [checklist.md](./checklist.md) - Checklist validatio avant publication

---

## 🎯 Critères de Succès

Avant de considérer le projet comme "prêt" :

- [ ] **Site Web**
  - [ ] Accessible à http://localhost:PORT ✓
  - [ ] Responsive (mobile, tablette, desktop) ✓
  - [ ] Quiz fonctionne (feedback, score) ✓
  - [ ] Checklist sauvegarde (localStorage) ✓
  - [ ] WCAG AA accessible ✓

- [ ] **Extension Firefox**
  - [ ] Charge en mode développeur sans erreur ✓
  - [ ] Popup s'ouvre, affiche conseils ✓
  - [ ] Content script s'exécute (bannière, détection) ✓
  - [ ] Aucune collecte de données ✓

- [ ] **Publication**
  - [ ] Dépôt GitHub créé ✓
  - [ ] Site accessible via GitHub Pages ✓
  - [ ] Extension soumise sur addons.mozilla.org ✓
  - [ ] README complète pour utilisateurs ✓

---

## 📞 Support et Contribution

### Pour les Utilisateurs
- 📧 Email : votre-email@example.com
- 🐛 Bugs : Ouvrez une issue sur GitHub
- 💡 Idées : Créez une discussion GitHub

### Pour les Développeurs
- 🔍 Code source : C:\Users\GIGABYTE\Documents\projet
- 🐙 GitHub : https://github.com/USERNAME/cyberguard-awareness
- 📚 Wiki : À créer dans GitHub

---

## 📋 Checklist Finale Avant Lancement

```
SITE WEB
☐ Tous les fichiers HTML valident (validator.w3.org)
☐ CSS valide et responsive (jigsaw.w3.org)
☐ Quiz fonctionne correctement
☐ Checklist sauvegarde avec localStorage
☐ Mobile responsive (< 768px, < 480px)
☐ Accessible au clavier (Tab navigation)
☐ Pas d'erreur console (F12)

EXTENSION FIREFOX
☐ Manifest.json syntaxe valide
☐ Extension charge sans erreur (about:debugging)
☐ Popup taille 350x400px
☐ Content script + bannière fonctionne
☐ Pas d'erreur console (F12)
☐ Icônes SVG existantes

PUBLICATION
☐ Git initialisé localement
☐ Dépôt GitHub créé
☐ GitHub Pages activé
☐ Site accessible via https://USERNAME.github.io/...
☐ README complète

→ PRÊT POUR LE LANCEMENT !
```

---

## 🎓 Prochaines Étapes

### Court Terme (1 mois)
1. ✅ Valider avec la checklist
2. ✅ Publier sur GitHub Pages
3. ✅ Soumettre l'extension Firefox

### Moyen Terme (3 mois)
1. Collecter feedback utilisateurs
2. Ajouter plus de conseils (25+ au lieu de 15)
3. Tester avec des lycéens réels

### Long Terme (6-12 mois)
1. Ajouter un quiz adaptatif (difficultés)
2. Créer un certificat de sensibilisation
3. Intégration LMS (Google Classroom, Moodle)
4. Traductions (EN, ES, DE)
5. Application mobile (React Native)

---

## 🏆 Crédits et Licence

**Créateur :** Votre nom  
**Créé pour :** Sensibilisation aux cyberattaques pour lycéens  
**Licence :** MIT / Open-source (libre d'utilisation)  
**Source :** https://github.com/USERNAME/cyberguard-awareness

**Contributeurs :**
- Vous !
- Potentiellement d'autres (via GitHub)

---

## 📞 Besoin d'Aide ?

1. **Pour le site** → Consultez README.md dans le dossier racine
2. **Pour l'extension** → Consultez INSTALLATION_GUIDE.md
3. **Pour valider** → Suivez checklist.md
4. **Pour publier** → Revenez à ce document

---

**Bravo ! Vous avez un projet de sensibilisation aux cybermenaces complet et professionnel ! 🎉**

**Restez vigilant en ligne ! 🛡️**

*Créé avec ❤️ pour la sécurité numérique des lycéens et étudiants.*
