/* ============================================================
   Main Application Controller
   Scroll-spy, section navigation, IntersectionObserver,
   sidebar, hamburger menu
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Load saved progress
  ProgressTracker.load();
  ProgressTracker.updateUI();

  // Initialize all modules
  Interactions.init();
  DragDrop.init();
  QuizEngine.init();
  Supplemental.init();
  CertificateGenerator.init();

  // Do NOT auto-complete section 0 — "Begin Course" button handles it

  initScrollSpy();
  initFadeAnimations();
  initNavigation();
  initContinueButtons();
  initPledge();
  initRoleSelector();
  BadgeSystem.init();
});

// ---- Learner Pledge ----
function initPledge() {
  const pledge = document.getElementById('learnerPledge');
  if (!pledge) return;

  const nameInput = document.getElementById('pledgeName');
  const checkboxes = pledge.querySelectorAll('.pledge-checkbox');
  const btn = document.getElementById('btnPledge');
  const body = pledge.querySelector('.pledge-body');
  const complete = document.getElementById('pledgeComplete');
  const nameDisplay = document.getElementById('pledgeNameDisplay');

  // Restore if already pledged
  const savedName = ProgressTracker.getLearnerName();
  if (savedName) {
    body.classList.add('hidden');
    complete.classList.remove('hidden');
    nameDisplay.textContent = savedName;
    // Pre-fill certificate
    const certInput = document.getElementById('learnerName');
    if (certInput) certInput.value = savedName;
    return;
  }

  function updateBtnState() {
    const allChecked = Array.from(checkboxes).every(cb => cb.checked);
    const hasName = nameInput.value.trim().length > 0;
    btn.disabled = !(allChecked && hasName);
  }

  nameInput.addEventListener('input', updateBtnState);
  checkboxes.forEach(cb => cb.addEventListener('change', updateBtnState));

  btn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    if (!name) return;

    ProgressTracker.setLearnerName(name);

    // Show complete state
    body.classList.add('hidden');
    complete.classList.remove('hidden');
    nameDisplay.textContent = name;

    // Pre-fill certificate name
    const certInput = document.getElementById('learnerName');
    if (certInput) certInput.value = name;

    // Celebrate
    if (typeof Celebrations !== 'undefined') {
      Celebrations.showToast(`Thank you, ${name}. Let\u2019s begin.`);
      Celebrations.showConfetti(15);
    }
  });
}

// ---- Scroll Spy ----
function initScrollSpy() {
  const sections = document.querySelectorAll('.course-section');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const sectionIndex = parseInt(entry.target.dataset.section);
        ProgressTracker.updateActiveSection(sectionIndex);
        ProgressTracker.setCurrentSection(sectionIndex);

        entry.target.classList.add('active-section');
      } else {
        entry.target.classList.remove('active-section');
      }
    });
  }, {
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  });

  sections.forEach(section => observer.observe(section));
}

// ---- Fade-in Animations ----
function initFadeAnimations() {
  const fadeEls = document.querySelectorAll('.fade-in');

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    fadeEls.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  });

  fadeEls.forEach(el => observer.observe(el));
}

// ---- Sidebar Navigation ----
function initNavigation() {
  const hamburger = document.getElementById('hamburgerBtn');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');

  if (hamburger && sidebar && overlay) {
    hamburger.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay.classList.toggle('active');
    });

    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
    });

    // Close sidebar on link click (mobile)
    sidebar.querySelectorAll('.sidebar-link').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 1024) {
          sidebar.classList.remove('open');
          overlay.classList.remove('active');
        }
      });
    });
  }

  // Sidebar link smooth scroll
  document.querySelectorAll('.sidebar-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const sectionIndex = parseInt(link.dataset.section);
      if (!ProgressTracker.isSectionUnlocked(sectionIndex)) return;

      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        const topOffset = 60 + 4; // topnav + progress bar
        const y = target.getBoundingClientRect().top + window.pageYOffset - topOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });
}

// ---- Role Selector ----
function initRoleSelector() {
  const selector = document.getElementById('roleSelector');
  if (!selector) return;

  const cards = selector.querySelectorAll('.role-card');
  const savedRole = ProgressTracker.getRole();

  // Restore saved role
  if (savedRole) {
    cards.forEach(c => c.classList.toggle('selected', c.dataset.role === savedRole));
    showRoleTips(savedRole);
  }

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const role = card.dataset.role;
      cards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      ProgressTracker.setRole(role);
      showRoleTips(role);

      if (typeof Celebrations !== 'undefined') {
        const roleNames = { paramedic: 'Paramedic', emt: 'EMT', dispatcher: 'Dispatcher', admin: 'Admin/Billing' };
        Celebrations.showToast(`Role set: ${roleNames[role] || role}`);
      }
    });
  });
}

function showRoleTips(role) {
  // Hide all role tips
  document.querySelectorAll('.role-tip').forEach(tip => {
    tip.classList.add('hidden');
  });
  // Show tips matching the selected role
  document.querySelectorAll(`.role-tip[data-role="${role}"]`).forEach(tip => {
    tip.classList.remove('hidden');
  });
}

// ---- Section Transition Data ----
const transitionData = {
  1: { stat: '18', label: 'HIPAA identifiers that can turn health data into PHI', teaser: 'Up Next: What Is Protected Health Information?' },
  2: { stat: 'Zero', label: 'Patient authorizations needed for Treatment, Payment, or Operations disclosures', teaser: 'Up Next: The HIPAA Privacy Rule' },
  3: { stat: '$65,000', label: 'Fine paid by a Georgia EMS agency after an unencrypted laptop fell off an ambulance', teaser: 'Up Next: Safeguarding PHI in the Field' },
  4: { stat: '6 months', label: 'Prison sentence for a paramedic who took selfies with incapacitated patients', teaser: 'Up Next: Social Media, Photos & Common Pitfalls' },
  5: { stat: '$1.5M', label: 'Maximum annual HIPAA penalty per violation category', teaser: 'Up Next: Breach Reporting & Responsibilities' },
  6: { stat: '80%', label: 'The score you need to earn your certificate of completion', teaser: 'Up Next: Final Assessment' }
};

// ---- Continue Buttons ----
function initContinueButtons() {
  document.querySelectorAll('.btn-continue').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextSection = parseInt(btn.dataset.next);
      const currentSection = nextSection - 1;

      // Section 0 (Welcome) has no KC/activity — complete it on button click
      if (currentSection === 0) {
        ProgressTracker.completeSection(0);
      }

      if (!ProgressTracker.isSectionUnlocked(nextSection)) return;

      const data = transitionData[nextSection];
      if (data) {
        showSectionTransition(nextSection, data);
      } else {
        scrollToSection(nextSection);
      }
    });
  });
}

function showSectionTransition(nextSection, data) {
  const overlay = document.getElementById('sectionTransition');
  if (!overlay) { scrollToSection(nextSection); return; }

  const pct = ProgressTracker.getPercentComplete();

  document.getElementById('transitionStat').textContent = data.stat;
  document.getElementById('transitionLabel').textContent = data.label;
  document.getElementById('transitionTeaser').textContent = data.teaser;
  document.getElementById('transitionProgress').textContent = pct + '% Complete';

  overlay.classList.remove('hidden', 'fade-out');

  let dismissed = false;
  function dismiss() {
    if (dismissed) return;
    dismissed = true;
    overlay.classList.add('fade-out');
    setTimeout(() => {
      overlay.classList.add('hidden');
      overlay.classList.remove('fade-out');
      scrollToSection(nextSection);
    }, 300);
    overlay.removeEventListener('click', dismiss);
    clearTimeout(autoTimer);
  }

  overlay.addEventListener('click', dismiss);
  const autoTimer = setTimeout(dismiss, 2500);
}

function scrollToSection(nextSection) {
  const sections = document.querySelectorAll('.course-section');
  if (nextSection >= 0 && nextSection < sections.length) {
    const target = sections[nextSection];
    const topOffset = 60 + 6;
    const y = target.getBoundingClientRect().top + window.pageYOffset - topOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}

// ============================================================
//   Celebration System: Confetti + Toast Notifications
// ============================================================

const Celebrations = (() => {
  const confettiColors = ['#004987', '#0076BC', '#DF1930', '#27AE60', '#FFD700', '#7B4F9D', '#C65D21'];

  function showConfetti(count = 30) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const container = document.createElement('div');
    container.className = 'confetti-container';
    document.body.appendChild(container);

    for (let i = 0; i < count; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
      piece.style.animationDelay = Math.random() * 0.8 + 's';
      piece.style.animationDuration = (2 + Math.random() * 1.5) + 's';
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      container.appendChild(piece);
    }

    setTimeout(() => container.remove(), 4000);
  }

  function showToast(message, type = 'success') {
    // Remove any existing toast
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `<span class="toast-icon">\u2713</span><span>${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), 3200);
  }

  function celebrateSection(sectionIndex) {
    const sectionNames = ['Welcome', 'PHI Basics', 'Privacy Rule', 'Safeguards', 'Common Pitfalls', 'Breach Reporting', 'Assessment'];
    const name = sectionNames[sectionIndex] || `Section ${sectionIndex}`;
    showToast(`${name} Complete!`);
    showConfetti(25);
  }

  function celebrateActivity(message) {
    showToast(message || 'Activity Complete!');
  }

  function celebrateAssessmentPass() {
    showToast('Congratulations! You passed!');
    showConfetti(60);
  }

  function celebrateBadge(badgeName) {
    // Gold-themed toast for badges
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.style.borderLeftColor = '#FFD700';
    toast.innerHTML = `<span class="toast-icon" style="background:#FFD700;">\u2605</span><span>Badge Earned: ${badgeName}!</span>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
  }

  return { showConfetti, showToast, celebrateSection, celebrateActivity, celebrateAssessmentPass, celebrateBadge };
})();

// ---- Badge System ----
const BadgeSystem = (() => {
  const badges = {
    'first-responder': { name: 'First Responder' },
    'phi-detective': { name: 'PHI Detective' },
    'quick-draw': { name: 'Quick Draw' },
    'privacy-pro': { name: 'Privacy Pro' },
    'perfect-score': { name: 'Perfect Score' },
    'deep-diver': { name: 'Deep Diver' },
    'course-champion': { name: 'Course Champion' }
  };

  function tryEarn(badgeId) {
    if (ProgressTracker.hasBadge(badgeId)) return false;

    const earned = ProgressTracker.earnBadge(badgeId);
    if (earned) {
      updateUI();
      if (typeof Celebrations !== 'undefined') {
        Celebrations.celebrateBadge(badges[badgeId].name);
        Celebrations.showConfetti(15);
      }
      // Check for Course Champion
      checkChampion();
    }
    return earned;
  }

  function checkChampion() {
    const required = ['first-responder', 'phi-detective', 'quick-draw', 'privacy-pro', 'perfect-score', 'deep-diver'];
    const allEarned = required.every(id => ProgressTracker.hasBadge(id));
    if (allEarned && !ProgressTracker.hasBadge('course-champion')) {
      setTimeout(() => {
        ProgressTracker.earnBadge('course-champion');
        updateUI();
        if (typeof Celebrations !== 'undefined') {
          Celebrations.celebrateBadge('Course Champion');
          Celebrations.showConfetti(40);
        }
      }, 1500);
    }
  }

  function updateUI() {
    document.querySelectorAll('.badge-item').forEach(item => {
      const id = item.dataset.badge;
      if (ProgressTracker.hasBadge(id)) {
        item.classList.add('earned');
      }
    });
    const count = document.getElementById('badgeCount');
    if (count) {
      const earned = Object.keys(badges).filter(id => ProgressTracker.hasBadge(id)).length;
      count.textContent = `${earned}/7`;
    }
  }

  function init() {
    updateUI();
  }

  return { tryEarn, updateUI, init };
})();
