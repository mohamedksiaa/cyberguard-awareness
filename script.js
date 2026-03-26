// =====================================================
// SCRIPT PRINCIPAL - Site Sensibilisation Cyberattaques
// =====================================================

document.addEventListener('DOMContentLoaded', function () {
  initHamburger();
  initActiveLinks();
  initScrollButton();
  initCardClickHandlers();
  initModalHandlers();
});

// ===== HAMBURGER MENU =====
function initHamburger() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Fermer le menu quand on clique sur un lien
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }
}

// ===== LIEN ACTIF =====
function initActiveLinks() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// ===== BOUTON RETOUR EN HAUT =====
function initScrollButton() {
  const scrollBtn = document.querySelector('.scroll-top');

  if (scrollBtn) {
    window.addEventListener('scroll', function () {
      if (window.pageYOffset > 300) {
        scrollBtn.classList.add('visible');
      } else {
        scrollBtn.classList.remove('visible');
      }
    });

    scrollBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

// ===== CARTES CLIQUABLES =====
function initCardClickHandlers() {
  const cards = document.querySelectorAll('.card[data-threat]');

  cards.forEach(card => {
    card.addEventListener('click', function () {
      const threatType = this.getAttribute('data-threat');
      openThreatModal(threatType);
    });
  });
}

// ===== MODAL =====
function initModalHandlers() {
  const modal = document.querySelector('.modal');
  const closeBtn = document.querySelector('.modal-close');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  // Fermer avec la touche Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
}

function openThreatModal(threatType) {
  const modal = document.querySelector('.modal');
  if (modal) {
    modal.classList.add('active');
  }
}

function closeModal() {
  const modal = document.querySelector('.modal');
  if (modal) {
    modal.classList.remove('active');
  }
}

// ===== QUIZ INTERACTIF =====
function initQuiz() {
  const form = document.querySelector('.quiz-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    calculateQuizScore();
  });
}

function calculateQuizScore() {
  const answers = document.querySelectorAll('input[type="radio"]:checked');
  const totalQuestions = document.querySelectorAll('.question').length;
  let score = 0;

  const correctAnswers = {
    q1: 'a',
    q2: 'b',
    q3: 'a',
    q4: 'c',
    q5: 'b'
  };

  answers.forEach(answer => {
    const questionName = answer.name;
    if (correctAnswers[questionName] === answer.value) {
      score++;
    }
  });

  const percentage = Math.round((score / totalQuestions) * 100);
  showQuizResult(score, totalQuestions, percentage);
}

function showQuizResult(score, total, percentage) {
  let resultMessage = '';
  let color = '';

  if (percentage >= 80) {
    resultMessage = '🎉 Excellent ! Tu as une bonne compréhension des cybermenaces.';
    color = '#10b981';
  } else if (percentage >= 60) {
    resultMessage = '👍 Bien ! Continue à te renseigner sur la cybersécurité.';
    color = '#3b82f6';
  } else {
    resultMessage = '📚 À améliorer. Consulte nos ressources pour en savoir plus.';
    color = '#ef4444';
  }

  const resultDiv = document.createElement('div');
  resultDiv.style.cssText = `
    padding: 20px;
    background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(16, 185, 129, 0.05));
    border: 2px solid ${color};
    border-radius: 10px;
    margin-top: 30px;
    text-align: center;
    color: #f1f5f9;
  `;
  resultDiv.innerHTML = `
    <h3 style="color: ${color}; margin-bottom: 10px;">Résultat: ${score}/${total}</h3>
    <p style="font-size: 16px; margin-bottom: 10px;">${resultMessage}</p>
    <p style="font-size: 14px; color: #cbd5e1;">Score: ${percentage}%</p>
  `;

  const form = document.querySelector('.quiz-form');
  const existingResult = document.querySelector('.quiz-result');
  if (existingResult) {
    existingResult.remove();
  }

  resultDiv.className = 'quiz-result';
  form.parentNode.insertBefore(resultDiv, form.nextSibling);
}

// ===== ANIMATIONS À L'APPARITION =====
function observeElements() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.card, .section').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
  });
}

window.addEventListener('load', observeElements);

// ===== INITIALISER LE QUIZ SI C'EST LA PAGE QUIZ =====
window.addEventListener('load', function () {
  initQuiz();
});
