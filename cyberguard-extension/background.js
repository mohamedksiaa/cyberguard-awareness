// ===== SERVICE WORKER POUR FIREFOX =====
// Ce service worker gère les événements d'arrière-plan

console.log('CyberGuard Service Worker démarré');

// Initialiser le stockage au démarrage
chrome.runtime.onInstalled.addListener(() => {
  console.log('Extension CyberGuard installée/mise à jour');
  
  // Initialiser les données
  chrome.storage.local.get(['adviceDate', 'adviceIndex'], (data) => {
    if (!data.adviceDate) {
      chrome.storage.local.set({
        adviceDate: new Date().toDateString(),
        adviceIndex: 0
      });
    }
  });
});

// Écouter les messages du content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getPageSecurity') {
    // Le content script demande des infos de sécurité
    sendResponse({
      url: sender.url,
      tabId: sender.tab.id
    });
  }
  
  if (request.action === 'reportPhishingAttempt') {
    // Le content script a détecté une tentative de phishing
    console.warn('Phishing attempt detected on:', sender.url);
    console.warn('Details:', request.details);
    
    // On pourrait ici envoyer les données à un serveur (avec consentement)
    // Pour l'instant, on enregistre juste dans les logs
  }
});

// Gérer les changements d'URL actif
chrome.tabs.onActivated.addListener((activeInfo) => {
  console.log('Onglet actif:', activeInfo.tabId);
});

// Nettoyer les ancien données une fois par jour
chrome.alarms.create('cleanupOldData', { periodInMinutes: 1440 }); // 24 heures

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'cleanupOldData') {
    chrome.storage.local.get((data) => {
      // Garder seulement 30 jours de données historiques
      const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).getTime();
      
      // Nettoyer les vieilles entrées
      Object.keys(data).forEach(key => {
        if (key.startsWith('warning-')) {
          const timestamp = parseInt(key.split('-')[1]);
          if (timestamp < thirtyDaysAgo) {
            chrome.storage.local.remove(key);
          }
        }
      });
    });
  }
});
