# 📋 Checklist de Validation - CyberGuard

Avant de publier le projet, vérifiez chaque point ci-dessous.

---

## ✅ PARTIE 1 : Tests HTML/CSS

### Validation W3C HTML

- [ ] **Accédez à [validator.w3.org](https://validator.w3.org/)**
- [ ] **Uploadez/testez chaque fichier HTML :**
  - [ ] `index.html` → 0 erreur, < 5 avertissements
  - [ ] `threats.html` → 0 erreur, < 5 avertissements
  - [ ] `quiz.html` → 0 erreur, < 5 avertissements
  - [ ] `tips.html` → 0 erreur, < 5 avertissements

### Validation W3C CSS

- [ ] **Accédez à [jigsaw.w3.org/css-validator](https://jigsaw.w3.org/css-validator/)**
- [ ] **Testez `style.css` :**
  - [ ] 0 erreur
  - [ ] < 10 avertissements (OK pour les vendor-prefixes)
  - [ ] Couleurs contrastées (WCAG AA minimum)

### Tests Responsive Design

#### Desktop (1920x1080, 1366x768)
- [ ] **index.html**
  - [ ] Hero section s'affiche correctement
  - [ ] Cartes (12) bien alignées en grille 4 colonnes
  - [ ] Navigation horizontale visible
  - [ ] Footer visible et complet
  - [ ] Pas de scroll horizontal

- [ ] **threats.html**
  - [ ] 4 cartes menaces visibles en 2x2
  - [ ] Tableau de comparaison lisible
  - [ ] Images/icônes SVG correctement dimensionnées
  - [ ] Pas de scroll horizontal

- [ ] **quiz.html**
  - [ ] Quiz s'affiche sans scroll excessif
  - [ ] Barre de progression visible
  - [ ] Boutons "Suivant/Précédent" en bas
  - [ ] Feedback feedback immédiat visible

- [ ] **tips.html**
  - [ ] 10 items checklist en une colonne
  - [ ] Barre de progression visible
  - [ ] Checkboxes fonctionnelles
  - [ ] Message de completion visible

#### Tablette (768x1024 - iPad)
- [ ] Tous les sites s'affichent sans scroll horizontal
- [ ] Boutons sont cliquables (size ≥ 44x44px)
- [ ] Cards s'ajustent en 2 colonnes
- [ ] Navigation hamburger fonctionne (si < 768px)

#### Mobile (375x667 - iPhone)
- [ ] Tous les sites s'affichent sans scroll horizontal
- [ ] Texte lisible (font-size ≥ 14px, line-height ≥ 1.5)
- [ ] Cards s'empilent en 1 colonne
- [ ] Hamburger menu visible et fonctionnel
- [ ] Boutons cliquables (size ≥ 44x44px)
- [ ] Popup extension affichée correctement (350x400px)

#### Vérification avec Firefox DevTools
```
F12 → Onglet "Responsive Design Mode" (Ctrl+Shift+M)
Tester toutes les résolutions ci-dessus
```

### Tests CSS Visuels

- [ ] **Thème sombre appliqué partout**
  - [ ] Fond `#0a0e1f` / `#050608`
  - [ ] Texte `#f1f5f9` (blanc cassé)
  - [ ] Accent bleu `#3b82f6`
  - [ ] Accent vert `#10b981`

- [ ] **Animations fonctionnelles**
  - [ ] Fade-in au chargement
  - [ ] Hover sur cards (translateY, couleur)
  - [ ] Transitions fluides (0.3s)

- [ ] **Couleurs contrastées**
  - [ ] Texte blanc sur fond sombre : ratio ≥ 4.5:1
  - [ ] Lien bleu sur fond sombre : ratio ≥ 4.5:1
  - [ ] Texte gris sur fond sombre : ratio ≥ 3:1

---

## ✅ PARTIE 2 : Tests JavaScript

### Quiz.html

**Test 1 : Affichage des Questions**
- [ ] Au chargement, Question 1/10 s'affiche
- [ ] Barre de progression à 10% (1/10)
- [ ] Compteur "Question 1 / 10" visible
- [ ] 4 options de réponse présentes

**Test 2 : Sélection d'une Réponse**
- [ ] Cliquez sur une option
- [ ] Le feedback s'affiche immédiatement (✓ ou ✗)
- [ ] L'explication s'affiche
- [ ] Les boutons "Suivant" et "Précédent" apparaissent
- [ ] Les radios deviennent désactivées (pas de modification)
- [ ] Scroll vers la question pour voir le feedback

**Test 3 : Navigation**
- [ ] Bouton "Suivant" → passe à Q2
- [ ] Compteur passe à "2 / 10"
- [ ] Barre de progression à 20%
- [ ] Bouton "Précédent" → revient à Q1
- [ ] Q1 : Réponse précédente conservée

**Test 4 : Dernière Question**
- [ ] Naviguez jusqu'à Q10
- [ ] Répondez à Q10
- [ ] Cliquez "Suivant" → affiche les résultats

**Test 5 : Écran Résultats**
- [ ] Score s'affiche : "X/10"
- [ ] Cercle avec gradient bleu/vert
- [ ] Message personnalisé basé sur le score :
  - [ ] 0-4 : "Débutant" (rouge)
  - [ ] 5-7 : "Intermédiaire" (bleu)
  - [ ] 8-10 : "Expert" (vert)
- [ ] Bouton "Recommencer" reload la page
- [ ] Tous les scores sont sauvegardés dans un tableau

**Test 6 : Validation du Score**
- [ ] Répondez correctement à TOUTES les questions
- [ ] Score final = 10/10 ✓
- [ ] Répondez incorrectement à une question
- [ ] Score final = 9/10 ✓

### Tips.html

**Test 1 : Affichage Checklist**
- [ ] 10 items checklist visibles
- [ ] Chaque item a :
  - [ ] Checkbox vide (non coché)
  - [ ] Icône SVG
  - [ ] Titre du réflexe
  - [ ] Description courte
  - [ ] Section "tips" replié initialement

**Test 2 : Progression**
- [ ] Barre de progression à 0% (0/10)
- [ ] Texte "0 sur 10 réflexes adoptés"
- [ ] Pas de message de completion

**Test 3 : Cocher un Item**
- [ ] Cliquez sur checkbox item 1
- [ ] Checkbox devient coché ✓
- [ ] Barre progresse à 10% (1/10)
- [ ] Texte change en "1 sur 10 réflexes adoptés"
- [ ] Item 1 reste coché après refresh (localStorage)

**Test 4 : Progression Complète**
- [ ] Cochez tous les 10 items
- [ ] Barre atteint 100%
- [ ] Message "🎉 Bravo !" apparaît
- [ ] Animation de celebration

**Test 5 : Décochage**
- [ ] Décochez item 5
- [ ] Barre revient à 90% (9/10)
- [ ] Message "Bravo" disparaît

**Test 6 : Persistance localStorage**
- [ ] Cochez items 2, 5, 8
- [ ] Fermez la page (F4 ou naviguez ailleurs)
- [ ] Revenez à tips.html
- [ ] Items 2, 5, 8 sont encore cochés ✓
- [ ] Barre indique 30% (3/10)

**Test 7 : Sections Tips Repliables**
- [ ] Cliquez sur un item pour le déplier
- [ ] Section "tips" s'affiche (conseil pratique)
- [ ] Cliquez à nouveau pour replier
- [ ] Section disparaît

### Quiz.html + Tips.html : Navigation

- [ ] Dans nav, cliquez "Quiz" → quiz.html charge
- [ ] Dans nav, cliquez "Conseils" → tips.html charge
- [ ] Nav active link indique la page actuelle

### Index.html : Liens

- [ ] Logo "CyberGuard" → revient à index.html
- [ ] Boutons "Voir menaces" → threats.html
- [ ] Boutons "Quiz" → quiz.html
- [ ] Boutons "Conseils" → tips.html
- [ ] Tous les liens ouvrent dans la même page (pas _blank)

---

## ✅ PARTIE 3 : Tests Accessibilité (WCAG AA)

### Contraste des Couleurs

```
Rapport minimum WCAG AA : 4.5:1 (normal), 3:1 (large)
Outil : https://webaim.org/resources/contrastchecker/
```

- [ ] Texte blanc (#f1f5f9) sur fond sombre (#0a0e1f) → ratio ✓
- [ ] Texte gris (#cbd5e1) sur fond sombre → ratio ✓
- [ ] Lien bleu (#3b82f6) sur fond sombre → ratio ✓
- [ ] Lien vert (#10b981) sur fond sombre → ratio ✓
- [ ] Bouton primary (gradient) → lisible ✓

### Clavier Navigation

- [ ] **Tabulation** : Tous les boutons/liens accessibles en Tab
- [ ] **Focus** : Élément focusé clairement visible (border/outline)
- [ ] **Enter/Space** : Boutons activables avec Enter
- [ ] **Quiz** : Radio buttons navigables avec flèches (↑↓)
- [ ] **Checklist** : Checkboxes activables avec Space

Tester avec :
```
1. Cliquez sur la page
2. Appuyez Tab plusieurs fois
3. Vérifiez que tous les éléments sont accessibles
4. Appuyez Enter/Space pour activer
```

### Screen Reader (Lecteur d'Écran)

Téléchargez [NVDA (gratuit)](https://www.nvaccess.org/) sur Windows

- [ ] **Page index.html**
  - [ ] NVDA annonce "CyberGuard - Accueil"
  - [ ] Heading structure (H1 > H2 > H3)
  - [ ] Links annoncés avec description

- [ ] **Quiz**
  - [ ] Question annoncée
  - [ ] Options annoncées avec numérotation
  - [ ] Feedback annoncé
  - [ ] Score annoncé

- [ ] **Checklist**
  - [ ] Items annoncés
  - [ ] État checkbox (coché/non-coché) annoncé
  - [ ] Progression annoncée

### Labels et ARIA

- [ ] **Tous les input ont des labels** ou `aria-label`
- [ ] **Progress bars ont `role="progressbar"`** + `aria-valuenow/min/max`
- [ ] **Boutons ont des labels clairs**
- [ ] **Images SVG ont des descriptions** (title ou alt)

Vérifier dans F12 :
```
F12 → Onglet "Accessibility" → Vérifier l'arborescence
```

### Taille des Éléments Interactifs

- [ ] **Boutons** : minimum 44x44 pixels ✓
- [ ] **Checkboxes** : clickable size ≥ 44x44px ✓
- [ ] **Links** : minimum 44x44px ✓

---

## ✅ PARTIE 4 : Tests Extension Firefox

### Installation

- [ ] **Firefox 109+** installé ✓
- [ ] Accédez à `about:debugging#/runtime/this-firefox`
- [ ] **"Load Temporary Add-on"** bouton visible
- [ ] Sélectionnez dossier `cyberguard-extension/`
- [ ] Extension charge sans erreur ✓

### Vérification dans about:addons

- [ ] Extension "CyberGuard" visible ✓
- [ ] Icône 🛡️ affichée ✓
- [ ] Description complète ✓
- [ ] Version "1.0.0" ✓
- [ ] État "Enabled" ✓

### Icône Toolbar

- [ ] Icône 🛡️ visible en haut à droite ✓
- [ ] Au survol, tooltip "CyberGuard - Conseil de sécurité du jour" ✓
- [ ] Cliquer l'icône ouvre la popup (350x400px) ✓

### Popup Tests

**Conseil du Jour**
- [ ] Un conseil s'affiche (ex: "Mots de passe forts")
- [ ] Contenu du conseil visible et lisible
- [ ] Date du jour affichée
- [ ] Bouton "🔄 Nouveau Conseil" visible
- [ ] Cliquer le bouton → autre conseil aléatoire

**Analyse URL**
- [ ] Section "🔒 Sécurité de cette page" affichée
- [ ] URL actuelle affichée (hostname seulement)
- [ ] Protocole affiché (HTTPS ✓ ou HTTP ✗)
- [ ] Risque détecté affiché (Aucun / Warning / Danger)

**Badge de Sécurité**
- [ ] En haut de la popup
- [ ] Couleur change avec le risque :
  - [ ] Vert (Safe) si https://
  - [ ] Orange (Warning) si http://
  - [ ] Rouge (Danger) si domaine suspect

**Design**
- [ ] Popup width = 350px, height ≥ 400px
- [ ] Couleurs cohérentes (bleu/vert/sombre)
- [ ] No horizontal scrollbar
- [ ] Scrollbar visible si contenu > 400px

### Content Script Tests

**Bannière d'Avertissement**
- [ ] Accédez à `http://example.com`
- [ ] Bannière orange apparaît en haut : "🔓 Site non sécurisé (HTTP)"
- [ ] Bannière fermable avec bouton ✕
- [ ] Message technique et conseils visibles

**Formulaires Non Sécurisés**
- [ ] Accédez à un site HTTP avec formulaire
- [ ] Badge rouge apparaît sur le formulaire : "🔐 ATTENTION: HTTP"
- [ ] Badge ne s'affiche pas sur pages HTTPS

**Détection Look-alikes**
- [ ] Naviguez sur `g00gle.com` (simulé/réel)
- [ ] Popup indique "Domaine suspect"
- [ ] Badge devient rouge

**Pas de Bannière sur Sites Sûrs**
- [ ] Accédez à `https://google.com`
- [ ] Pas de bannière d'avertissement
- [ ] Popup indique "Sûr" (vert)

### Permissions Tests

- [ ] Extension demande permissions ? → Acceptez
- [ ] Accédez à **multiple sites** :
  - [ ] Google, Facebook, Amazon, Wikipedia
  - [ ] Content script s'exécute partout (pas d'erreur)
  - [ ] Popup fonctionne sur chaque site

**Test de Permissions :**
```
F12 → Console
Cherchez "CyberGuard Content Script chargé"
Si présent → permissions OK ✓
```

### Storage Tests

**Données Stockées Localement**
- [ ] Conseil du jour changé (24h après) ?
- [ ] Checklist de tips.html sauvegardée ?

Vérifier dans F12 :
```
F12 → Storage → Local Storage → moz-extension://...
Cherchez "adviceDate", "adviceIndex"
```

### Console Errors

- [ ] Ouvrez F12 → Console
- [ ] Pas d'erreur en rouge ✓
- [ ] Logs "CyberGuard Content Script chargé" présents ✓
- [ ] Pas d'avertissement CORS ✓

---

## ✅ PARTIE 5 : Tests Cross-Browser (Optionnel)

- [ ] **Chrome/Edge** : Extension marche ? (Manifest V3 compatible)
- [ ] **Safari** : N/A (pas de support)
- [ ] **Brave** : Extension compatible (Chromium-based)

---

## ✅ PARTIE 6 : Tests de Performance

### Temps de Chargement

```
Acceptable : < 3 secondes
Excellent : < 1 seconde
```

- [ ] **index.html** charge en < 1s ✓
- [ ] **threats.html** charge en < 1s ✓
- [ ] **quiz.html** charge en < 1s ✓
- [ ] **tips.html** charge en < 1s ✓

Mesurer avec **Firefox DevTools** :
```
F12 → Network → Recharger (Ctrl+Shift+R)
Voir "DOMContentLoaded" et "Load" time
```

### Taille des Fichiers

- [ ] **style.css** < 50 KB ✓
- [ ] **script.js** < 50 KB ✓
- [ ] **popup.js** < 20 KB ✓
- [ ] **content.js** < 30 KB ✓
- [ ] Pas d'images non optimisées ✓

### RAM Usage Extension

- [ ] Extension use < 10 MB RAM (normal)
- [ ] Vérifier dans about:memory :
  ```
  Tab Firefox → Ctrl+Shift+Delete → TypeMemory
  Cherchez "CyberGuard"
  ```

---

## ✅ PARTIE 7 : Erreurs Fréquentes à Corriger

### Erreurs HTML Courantes

```
❌ ERREUR : <img> sans alt
✅ CORRECTION : <img alt="description">

❌ ERREUR : <button> sans type
✅ CORRECTION : <button type="button">

❌ ERREUR : ID duplié dans la page
✅ CORRECTION : Chaque ID unique

❌ ERREUR : <form> sans méthode
✅ CORRECTION : <form method="POST" action="">

❌ ERREUR : Input sans label
✅ CORRECTION : <label for="id">Label</label><input id="id">
```

### Erreurs CSS Courantes

```
❌ ERREUR : !important partout
✅ CORRECTION : Utiliser spécificité normale

❌ ERREUR : Width 100vw + padding → scroll horizontal
✅ CORRECTION : Width 100%, box-sizing border-box

❌ ERREUR : Font-size en px fixe (pas responsive)
✅ CORRECTION : Utiliser rem ou media queries

❌ ERREUR : Couleur bas contraste
✅ CORRECTION : Vérifier ratio 4.5:1 minimum
```

### Erreurs JavaScript Courantes

```
❌ ERREUR : Scope global pollué
✅ CORRECTION : IIFE ou modules

❌ ERREUR : Event listener dupliqué
✅ CORRECTION : removeEventListener avant d'ajouter

❌ ERREUR : Pas de vérification null
✅ CORRECTION : if (element) {...}

❌ ERREUR : Async sans await
✅ CORRECTION : await ou .then()

❌ ERREUR : localStorage sans try/catch
✅ CORRECTION : try { localStorage.setItem(...) } catch(e) {}
```

### Erreurs d'Accessibilité Courantes

```
❌ ERREUR : Button sans texte visible
✅ CORRECTION : <button>Texte</button> ou aria-label

❌ ERREUR : Focus invisible
✅ CORRECTION : outline ou box-shadow sur :focus

❌ ERREUR : Formulaire sans label
✅ CORRECTION : <label for="id">

❌ ERREUR : Couleur seule pour communiquer
✅ CORRECTION : Couleur + texte/icône

❌ ERREUR : Lien générique "Cliquez ici"
✅ CORRECTION : Lien descriptif "Voir plus d'infos"
```

### Erreurs d'Extension Firefox Courantes

```
❌ ERREUR : background.service_worker sans scripts
✅ CORRECTION : "scripts": ["background.js"]

❌ ERREUR : Content script ne s'exécute pas
✅ CORRECTION : Vérifier "matches": ["<all_urls>"]

❌ ERREUR : Popup ne s'ouvre pas
✅ CORRECTION : Vérifier manifest.json action.default_popup

❌ ERREUR : Icône not found
✅ CORRECTION : Vérifier chemins icons/ dans manifest

❌ ERREUR : Permission manquante
✅ CORRECTION : Ajouter dans "permissions" et "host_permissions"

❌ ERREUR : chrome.storage undefined
✅ CORRECTION : Ajouter "storage" dans permissions
```

---

## 📊 Résumé de Vérification

| Catégorie | Points | Status |
|-----------|--------|--------|
| **HTML/CSS Validation** | 10 | ☐ OK |
| **Responsive Design** | 15 | ☐ OK |
| **JavaScript/Quiz** | 20 | ☐ OK |
| **Checklist/Tips** | 15 | ☐ OK |
| **Accessibilité** | 20 | ☐ OK |
| **Extension Firefox** | 15 | ☐ OK |
| **Performance** | 5 | ☐ OK |
| **TOTAL** | **100** | ☐ OK |

---

## 🎉 Avant le Lancement

```
✅ Tous les points vérifiés ?
✅ Aucune erreur en console (F12) ?
✅ Extension charge sans problème ?
✅ Site responsive sur mobile ?
✅ Accessible au clavier ?

→ VOUS ÊTES PRÊT À PUBLIER ! 🚀
```

---

**Notes additionnelles :**
- Refaites cette checklist après chaque modification majeure
- Testez sur plusieurs navigateurs (Firefox, Chrome si possible)
- Demandez à d'autres utilisateurs de tester avant lancement
- Gardez une trace des bugs trouvés et des corrections

---

**Bonne chance ! Restez vigilant en ligne ! 🛡️**
