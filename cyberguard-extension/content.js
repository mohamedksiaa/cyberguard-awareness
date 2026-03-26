// ===== CONTENT SCRIPT POUR L'ANALYSE DE SÉCURITÉ =====
// Ce script s'exécute sur toutes les pages web

console.log('CyberGuard Content Script chargé');

// Patterns pour détecter les URLs trompeurs
const suspiciousPatterns = [
  /paypa[1l]+\.com/i,
  /g[0o]ogle\.com/i,
  /[0o]ff[1l]ce\.com/i,
  /amaz[0o]n\.com/i,
  /f[1l]cebook\.com/i,
  /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/,
  /[a-z0-9-]{30,}\.com/i,
  /\.tk|\.ml|\.ga|\.cf/i
];

// ===== ANALYSER LES FORMULAIRES =====
function analyzePasswordForms() {
  const passwordInputs = document.querySelectorAll('input[type="password"]');
  
  if (passwordInputs.length > 0) {
    const isHttps = window.location.protocol === 'https:';
    
    return {
      hasPasswordFields: true,
      passwordCount: passwordInputs.length,
      isSecure: isHttps,
      warnings: !isHttps ? ['Les mots de passe sont saisis sur HTTP (non sécurisé) !'] : []
    };
  }
  
  return {
    hasPasswordFields: false,
    passwordCount: 0,
    isSecure: true,
    warnings: []
  };
}

// ===== VÉRIFIER LES URLs SUSPECTES =====
function analyzeCurrentPage() {
  const hostname = window.location.hostname;
  const protocol = window.location.protocol;
  
  let riskLevel = 'safe';
  const warnings = [];
  
  // Vérifier HTTPS
  if (protocol !== 'https:') {
    warnings.push('🔓 Site non sécurisé (HTTP)');
    riskLevel = 'attention';
  }
  
  // Vérifier les patterns suspects
  for (let pattern of suspiciousPatterns) {
    if (pattern.test(hostname)) {
      warnings.push('⚠️ Domaine suspect (look-alike)');
      riskLevel = 'danger';
      break;
    }
  }
  
  // Vérifier les sous-domaines
  const domainParts = hostname.split('.');
  if (domainParts.length > 4) {
    warnings.push('⚠️ Trop de sous-domaines');
    if (riskLevel === 'safe') riskLevel = 'attention';
  }
  
  // Vérifier les caractères trompeurs
  if (/[0l][1l\|][0o]/.test(hostname)) {
    warnings.push('🚨 Caractères trompeurs détectés');
    riskLevel = 'danger';
  }
  
  // Analyser les formulaires
  const formAnalysis = analyzePasswordForms();
  if (formAnalysis.hasPasswordFields && !formAnalysis.isSecure) {
    warnings.push(`🔐 ${formAnalysis.passwordCount} champ(s) mot de passe sur HTTP !`);
    riskLevel = 'danger';
  }
  
  return {
    riskLevel: riskLevel,
    warnings: warnings,
    hostname: hostname,
    isHttps: protocol === 'https:'
  };
}

// ===== CRÉER LA BANNIÈRE D'AVERTISSEMENT =====
function createWarningBanner(analysis) {
  if (analysis.warnings.length === 0) {
    return null;
  }
  
  const banner = document.createElement('div');
  banner.id = 'cyberguard-warning-banner';
  banner.className = `cyberguard-banner cyberguard-${analysis.riskLevel}`;
  
  const riskIcon = {
    'safe': '✓',
    'attention': '⚠️',
    'danger': '🚨'
  };
  
  const riskText = {
    'safe': 'Sûr',
    'attention': 'Attention',
    'danger': 'Danger'
  };
  
  const warningsHTML = analysis.warnings
    .map(w => `<li>${w}</li>`)
    .join('');
  
  banner.innerHTML = `
    <div class="cyberguard-banner-content">
      <div class="cyberguard-banner-header">
        <span class="cyberguard-banner-icon">${riskIcon[analysis.riskLevel]}</span>
        <span class="cyberguard-banner-title">CyberGuard - ${riskText[analysis.riskLevel]}</span>
        <button class="cyberguard-banner-close" aria-label="Fermer">✕</button>
      </div>
      <ul class="cyberguard-banner-warnings">
        ${warningsHTML}
      </ul>
      <p class="cyberguard-banner-tip">
        💡 <strong>Conseil :</strong> Vérifiez l'URL, cherchez le cadenas HTTPS et ne partagez jamais vos identifiants sur des sites suspects.
      </p>
    </div>
  `;
  
  // Créer les styles si pas déjà fait
  if (!document.getElementById('cyberguard-styles')) {
    const style = document.createElement('style');
    style.id = 'cyberguard-styles';
    style.textContent = getCyberGuardStyles();
    document.head.appendChild(style);
  }
  
  // Ajouter l'event listener pour fermer
  const closeBtn = banner.querySelector('.cyberguard-banner-close');
  closeBtn.addEventListener('click', () => {
    banner.remove();
  });
  
  return banner;
}

// ===== STYLES DE LA BANNIÈRE =====
function getCyberGuardStyles() {
  return `
    #cyberguard-warning-banner {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 999999;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
      animation: cyberguardSlideDown 0.4s ease-out;
    }

    @keyframes cyberguardSlideDown {
      from {
        transform: translateY(-100%);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }

    .cyberguard-banner {
      background-color: #f3f4f6;
      border-bottom: 3px solid;
      padding: 12px 16px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .cyberguard-banner.cyberguard-safe {
      background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
      border-bottom-color: #10b981;
    }

    .cyberguard-banner.cyberguard-attention {
      background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
      border-bottom-color: #f59e0b;
    }

    .cyberguard-banner.cyberguard-danger {
      background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);
      border-bottom-color: #ef4444;
    }

    .cyberguard-banner-content {
      max-width: 1200px;
      margin: 0 auto;
    }

    .cyberguard-banner-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 8px;
    }

    .cyberguard-banner-icon {
      font-size: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 24px;
    }

    .cyberguard-banner-title {
      font-weight: 600;
      font-size: 14px;
      flex: 1;
    }

    .cyberguard-banner-close {
      background: none;
      border: none;
      font-size: 18px;
      cursor: pointer;
      padding: 0 4px;
      opacity: 0.6;
      transition: opacity 0.2s;
    }

    .cyberguard-banner-close:hover {
      opacity: 1;
    }

    .cyberguard-banner-warnings {
      list-style: none;
      margin: 8px 0 8px 36px;
      padding: 0;
      font-size: 13px;
    }

    .cyberguard-banner-warnings li {
      margin: 4px 0;
      line-height: 1.4;
    }

    .cyberguard-banner-tip {
      margin: 8px 0 0 36px;
      font-size: 12px;
      line-height: 1.4;
      opacity: 0.85;
    }

    .cyberguard-banner-tip strong {
      font-weight: 600;
    }

    body {
      padding-top: 0 !important;
    }
  `;
}

// ===== INJECTER UN BADGE DANS LA POPUP =====
function injectSecurityBadge(analysis) {
  // Communication avec la popup
  chrome.runtime.sendMessage({
    action: 'reportPageSecurity',
    riskLevel: analysis.riskLevel,
    warnings: analysis.warnings
  }).catch(() => {
    // La popup n'est pas ouverte, c'est normal
  });
}

// ===== DÉTECTER LES FORMULAIRES DE CONNEXION NON SÉCURISÉS =====
function checkLoginForms() {
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    const passwordFields = form.querySelectorAll('input[type="password"]');
    
    if (passwordFields.length > 0 && window.location.protocol !== 'https:') {
      // Ajouter un badge d'avertissement au formulaire
      const badge = document.createElement('div');
      badge.className = 'cyberguard-form-warning';
      badge.innerHTML = '🔐 ATTENTION: Ce formulaire est sur HTTP (non sécurisé)';
      
      if (!document.getElementById('cyberguard-form-styles')) {
        const style = document.createElement('style');
        style.id = 'cyberguard-form-styles';
        style.textContent = `
          .cyberguard-form-warning {
            background: #fee2e2;
            border: 2px solid #ef4444;
            border-radius: 6px;
            padding: 10px 12px;
            margin-bottom: 12px;
            font-size: 13px;
            font-weight: 600;
            color: #991b1b;
            box-shadow: 0 2px 6px rgba(239, 68, 68, 0.2);
          }
        `;
        document.head.appendChild(style);
      }
      
      form.insertBefore(badge, form.firstChild);
    }
  });
}

// ===== INITIALISATION PRINCIPALE =====
function initCyberGuard() {
  // Attendre que le DOM soit prêt
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
  
  function run() {
    try {
      // Analyser la page actuelle
      const analysis = analyzeCurrentPage();
      
      // Créer et injecter la bannière si nécessaire
      if (analysis.warnings.length > 0) {
        const banner = createWarningBanner(analysis);
        if (banner) {
          document.documentElement.insertBefore(banner, document.documentElement.firstChild);
        }
      }
      
      // Ajouter des badges aux formulaires non sécurisés
      checkLoginForms();
      
      // Communiquer avec la popup
      injectSecurityBadge(analysis);
      
      // Observer les changements de DOM pour les formulaires ajoutés dynamiquement
      const observer = new MutationObserver((mutations) => {
        checkLoginForms();
      });
      
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
    } catch (e) {
      console.error('Erreur CyberGuard:', e);
    }
  }
}

// Lancer CyberGuard
initCyberGuard();
