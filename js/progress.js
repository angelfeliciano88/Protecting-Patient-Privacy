/* ============================================================
   Progress Tracking System
   Tracks section completion, activity completion, progress bar,
   localStorage persistence, section gating, intra-section gating
   ============================================================ */

const ProgressTracker = (() => {
  const STORAGE_KEY = 'gmr-hipaa-progress';
  const TOTAL_SECTIONS = 7; // 0-6

  let state = {
    completedSections: [],
    completedActivities: [],
    currentSection: 0,
    assessmentPassed: false,
    assessmentScore: 0,
    knowledgeChecks: {},
    learnerName: '',
    selectedRole: '',
    earnedBadges: [],
    firstAttempts: {}
  };

  function load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        state = { ...state, ...JSON.parse(saved) };
        // Ensure completedActivities exists (backward compat)
        if (!Array.isArray(state.completedActivities)) {
          state.completedActivities = [];
        }
        if (!Array.isArray(state.earnedBadges)) {
          state.earnedBadges = [];
        }
        if (!state.firstAttempts) {
          state.firstAttempts = {};
        }
      }
    } catch (e) {
      // Fresh start on error
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Silently fail
    }
  }

  function completeSection(sectionIndex) {
    if (!state.completedSections.includes(sectionIndex)) {
      state.completedSections.push(sectionIndex);
      save();
      updateUI();
      // Trigger celebration (Celebrations defined in app.js)
      if (typeof Celebrations !== 'undefined') {
        Celebrations.celebrateSection(sectionIndex);
      }
      // Badge: First Responder — complete section 1
      if (sectionIndex === 1 && typeof BadgeSystem !== 'undefined') {
        BadgeSystem.tryEarn('first-responder');
      }
    }
  }

  function completeActivity(sectionIndex) {
    if (!state.completedActivities.includes(sectionIndex)) {
      state.completedActivities.push(sectionIndex);
      save();
      applyIntraSectionGating();
    }
  }

  function isActivityComplete(sectionIndex) {
    return state.completedActivities.includes(sectionIndex);
  }

  function completeKnowledgeCheck(sectionKey) {
    state.knowledgeChecks[sectionKey] = true;
    save();
  }

  function isKnowledgeCheckComplete(sectionKey) {
    return state.knowledgeChecks[sectionKey] === true;
  }

  function setAssessmentResult(passed, score) {
    state.assessmentPassed = passed;
    state.assessmentScore = score;
    if (passed) {
      completeSection(6);
    }
    save();
    updateUI();
  }

  function setCurrentSection(index) {
    state.currentSection = index;
    save();
  }

  function getPercentComplete() {
    return Math.round((state.completedSections.length / TOTAL_SECTIONS) * 100);
  }

  function isSectionUnlocked(sectionIndex) {
    if (sectionIndex === 0) return true;
    return state.completedSections.includes(sectionIndex - 1);
  }

  function applyGating() {
    // Gating disabled — all sections, buttons, and activities are freely accessible
  }

  function applyIntraSectionGating() {
    // Gating disabled — KCs and continue buttons always visible
  }

  function updateUI() {
    // Update progress bar
    const fill = document.getElementById('progressBarFill');
    const text = document.getElementById('progressText');
    const pct = getPercentComplete();

    if (fill) fill.style.width = pct + '%';
    if (text) {
      let label;
      if (pct === 0) label = "Let's begin!";
      else if (pct <= 25) label = pct + '% — Getting started...';
      else if (pct <= 50) label = pct + '% — Making progress!';
      else if (pct <= 75) label = pct + '% — Over halfway!';
      else if (pct < 100) label = pct + '% — Almost there!';
      else label = '100% — Complete!';
      text.textContent = label;
    }

    // Update sidebar checkmarks
    const links = document.querySelectorAll('.sidebar-link');
    links.forEach(link => {
      const sectionIndex = parseInt(link.dataset.section);
      if (state.completedSections.includes(sectionIndex)) {
        link.classList.add('completed');
      }
    });

    // Apply section gating
    applyGating();
  }

  function updateActiveSection(index) {
    const links = document.querySelectorAll('.sidebar-link');
    links.forEach(link => {
      const sectionIndex = parseInt(link.dataset.section);
      link.classList.toggle('active', sectionIndex === index);
    });
  }

  function getState() {
    return { ...state };
  }

  function setLearnerName(name) {
    state.learnerName = name;
    save();
  }

  function getLearnerName() {
    return state.learnerName || '';
  }

  function setRole(role) {
    state.selectedRole = role;
    save();
  }

  function getRole() {
    return state.selectedRole || '';
  }

  function earnBadge(badgeId) {
    if (!state.earnedBadges.includes(badgeId)) {
      state.earnedBadges.push(badgeId);
      save();
      return true; // newly earned
    }
    return false;
  }

  function hasBadge(badgeId) {
    return state.earnedBadges.includes(badgeId);
  }

  function recordFirstAttempt(activityId, perfect) {
    if (!(activityId in state.firstAttempts)) {
      state.firstAttempts[activityId] = perfect;
      save();
    }
  }

  function wasFirstAttemptPerfect(activityId) {
    return state.firstAttempts[activityId] === true;
  }

  function reset() {
    state = {
      completedSections: [],
      completedActivities: [],
      currentSection: 0,
      assessmentPassed: false,
      assessmentScore: 0,
      knowledgeChecks: {},
      learnerName: '',
      selectedRole: '',
      earnedBadges: [],
      firstAttempts: {}
    };
    save();
    updateUI();
  }

  return {
    load,
    save,
    completeSection,
    completeActivity,
    isActivityComplete,
    completeKnowledgeCheck,
    isKnowledgeCheckComplete,
    setAssessmentResult,
    setCurrentSection,
    getPercentComplete,
    updateUI,
    updateActiveSection,
    getState,
    reset,
    isSectionUnlocked,
    applyGating,
    setLearnerName,
    getLearnerName,
    setRole,
    getRole,
    earnBadge,
    hasBadge,
    recordFirstAttempt,
    wasFirstAttemptPerfect
  };
})();
