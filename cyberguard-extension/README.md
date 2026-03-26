# CyberGuard - Extension Firefox de Sensibilisation aux Cyberattaques

Une extension Firefox gratuite et open-source pour sensibiliser aux cyberattaques et aider à identifier les sites web potentiellement dangereux.

## 🎯 Fonctionnalités

### 1. **Popup d'Extension (350x400px)**
- 📋 **Conseil de sécurité du jour** : Un conseil aléatoire changé chaque 24h
- 🔄 **Bouton "Nouveau Conseil"** : Voir un autre conseil immédiatement
- 🛡️ **Analyse de sécurité de l'URL actuelle** : 
  - Détecte si le site est en HTTP ou HTTPS
  - Identifie les domaines suspects (look-alikes)
  - Analyse les sous-domaines anormaux
  - Détecte les caractères trompeurs (0/O, 1/l/I)
- 📊 **Badge de sécurité** : Affiche le niveau de risque (Sûr/Attention/Danger)
- 🔗 **Lien vers le site de sensibilisation**

### 2. **Content Script (Analyse en Temps Réel)**
- ✅ **Détection de formulaires non sécurisés** : Signale les champs mot de passe sur HTTP
- 🚩 **Bannière d'avertissement** : Affichée discrètement en haut de la page si détection de risque
- 🎯 **Détection d'URLs trompeurs** : 
  - paypa1.com (au lieu de paypal.com)
  - g00gle.com (au lieu de google.com)
  - amaz0n.com, f4cebook.com, etc.
- 🔴 **Badge coloré dans la popup** : 
  - 🟢 Vert = Site sûr (HTTPS, pas de risque)
  - 🟡 Orange = Attention (HTTP ou anomalie mineure)
  - 🔴 Rouge = Danger (URL suspecte, formulaire non sécurisé)

### 3. **Service Worker (Background)**
- 🔄 Gère les événements d'arrière-plan
- 📦 Stockage local des données (conseils, historique)
- 🧹 Nettoyage automatique des données anciennes (>30 jours)

## 📁 Structure des Fichiers

```
cyberguard-extension/
├── manifest.json          # Configuration de l'extension
├── popup.html            # Interface popup (350x400px)
├── popup.css             # Styles modernes (bleu/vert/sombre)
├── popup.js              # Logique popup + analyse URL
├── background.js         # Service worker
├── content.js            # Script injecté dans toutes les pages
├── icons/
│   ├── icon-16.svg      # Icône 16x16
│   ├── icon-48.svg      # Icône 48x48
│   └── icon-128.svg     # Icône 128x128
└── README.md            # Ce fichier
```

## 🚀 Installation

### Pour Firefox

1. **Ouvrir Firefox** et accédez à `about:debugging#/runtime/this-firefox`
2. **Cliquer sur "Charger une extension temporaire"**
3. **Sélectionner le dossier** `cyberguard-extension/`
4. L'extension est maintenant active ! 🎉

### Pour une Installation Permanente

- Empaqueter l'extension comme `.xpi` via Firefox Developer Edition
- Soumettre sur [addons.mozilla.org](https://addons.mozilla.org) (requiert révision)

## 🎨 Couleurs et Thèmes

L'extension utilise les couleurs cohérentes avec le site de sensibilisation :
- **Fond sombre** : `#0a0e1f` (bleu très foncé)
- **Accent bleu** : `#3b82f6` 
- **Accent vert** : `#10b981`
- **Avertissement** : `#f59e0b` (orange)
- **Danger** : `#ef4444` (rouge)

## 📊 Conseils Stockés (15 Conseils)

1. ✔️ Mots de passe forts
2. ✔️ Vérification à 2 facteurs (2FA)
3. ✔️ HTTPS obligatoire
4. ✔️ Attention au phishing
5. ✔️ Vérifier les URLs
6. ✔️ Ne pas télécharger de sources inconnues
7. ✔️ Wi-Fi public = risque
8. ✔️ Mises à jour obligatoires
9. ✔️ Ransomware = sauvegarde
10. ✔️ Sécurité réseaux sociaux
11. ✔️ Gestionnaire de mots de passe
12. ✔️ Ingénierie sociale
13. ✔️ Antivirus à jour
14. ✔️ Données personnelles = or
15. ✔️ Vérifier avant de cliquer

## 🔒 Sécurité et Confidentialité

- ✅ **Aucune collecte de données** : Tout fonctionne localement
- ✅ **Stockage local** : Les données restent sur votre ordinateur
- ✅ **Pas de tracking** : Aucun serveur, aucune connexion externe*
- ✅ **Code transparent** : Vous pouvez lire et vérifier tout le code
- ✅ **Pas de dépendances** : Vanilla JavaScript uniquement

*À part les liens externes vers le site de sensibilisation (lien "Plus d'infos")

## 🛠️ Détails Techniques

### Manifest V3 (Firefox Compatible)

```json
{
  "manifest_version": 3,
  "permissions": ["activeTab", "storage", "tabs"],
  "host_permissions": ["<all_urls>"]
}
```

### Permissions Expliquées

- `activeTab` : Accéder à l'URL de l'onglet actuel
- `storage` : Stocker le conseil du jour et l'historique
- `tabs` : Détecter le changement d'onglet
- `<all_urls>` : Exécuter le content script partout

## 🔍 Patterns Détectés

### Look-alikes (Domaines Contrefaits)
- `paypa1.com`, `paypa[1l].com`
- `g[0o]gle.com`
- `[0o]ff[1l]ce.com` (Office)
- `amaz[0o]n.com`
- `f[1l]cebook.com`

### Autres Anomalies
- Protocol HTTP au lieu de HTTPS
- Adresse IP comme domaine (`192.168.1.1`)
- Sous-domaines excessifs (>4)
- Caractères trompeurs (0/O, 1/l/I ensemble)
- Domaines TLD suspects (`.tk`, `.ml`, `.ga`, `.cf`)

## 🎓 Pour les Lycéens/Étudiants

Cette extension est conçue pour :
- 🧠 Sensibiliser aux risques de sécurité en ligne
- 📚 Fournir des conseils pratiques et quotidiens
- ⚠️ Alerter sur les sites potentiellement dangereux
- 🛡️ Protéger contre le phishing et le vol d'identifiants

## 👨‍💻 Développement et Contribution

Vous pouvez améliorer l'extension :

1. **Ajouter des patterns** : Modifier `suspiciousPatterns` dans `popup.js` et `content.js`
2. **Ajouter des conseils** : Augmenter la liste `adviceList` dans `popup.js`
3. **Améliorer les styles** : Modifier `popup.css`
4. **Localiser** : Créer des versions en différentes langues

## 📝 Licence

Open-source et gratuit à des fins éducatives.

## 📞 Support

Pour des questions ou des améliorations :
- Consultez le code (tout est commenté)
- Testez sur différents sites web
- Remontez les faux positifs

## 🔄 Mises à Jour

**v1.0.0** (26 Mars 2026)
- ✅ Première version complète
- ✅ 15 conseils disponibles
- ✅ Analyse d'URL en temps réel
- ✅ Détection de formulaires non sécurisés
- ✅ Bannière d'avertissement
- ✅ Icônes SVG

---

**Restez vigilant en ligne ! 🛡️✨**

Créé pour sensibiliser les lycéens et étudiants aux cybermenaces.
