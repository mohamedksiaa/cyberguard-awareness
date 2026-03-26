// ===== DONNÉES DES CONSEILS =====
const adviceList = [
  {
    title: "Mots de passe forts",
    content: "Créez des mots de passe uniques de 12+ caractères avec majuscules, minuscules, chiffres et symboles. N'utilisez JAMAIS le même mot de passe pour plusieurs comptes."
  },
  {
    title: "Vérification à 2 facteurs",
    content: "Activez la 2FA (SMS, authenticator app) sur vos comptes importants. C'est votre meilleure protection contre le vol de mots de passe."
  },
  {
    title: "HTTPS obligatoire",
    content: "Cherchez le cadenas 🔒 dans la barre d'adresse. N'entrez JAMAIS vos identifiants ou données bancaires sur un site en HTTP (non sécurisé)."
  },
  {
    title: "Attention au phishing",
    content: "Les vrais signes de phishing : une adresse email suspecte, une urgence artificielle, la demande de données sensibles. Les banques ne demandent JAMAIS vos données par email."
  },
  {
    title: "Vérifiez les URLs",
    content: "Avant de cliquer, survolez les liens pour voir l'URL réelle. Cherchez les fautes d'orthographe et les domaines modifiés (ex: paypa1.com au lieu de paypal.com)."
  },
  {
    title: "Ne téléchargez pas de sources inconnues",
    content: "Les apps et logiciels piratés contiennent souvent des malwares. Téléchargez toujours depuis les sources officielles (App Store, Google Play, sites officiels)."
  },
  {
    title: "Wi-Fi public = risque",
    content: "Évitez de vérifier votre email ou vos comptes bancaires sur le Wi-Fi public d'un café. Utilisez un VPN si vous devez absolument vous connecter."
  },
  {
    title: "Mises à jour obligatoires",
    content: "Les mises à jour ferment les failles de sécurité. Mettez à jour votre Windows, Mac, Linux et vos applications dès que possible."
  },
  {
    title: "Ransomware = sauvegarde",
    content: "Un ransomware chiffre vos fichiers et demande une rançon. Votre meilleure défense : faites des sauvegardes régulières hors ligne (disque dur externe)."
  },
  {
    title: "Sécurité réseaux sociaux",
    content: "N'acceptez pas les demandes d'amis inconnus et défiez-vous des profils suspects qui vous demandent de l'argent ou des données personnelles."
  },
  {
    title: "Gestionnaire de mots de passe",
    content: "Utilisez un gestionnaire comme Bitwarden, 1Password ou KeePass pour stocker vos mots de passe complexes. C'est plus sûr et facile."
  },
  {
    title: "Ingénierie sociale",
    content: "Les arnaqueurs se font passer pour le support IT, votre banque ou un ami. Vérifiez toujours l'identité avant de donner des infos sensibles."
  },
  {
    title: "Antivirus à jour",
    content: "Un bon antivirus/antimalware aide à détecter les menaces. Mais aucun antivirus n'est 100% efficace - la vigilance reste votre meilleur outil."
  },
  {
    title: "Données personnelles = or",
    content: "Les hackers achètent vos données personnelles. Limitez ce que vous partagez en ligne. Consultez les paramètres de confidentialité de vos réseaux sociaux."
  },
  {
    title: "Vérifiez avant de cliquer",
    content: "Si vous recevez un email vous demandant de cliquer, allez directement sur le site officiel au lieu de suivre le lien. Les arnaqueurs copient les sites."
  }
];

// ===== PATTERNS POUR DÉTECTER LES URLs SUSPECTES =====
const suspiciousPatterns = [
  /paypa[1l]+\.com/i,           // Paypal look-alikes
  /g[0o]ogle\.com/i,             // Google look-alikes
  /[0o]ff[1l]ce\.com/i,          // Office look-alikes
  /amaz[0o]n\.com/i,             // Amazon look-alikes
  /f[1l]cebook\.com/i,           // Facebook look-alikes
  /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/, // IP address instead of domain
  /[a-z0-9-]{30,}\.com/i,        // Suspiciously long subdomain
  /\.tk|\.ml|\.ga|\.cf/i         // Free domain TLDs (often used for phishing)
];

// ===== OBTENIR LE CONSEIL DU JOUR =====
function getTodayAdvice() {
  return new Promise((resolve) => {
    const today = new Date().toDateString();
    
    chrome.storage.local.get(['adviceDate', 'adviceIndex'], (data) => {
      let index = data.adviceIndex || 0;
      
      // Si la date a changé, choisir un nouveau conseil aléatoire
      if (data.adviceDate !== today) {
        index = Math.floor(Math.random() * adviceList.length);
        chrome.storage.local.set({
          adviceDate: today,
          adviceIndex: index
        });
      }
      
      resolve({
        advice: adviceList[index],
        date: today,
        index: index
      });
    });
  });
}

// ===== ANALYSER LA SÉCURITÉ DE L'URL =====
function analyzeURL(url) {
  try {
    const urlObj = new URL(url);
    const hostname = urlObj.hostname;
    const protocol = urlObj.protocol;
    
    let riskLevel = 'safe';
    let riskStr = 'Aucun risque détecté';
    let risks = [];
    
    // Vérifier le protocole
    if (protocol === 'http:') {
      risks.push('HTTP (non sécurisé)');
      riskLevel = 'attention';
    }
    
    // Vérifier les patterns suspects
    for (let pattern of suspiciousPatterns) {
      if (pattern.test(hostname)) {
        risks.push('Domaine suspect (look-alike)');
        riskLevel = 'danger';
        break;
      }
    }
    
    // Vérifier les sous-domaines suspects (trop nombreux ou bizarres)
    const domains = hostname.split('.');
    if (domains.length > 4) {
      risks.push('Trop de sous-domaines');
      if (riskLevel !== 'danger') riskLevel = 'attention';
    }
    
    // Vérifier les caractères similaires
    if (/[0l][1l\|][0o]/.test(hostname)) {
      risks.push('Caractères trompeurs (0/O, 1/l/I)');
      riskLevel = 'danger';
    }
    
    if (risks.length > 0) {
      riskStr = risks.join(', ');
    }
    
    return {
      url: hostname,
      protocol: protocol === 'https:' ? 'HTTPS ✓' : 'HTTP ✗',
      protocolSafe: protocol === 'https:',
      riskLevel: riskLevel,
      riskStr: riskStr,
      risks: risks
    };
  } catch (e) {
    return {
      url: 'N/A',
      protocol: 'N/A',
      protocolSafe: false,
      riskLevel: 'danger',
      riskStr: 'URL invalide',
      risks: ['URL non valide']
    };
  }
}

// ===== OBTENIR L'ONGLET ACTUEL =====
async function getCurrentTabInfo() {
  return new Promise((resolve) => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs.length > 0) {
        resolve({
          url: tabs[0].url,
          title: tabs[0].title
        });
      } else {
        resolve({
          url: 'about:blank',
          title: 'Extension'
        });
      }
    });
  });
}

// ===== METTRE À JOUR LA POPUP =====
async function updatePopup() {
  try {
    // Récupérer le conseil du jour
    const { advice, date } = await getTodayAdvice();
    
    // Afficher le conseil
    document.getElementById('advice-text').textContent = advice.content;
    document.getElementById('advice-date').textContent = `${advice.title} • ${date}`;
    
    // Récupérer l'URL actuelle et l'analyser
    const tabInfo = await getCurrentTabInfo();
    const security = analyzeURL(tabInfo.url);
    
    // Afficher les infos de sécurité
    document.getElementById('current-url').textContent = security.url;
    document.getElementById('protocol-status').innerHTML = 
      `<span class="${security.protocolSafe ? 'protocol-safe' : 'protocol-unsafe'}">
        ${security.protocol}
      </span>`;
    
    const riskElement = document.getElementById('risk-level');
    riskElement.textContent = security.riskStr;
    riskElement.className = `value risk-level ${security.riskLevel}`;
    
    // Mettre à jour le badge de statut
    const badge = document.getElementById('status-badge');
    badge.textContent = security.riskLevel === 'safe' ? 'Sécurisé' : 
                       security.riskLevel === 'attention' ? 'Attention' : 'Danger';
    badge.className = `status-badge ${security.riskLevel}`;
  } catch (e) {
    console.error('Erreur lors de la mise à jour:', e);
  }
}

// ===== ÉVÉNEMENTS =====
document.getElementById('new-advice-btn').addEventListener('click', () => {
  // Sélectionner un conseil aléatoire
  const randomIndex = Math.floor(Math.random() * adviceList.length);
  const randomAdvice = adviceList[randomIndex];
  
  document.getElementById('advice-text').textContent = randomAdvice.content;
  document.getElementById('advice-date').textContent = `${randomAdvice.title} (consultation rapide)`;
});

// Initialiser la popup au chargement
document.addEventListener('DOMContentLoaded', updatePopup);

// Actualiser quand l'utilisateur change d'onglet
chrome.tabs.onActivated.addListener(() => {
  updatePopup();
});

// Actualiser régulièrement (toutes les secondes)
setInterval(updatePopup, 1000);
