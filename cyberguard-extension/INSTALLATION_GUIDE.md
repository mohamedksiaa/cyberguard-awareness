# 🚀 Guide d'Installation - CyberGuard Extension

Cette extension Firefox a été conçue pour sensibiliser aux cyberattaques et protéger les lycéens et étudiants en ligne.

## ✅ Conditions Préalables

- Firefox 109 ou version ultérieure (recommandé **Firefox 115+**)
- Dossier `cyberguard-extension` avec tous les fichiers

## 📦 Installation Pas à Pas

### **Étape 1 : Ouvrir Firefox Developer Mode**

1. Ouvrez **Firefox**
2. Tapez dans la barre d'adresse : `about:debugging`
3. Appuyez sur **Entrée**
4. Une page de débogage s'ouvre

### **Étape 2 : Accéder aux Extensions Temporaires**

1. Sur la page `about:debugging`, cliquez sur **"This Firefox"** (panel gauche)
   - Ou allez directement à : `about:debugging#/runtime/this-firefox`

### **Étape 3 : Charger l'Extension**

1. Cherchez le bouton **"Load Temporary Add-on"** (Charger une extension temporaire)
2. Cliquez dessus
3. Une fenêtre de sélection de fichiers s'ouvre

### **Étape 4 : Sélectionner le Dossier**

1. Naviguez jusqu'au dossier `cyberguard-extension`
   - Chemin complet : `C:\Users\GIGABYTE\Documents\projet\cyberguard-extension`
2. Sélectionnez **n'importe quel fichier** du dossier (ex: `manifest.json`)
3. Cliquez sur **"Ouvrir"**

### **Étape 5 : Vérifier que l'Extension Marche**

✅ L'extension doit apparaître sur la page `about:debugging` dans la liste "Temporary Extensions"

Vous verrez :
```
CyberGuard - Sensibilisation Cyberattaques
ID: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

## 🎯 Utiliser l'Extension

### **Accéder à la Popup**

1. **Cliquez sur l'icône CyberGuard** 🛡️ en haut à droite de Firefox (barre d'outils)
2. Une popup de **350x400px** s'ouvre avec :
   - 💡 Le conseil de sécurité du jour
   - 🔒 L'analyse de l'URL actuelle
   - 🟢 Un badge de sécurité (Sûr/Attention/Danger)

### **Fonctionnalités de la Popup**

| Fonctionnalité | Description |
|---|---|
| **Conseil du jour** | Un nouveau conseille chaque 24h, personnalisé |
| **Bouton "Nouveau Conseil"** | Voir un conseil aléatoire immédiatement |
| **Analyse URL** | Affiche si le site est HTTPS/HTTP et détecte les risques |
| **Badge de sécurité** | Couleur rapide : 🟢 Safe / 🟡 Warning / 🔴 Danger |
| **Lien "Plus d'infos"** | Va vers le site de sensibilisation |

### **Bannière d'Avertissement Automatique**

Si la page actuelle est **suspecte**, une bannière colorée apparaît en haut :

- 🟢 **Vert** : Site sécurisé
- 🟡 **Orange** : Protocole HTTP ou anomalie mineure
- 🔴 **Rouge** : Domaine suspect, formulaire non sécurisé

**La bannière affiche :**
- ⚠️ Les avertissements spécifiques
- 💡 Des conseils de sécurité
- ✕ Un bouton pour la fermer

### **Détection des Formulaires Non Sécurisés**

Sur les pages avec champs mot de passe en HTTP, un **badge rouge** s'ajoute automatiquement au formulaire :

```
🔐 ATTENTION: Ce formulaire est sur HTTP (non sécurisé)
```

## 🔍 Exemples de Détection

### Sites Détectés comme Dangereux ⚠️

Essayez sur ces sites (simulés ou réels) :
- `http://example.com` (HTTP au lieu de HTTPS)
- `paypa1.com` (ressemble à Paypal)
- `g00gle.com` (Google contrefait)
- Sites avec formulaires mot de passe en HTTP

### Sites Détectés comme Sûrs ✅

- `https://www.google.com` (HTTPS, domaine valide)
- `https://www.facebook.com` (HTTPS, domaine correct)
- `https://www.amazon.com` (HTTPS, domaine correct)

## 🎓 Conseils Disponibles (15)

L'extension fournit 15 conseils différents qui changent aléatoirement chaque jour :

1. **Mots de passe forts** - 12+ caractères, mélangés
2. **Vérification 2FA** - Ajoutez une deuxième couche
3. **HTTPS obligatoire** - Cherchez le cadenas 🔒
4. **Avoidez le phishing** - Vérifiez l'email de l'expéditeur
5. **Vérifiez les URLs** - Les arnaqueurs changent un caractère
6. **Pas de téléchargements suspects** - Les pirates les utilisent
7. **Wi-Fi public = risque** - Utilisez un VPN
8. **Mises à jour obligatoires** - Elles ferment les failles
9. **Ransomware = sauvegarde** - Protégez vos données
10. **Sécurité réseaux sociaux** - Défiez les inconnus
11. **Gestionnaire de mots de passe** - Plus facile et sûr
12. **Ingénierie sociale** - Les arnaqueurs copient l'identité
13. **Antivirus à jour** - Nécessaire mais pas suffisant
14. **Données personnelles = or** - Limitez ce que vous partagez
15. **Vérifiez avant de cliquer** - Les faux sites ressemblent aux vrais

## 🔧 Dépannage

### La Popup Ne S'Ouvre Pas

1. **Vérifiez l'icône** 🛡️ en haut à droite
2. Si absent :
   - Allez à `about:addons`
   - Cherchez "CyberGuard"
   - Cliquez sur ⋯ → "Permission et paramètres"
   - Assurez-vous qu'elle est "Activée"

### La Bannière d'Avertissement Ne Montre Pas

1. Cette bannière s'affiche **seulement sur les pages suspectes**
2. Essayez sur `http://example.com` (HTTP non sécurisé)
3. Ouvrez la **console de développement** (F12) pour voir les logs

### L'Extension Disparaît au Redémarrage

C'est normal ! Les **extensions temporaires** sont déchargées au redémarrage de Firefox.

**Solution :** 
- Rechargez-la via `about:debugging` chaque session
- OU installez-la de façon permanente (voir section suivante)

## 🔌 Installation Permanente

### Option 1 : Firefox Developer Edition (Débutants)

1. Téléchargez [Firefox Developer Edition](https://www.mozilla.org/fr/firefox/developer/)
2. Refaites l'installation temporaire
3. L'extension persistera via un profil de développement

### Option 2 : Empaquetage XPI (Avancé)

```bash
# Créer une archive XPI
zip -r cyberguard.xpi cyberguard-extension/*

# Installer manuellement dans Firefox
# about:addons → ⚙️ → Install from file
```

### Option 3 : Soumettre à addons.mozilla.org

Pour une distribution officielle :
1. Créez un compte sur [addons.mozilla.org](https://addons.mozilla.org)
2. Préparez des screenshots et une description
3. Soumettez l'extension pour révision (1-5 jours)
4. Une fois approuvée, tout le monde peut l'installer directement

## 🛡️ Sécurité et Confidentialité

Cette extension :

✅ **NE collecte PAS vos données**
- Tous les traitements se font localement
- Aucun envoi vers un serveur externe
- Pas de tracking, pas de publicités

✅ **UTILISE uniquement le stockage local**
- Vos préférences et l'historique restent sur votre PC
- Supprimés si vous désinstallez l'extension

✅ **EST open-source**
- Vous pouvez lire chaque ligne de code
- Vérifiez vous-même qu'il n'y a pas de malveillance

## 📚 Fichiers Inclus

```
cyberguard-extension/
├── manifest.json          ← Configuration Firefox
├── popup.html            ← Interface de la popup
├── popup.css             ← Styles (bleu/vert/sombre)
├── popup.js              ← Logique popup + analyse
├── background.js         ← Service worker (arrière-plan)
├── content.js            ← Analyse des pages web
├── icons/
│   ├── icon-16.svg       ← Icône toolbar (petite)
│   ├── icon-48.svg       ← Icône toolbar (moyenne)
│   └── icon-128.svg      ← Icône marketplace (grande)
├── README.md             ← Documentation complète
└── INSTALLATION_GUIDE.md ← Ce fichier
```

## 📞 Questions et Aide

### Où est-ce que CyberGuard enregistre les données ?

- **Conseils du jour** : `chrome.storage.local`
- **Historique** : Conservé 30 jours max
- **Pas d'infos personnelles** : Aucune donnée utilisateur collectée

### Comment ajouter plus de conseils ?

Éditez `popup.js` et ajoutez à la liste `adviceList` :

```javascript
const adviceList = [
  // ... conseils existants ...
  {
    title: "Mon nouveau conseil",
    content: "Contenu du conseil..."
  }
];
```

### Comment ajouter des patterns de détection ?

Éditez `popup.js` et `content.js`, modifiez `suspiciousPatterns` :

```javascript
const suspiciousPatterns = [
  // ... patterns existants ...
  /nouvelles-lettre-douteuse\.com/i
];
```

## 🎉 Bravo !

Vous avez installé CyberGuard avec succès ! 🎊

L'extension fonctionne maintenant à chaque fois que vous naviguez sur Firefox.

**Prochaines étapes :**
1. 👉 Cliquez sur l'icône 🛡️ pour ouvrir la popup
2. 👀 Consultez le conseil du jour
3. 🔍 Naviguez sur quelques sites pour voir les avertissements
4. 📚 Lisez la documentation complète dans `README.md`

---

## 🚀 Raccourcis Utiles

| Action | URL/Raccourci |
|---|---|
| Voir l'extension | `about:addons` |
| Mode débogage | `about:debugging` |
| Consoler navigateur | `F12` |
| Recharger l'extension | Bouton "Reload" dans `about:debugging` |
| Consulter les logs | F12 → Console → Onglet "Content" |

---

**Restez vigilant en ligne ! 🛡️**

Créé pour sensibiliser les lycéens et étudiants aux cybermenaces.
