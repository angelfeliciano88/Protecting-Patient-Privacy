/* ============================================================
   Quiz & Assessment Engine
   Knowledge checks (formative) + Final assessment (summative)
   ============================================================ */

const QuizEngine = (() => {
  let questionsData = null;
  let assessmentAnswers = {};
  let assessmentQuestions = [];
  let currentAssessmentQ = 0;

  function init() {
    if (typeof QuestionsData !== 'undefined') {
      questionsData = QuestionsData;
    } else {
      console.warn('QuestionsData not found — knowledge checks will be empty.');
      return;
    }
    renderKnowledgeChecks();
    setupAssessment();
  }

  // ---- KNOWLEDGE CHECKS ----
  function renderKnowledgeChecks() {
    if (!questionsData || !questionsData.knowledgeChecks) return;

    Object.entries(questionsData.knowledgeChecks).forEach(([sectionKey, questions]) => {
      const container = document.getElementById(`kc-${sectionKey}`);
      if (!container) return;

      questions.forEach((q, i) => {
        container.appendChild(createQuestionEl(q, i, sectionKey, true));
      });
    });
  }

  function createQuestionEl(q, index, sectionKey, isFormative) {
    const div = document.createElement('div');
    div.className = 'quiz-question';
    div.dataset.questionId = q.id;

    let optionsHtml = q.options.map((opt, i) => {
      const letter = String.fromCharCode(65 + i);
      return `
        <div class="quiz-option" data-index="${i}" tabindex="0" role="radio" aria-checked="false">
          <span class="option-marker">${letter}</span>
          <span class="option-text">${opt}</span>
        </div>
      `;
    }).join('');

    div.innerHTML = `
      <p class="question-text">${index + 1}. ${q.question}</p>
      <div class="quiz-options" role="radiogroup">${optionsHtml}</div>
      ${isFormative ? `
        <div class="quiz-actions">
          <button class="btn-submit-quiz" disabled>Check Answer</button>
        </div>
        <div class="quiz-feedback"></div>
      ` : ''}
    `;

    // Option selection
    const options = div.querySelectorAll('.quiz-option');
    const submitBtn = div.querySelector('.btn-submit-quiz');

    options.forEach(opt => {
      const selectHandler = () => {
        if (opt.classList.contains('disabled')) return;
        options.forEach(o => {
          o.classList.remove('selected');
          o.setAttribute('aria-checked', 'false');
        });
        opt.classList.add('selected');
        opt.setAttribute('aria-checked', 'true');

        if (isFormative && submitBtn) {
          submitBtn.disabled = false;
        }

        if (!isFormative) {
          assessmentAnswers[q.id] = parseInt(opt.dataset.index);
        }
      };

      opt.addEventListener('click', selectHandler);
      opt.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectHandler();
        }
      });
    });

    // Formative submit
    if (isFormative && submitBtn) {
      submitBtn.addEventListener('click', () => {
        const selected = div.querySelector('.quiz-option.selected');
        if (!selected) return;

        const selectedIdx = parseInt(selected.dataset.index);
        const isCorrect = selectedIdx === q.correctIndex;

        // Disable all options
        options.forEach(o => {
          o.classList.add('disabled');
          if (parseInt(o.dataset.index) === q.correctIndex) {
            o.classList.add('correct');
          }
        });

        if (!isCorrect) {
          selected.classList.add('incorrect');
        }

        // Show feedback
        const feedbackEl = div.querySelector('.quiz-feedback');
        if (feedbackEl) {
          feedbackEl.textContent = isCorrect ? q.feedback.correct : q.feedback.incorrect;
          feedbackEl.className = `quiz-feedback show ${isCorrect ? 'correct' : 'incorrect'}`;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = isCorrect ? 'Correct!' : 'Incorrect';

        // Mark knowledge check complete
        if (sectionKey) {
          checkSectionKCComplete(sectionKey);
        }
      });
    }

    return div;
  }

  function checkSectionKCComplete(sectionKey) {
    const container = document.getElementById(`kc-${sectionKey}`);
    if (!container) return;

    const questions = container.querySelectorAll('.quiz-question');
    const allAnswered = Array.from(questions).every(q => {
      return q.querySelector('.quiz-option.disabled') !== null;
    });

    if (allAnswered) {
      ProgressTracker.completeKnowledgeCheck(sectionKey);

      // Also mark section as complete
      const sectionMap = {
        'section1': 1,
        'section2': 2,
        'section3': 3,
        'section4': 4,
        'section5': 5
      };
      if (sectionMap[sectionKey] !== undefined) {
        ProgressTracker.completeSection(sectionMap[sectionKey]);
      }
    }
  }

  // ---- FINAL ASSESSMENT ----
  function setupAssessment() {
    if (!questionsData || !questionsData.finalAssessment) return;

    const startBtn = document.getElementById('startAssessment');
    if (startBtn) {
      startBtn.addEventListener('click', startAssessment);
    }
  }

  function startAssessment() {
    assessmentAnswers = {};
    currentAssessmentQ = 0;

    // Shuffle questions
    assessmentQuestions = [...questionsData.finalAssessment].sort(() => Math.random() - 0.5);

    const introEl = document.getElementById('assessmentIntro');
    const questionsEl = document.getElementById('assessmentQuestions');
    const resultsEl = document.getElementById('assessmentResults');

    if (introEl) introEl.classList.add('hidden');
    if (resultsEl) resultsEl.classList.add('hidden');
    if (questionsEl) {
      questionsEl.classList.remove('hidden');
      renderAssessmentQuestion();
    }
  }

  function renderAssessmentQuestion() {
    const container = document.getElementById('assessmentQuestions');
    if (!container) return;

    const q = assessmentQuestions[currentAssessmentQ];
    const total = assessmentQuestions.length;
    const progress = ((currentAssessmentQ + 1) / total) * 100;

    container.innerHTML = `
      <div class="assessment-progress">
        <span class="assessment-q-counter">Question ${currentAssessmentQ + 1} of ${total}</span>
        <div class="assessment-progress-bar">
          <div class="assessment-progress-fill" style="width: ${progress}%"></div>
        </div>
      </div>
      <div class="assessment-question" id="currentAssessmentQ"></div>
      <div class="assessment-nav">
        <button class="btn-assessment-nav btn-prev" ${currentAssessmentQ === 0 ? 'disabled' : ''}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
          Previous
        </button>
        ${currentAssessmentQ === total - 1
          ? '<button class="btn-assessment-nav btn-submit-assessment">Submit Assessment</button>'
          : '<button class="btn-assessment-nav btn-next">Next <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg></button>'
        }
      </div>
    `;

    // Render question
    const qContainer = document.getElementById('currentAssessmentQ');
    const qEl = createQuestionEl(q, currentAssessmentQ, null, false);
    qContainer.appendChild(qEl);

    // Restore previous answer if any
    if (assessmentAnswers[q.id] !== undefined) {
      const options = qEl.querySelectorAll('.quiz-option');
      options[assessmentAnswers[q.id]].classList.add('selected');
      options[assessmentAnswers[q.id]].setAttribute('aria-checked', 'true');
    }

    // Navigation
    const prevBtn = container.querySelector('.btn-prev');
    const nextBtn = container.querySelector('.btn-next');
    const submitBtn = container.querySelector('.btn-submit-assessment');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentAssessmentQ--;
        renderAssessmentQuestion();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentAssessmentQ++;
        renderAssessmentQuestion();
      });
    }

    if (submitBtn) {
      submitBtn.addEventListener('click', submitAssessment);
    }
  }

  function submitAssessment() {
    const total = assessmentQuestions.length;
    let correct = 0;
    const results = [];

    assessmentQuestions.forEach(q => {
      const userAnswer = assessmentAnswers[q.id];
      const isCorrect = userAnswer === q.correctIndex;
      if (isCorrect) correct++;
      results.push({
        question: q,
        userAnswer,
        isCorrect
      });
    });

    const score = Math.round((correct / total) * 100);
    const passed = score >= 80;

    ProgressTracker.setAssessmentResult(passed, score);

    showResults(score, correct, total, passed, results);
  }

  function showResults(score, correct, total, passed, results) {
    const questionsEl = document.getElementById('assessmentQuestions');
    const resultsEl = document.getElementById('assessmentResults');
    const certSection = document.getElementById('certificateSection');

    if (questionsEl) questionsEl.classList.add('hidden');
    if (resultsEl) resultsEl.classList.remove('hidden');

    // Build breakdown items
    const breakdownHtml = results.map((r, i) => `
      <div class="result-breakdown-item">
        <span class="dot ${r.isCorrect ? 'correct-dot' : 'incorrect-dot'}"></span>
        Q${i + 1}
      </div>
    `).join('');

    // Build remediation links for failed attempts
    let remediationHtml = '';
    if (!passed) {
      const sectionMap = {
        'fa-1': { idx: 1, name: 'What Is PHI?' },
        'fa-2': { idx: 1, name: 'What Is PHI?' },
        'fa-3': { idx: 2, name: 'Privacy Rule' },
        'fa-4': { idx: 2, name: 'Privacy Rule' },
        'fa-5': { idx: 2, name: 'Privacy Rule' },
        'fa-6': { idx: 3, name: 'Safeguards' },
        'fa-7': { idx: 3, name: 'Safeguards' },
        'fa-8': { idx: 4, name: 'Common Pitfalls' },
        'fa-9': { idx: 5, name: 'Breach Reporting' },
        'fa-10': { idx: 5, name: 'Breach Reporting' }
      };
      const missedSections = new Map();
      results.forEach(r => {
        if (!r.isCorrect && sectionMap[r.question.id]) {
          const s = sectionMap[r.question.id];
          missedSections.set(s.idx, s.name);
        }
      });
      if (missedSections.size > 0) {
        const links = Array.from(missedSections.entries()).map(([idx, name]) =>
          `<a href="#section-${['welcome','phi','privacy','safeguards','pitfalls','breach'][idx]}" class="remediation-link" data-section="${idx}">Section ${idx}: ${name}</a>`
        ).join('');
        remediationHtml = `<div class="remediation-box"><p><strong>Review these sections before retaking:</strong></p><div class="remediation-links">${links}</div></div>`;
      }
    }

    // Near-miss messaging for fail
    let nearMissHtml = '';
    if (!passed && score >= 60) {
      nearMissHtml = `<p class="result-near-miss">You were close! Review the sections below and try again.</p>`;
    }

    resultsEl.innerHTML = `
      ${passed ? '<div class="result-celebration"><div class="pulse-ring"></div><div class="pulse-ring ring-2"></div>' : '<div>'}
      ${passed ? `<div class="result-trophy"><svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#FFD700" stroke-width="1.5"><path d="M8 21h8m-4-4v4m-5-8a5 5 0 0 1-3-4.5V4h16v4.5A5 5 0 0 1 13 13h-2zm-6-5h2m14 0h2M7 4V2h10v2"/></svg></div>` : ''}
      <div class="result-score ${passed ? 'pass' : 'fail'}">${score}%</div>
      </div>
      <p class="result-text">${passed ? 'Congratulations! You Passed!' : 'Not Yet — Keep Learning!'}</p>
      <p class="result-detail">${correct} of ${total} correct (80% required to pass)</p>
      ${nearMissHtml}
      <div class="result-breakdown">${breakdownHtml}</div>
      ${remediationHtml}
      <div>
        ${!passed ? '<button class="btn-retake" id="retakeBtn">Retake Assessment</button>' : ''}
        <button class="btn-review" id="reviewBtn">Review Answers</button>
      </div>
    `;

    // Show certificate section and completion block if passed
    if (passed) {
      if (certSection) certSection.classList.remove('hidden');
      const completionBlock = document.getElementById('completionBlock');
      if (completionBlock) completionBlock.classList.remove('hidden');

      // Mark welcome section complete too
      ProgressTracker.completeSection(0);

      // Celebration!
      if (typeof Celebrations !== 'undefined') {
        Celebrations.celebrateAssessmentPass();
      }

      // Badge: Privacy Pro (90%+) and Perfect Score (100%)
      if (typeof BadgeSystem !== 'undefined') {
        if (score >= 90) BadgeSystem.tryEarn('privacy-pro');
        if (score === 100) BadgeSystem.tryEarn('perfect-score');
      }
    }

    // Remediation links (scroll to section)
    resultsEl.querySelectorAll('.remediation-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          const y = target.getBoundingClientRect().top + window.pageYOffset - 64;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      });
    });

    // Retake button
    const retakeBtn = document.getElementById('retakeBtn');
    if (retakeBtn) {
      retakeBtn.addEventListener('click', startAssessment);
    }

    // Review button
    const reviewBtn = document.getElementById('reviewBtn');
    if (reviewBtn) {
      reviewBtn.addEventListener('click', () => showReview(results, passed));
    }
  }

  function showReview(results, passed) {
    const resultsEl = document.getElementById('assessmentResults');
    if (!resultsEl) return;

    const reviewSectionMap = {
      'fa-1': 'Section 1: PHI', 'fa-2': 'Section 1: PHI',
      'fa-3': 'Section 2: Privacy Rule', 'fa-4': 'Section 2: Privacy Rule', 'fa-5': 'Section 2: Privacy Rule',
      'fa-6': 'Section 3: Safeguards', 'fa-7': 'Section 3: Safeguards',
      'fa-8': 'Section 4: Pitfalls',
      'fa-9': 'Section 5: Breach Reporting', 'fa-10': 'Section 5: Breach Reporting'
    };

    let reviewHtml = results.map((r, i) => {
      const q = r.question;
      const letters = 'ABCDEFGHIJ';
      const sectionRef = reviewSectionMap[q.id] || '';

      let answersHtml = '';
      if (r.userAnswer !== undefined && r.userAnswer !== q.correctIndex) {
        answersHtml += `<div class="review-answer your-answer wrong">Your answer: ${letters[r.userAnswer]}. ${q.options[r.userAnswer]}</div>`;
      }
      answersHtml += `<div class="review-answer correct-answer">Correct answer: ${letters[q.correctIndex]}. ${q.options[q.correctIndex]}</div>`;

      return `
        <div class="review-question ${r.isCorrect ? 'review-correct' : 'review-incorrect'}">
          <div class="review-question-header">
            <p class="question-text">${i + 1}. ${q.question}</p>
            ${sectionRef ? `<span class="review-section-ref">${sectionRef}</span>` : ''}
          </div>
          ${answersHtml}
          <div class="review-feedback">${r.isCorrect ? q.feedback.correct : q.feedback.incorrect}</div>
        </div>
      `;
    }).join('');

    resultsEl.innerHTML = `
      <h3 style="text-align:left; margin-bottom: 16px;">Answer Review</h3>
      ${reviewHtml}
      <div style="margin-top: 24px; text-align: center;">
        ${!passed ? '<button class="btn-retake" id="retakeBtn2">Retake Assessment</button>' : ''}
        <button class="btn-review" id="backToResults">Back to Results</button>
      </div>
    `;

    const retakeBtn2 = document.getElementById('retakeBtn2');
    if (retakeBtn2) {
      retakeBtn2.addEventListener('click', startAssessment);
    }

    // We don't store results to go back, so retake or scroll up
  }

  return { init };
})();
