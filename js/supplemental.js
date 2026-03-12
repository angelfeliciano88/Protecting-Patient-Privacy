/* ============================================================
   Supplemental Interactive Elements
   PHI Builder, Branching Scenario, Security Checklist,
   Spot the Violation, Breach Flowchart
   ============================================================ */

const Supplemental = (() => {

  function init() {
    initPhiBuilder();
    initBranchingScenario();
    initSecurityChecklist();
    initSpotViolation();
    initBreachFlowchart();
  }

  // ---- PHI BUILDER (Section 1) ----
  function initPhiBuilder() {
    const container = document.getElementById('phiBuilder');
    if (!container) return;

    let selectedHealth = null;
    let selectedIdentifier = null;

    const healthLabels = {
      'blood-pressure': 'a blood pressure reading (140/90)',
      'diagnosis': 'a diagnosis (Type 2 Diabetes)',
      'medication': 'a prescription (Metformin 500mg)',
      'treatment': 'a treatment (splint applied to right arm)'
    };

    const identifierLabels = {
      'name': "a patient's name (Jane Doe)",
      'dob': 'a date of birth (03/15/1981)',
      'address': 'a home address (742 Elm Street)',
      'none': 'no identifier (anonymous)'
    };

    container.querySelectorAll('.phi-builder-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const group = btn.closest('.phi-builder-options').dataset.group;
        btn.closest('.phi-builder-options').querySelectorAll('.phi-builder-option')
          .forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');

        if (group === 'health') selectedHealth = btn.dataset.value;
        if (group === 'identifier') selectedIdentifier = btn.dataset.value;

        if (selectedHealth && selectedIdentifier) {
          const result = container.querySelector('#phiBuilderResult');
          const isPhi = selectedIdentifier !== 'none';

          result.classList.remove('hidden', 'is-phi', 'not-phi');
          result.classList.add(isPhi ? 'is-phi' : 'not-phi');

          if (isPhi) {
            result.innerHTML = `
              <h4>Yes — This IS PHI</h4>
              <p>Combining ${healthLabels[selectedHealth]} with ${identifierLabels[selectedIdentifier]} creates Protected Health Information. This data is subject to all HIPAA protections — it must be encrypted, access-controlled, and disclosed only for permitted purposes.</p>`;
          } else {
            result.innerHTML = `
              <h4>No — This is NOT PHI</h4>
              <p>Health information without any identifier is de-identified data. While still clinically sensitive, it is not PHI under HIPAA because it cannot be linked to a specific individual.</p>`;
          }
        }
      });
    });
  }

  // ---- BRANCHING SCENARIO (Section 2) ----
  function initBranchingScenario() {
    const container = document.getElementById('branchingScenario');
    if (!container) return;

    const steps = {
      start: {
        text: `You're at the station when the front desk receives a phone call. The caller says: "I'm calling about my mother, Helen Rogers. She was picked up by your ambulance this morning. Can you tell me what hospital she was taken to?"`,
        choices: [
          { label: 'Tell the caller which hospital — they sound worried and mentioned the patient by name', next: 'path-a' },
          { label: "Politely decline: \"I'm sorry, I can't confirm or deny any patient information. I'd suggest calling local hospitals directly.\"", next: 'path-b' },
          { label: 'Ask the caller to verify their identity first — "Can you give me your name and relationship to the patient?"', next: 'path-c' }
        ]
      },
      'path-a': {
        text: 'You tell the caller: "Yes, your mother was transported to Memorial General Hospital about two hours ago." The caller thanks you. The next day, your supervisor calls you in. It turns out the caller was the patient\'s estranged ex-spouse who has a restraining order against them.',
        outcome: 'poor',
        feedback: 'This is a HIPAA violation. You disclosed PHI (transport destination + confirmation of EMS contact) to an unverified caller. Even if someone knows the patient\'s name, you cannot confirm or deny that a person is or was a patient. The caller\'s claimed relationship could not be verified over the phone.'
      },
      'path-b': {
        text: 'The caller is frustrated but you hold firm. You suggest they try calling area hospitals directly or contact the non-emergency police line for welfare checks. Your supervisor later commends you for following proper procedure.',
        outcome: 'good',
        feedback: 'Excellent choice! You cannot verify a caller\'s identity or relationship over the phone. You should never confirm or deny that someone was a patient. Suggesting they call hospitals directly is helpful without disclosing PHI. This follows both HIPAA regulations and GMR policy.'
      },
      'path-c': {
        text: 'The caller provides their name and says they\'re the patient\'s daughter. You feel more comfortable now. What do you do next?',
        choices: [
          { label: 'Share the hospital name — they verified their identity', next: 'path-c1' },
          { label: 'Still decline — phone verification is not reliable enough', next: 'path-c2' }
        ]
      },
      'path-c1': {
        text: 'You share the information. Unfortunately, you have no way to verify that the caller is who they claim to be. Even if they are family, phone-based identity verification does not meet HIPAA standards for disclosing PHI.',
        outcome: 'poor',
        feedback: 'Asking for identity was a good instinct, but phone verification is unreliable. You cannot confirm someone\'s identity or relationship to a patient over the phone. A name and claimed relationship are not sufficient authorization to disclose PHI. The correct action is to decline and redirect.'
      },
      'path-c2': {
        text: 'You explain that while you appreciate their concern, you\'re unable to share patient information over the phone for privacy reasons. You suggest they try calling local hospitals directly. The caller understands.',
        outcome: 'good',
        feedback: 'Great decision! Asking for verification showed good instinct, and recognizing that phone verification is insufficient shows strong HIPAA awareness. Redirecting to hospitals is the appropriate and helpful response.'
      }
    };

    let currentStep = 'start';
    const breadcrumbs = [];

    function renderStep(stepId) {
      currentStep = stepId;
      const step = steps[stepId];
      const stepsArea = container.querySelector('.branch-steps');
      const resultArea = container.querySelector('#branchResult');
      const restartBtn = container.querySelector('#branchRestart');
      const crumbArea = container.querySelector('#branchBreadcrumb');

      if (step.outcome) {
        // Terminal node
        stepsArea.innerHTML = '';
        resultArea.classList.remove('hidden', 'good', 'okay', 'poor');
        resultArea.classList.add(step.outcome);
        resultArea.innerHTML = `
          <h4>${step.outcome === 'good' ? 'Correct Approach' : 'HIPAA Concern'}</h4>
          <p class="branch-situation">${step.text}</p>
          <p class="branch-feedback">${step.feedback}</p>`;
        restartBtn.classList.remove('hidden');
      } else {
        resultArea.classList.add('hidden');
        restartBtn.classList.add('hidden');

        const choicesDiv = document.createElement('div');
        choicesDiv.className = 'branch-choices';
        choicesDiv.style.display = 'none';

        stepsArea.innerHTML = `
          <div class="branch-step active">
            <div class="branch-scenario-text">
              <p><strong>${stepId === 'start' ? 'Scenario:' : 'What happens:'}</strong> <span class="typewriter-target"></span></p>
            </div>
          </div>`;

        stepsArea.querySelector('.branch-step').appendChild(choicesDiv);

        const target = stepsArea.querySelector('.typewriter-target');
        const showChoices = () => {
          choicesDiv.innerHTML = step.choices.map((c, i) =>
            `<button class="branch-choice" data-index="${i}">${c.label}</button>`
          ).join('');
          choicesDiv.style.display = '';
          choicesDiv.querySelectorAll('.branch-choice').forEach((btn, i) => {
            btn.addEventListener('click', () => {
              const next = step.choices[i].next;
              breadcrumbs.push(step.choices[i].label.substring(0, 40) + '...');
              renderBreadcrumbs(crumbArea);
              renderStep(next);
            });
          });
        };

        if (stepId === 'start') {
          typewriterEffect(target, step.text, showChoices);
        } else {
          target.textContent = step.text;
          showChoices();
        }
      }
    }

    function renderBreadcrumbs(crumbArea) {
      if (!crumbArea) return;
      crumbArea.innerHTML = breadcrumbs.map(c => `<span class="flow-crumb">${c}</span>`).join('');
    }

    const restartBtn = container.querySelector('#branchRestart');
    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        breadcrumbs.length = 0;
        const crumbArea = container.querySelector('#branchBreadcrumb');
        if (crumbArea) crumbArea.innerHTML = '';
        renderStep('start');
      });
    }

    renderStep('start');
  }

  // ---- SECURITY CHECKLIST (Section 3) ----
  function initSecurityChecklist() {
    const container = document.getElementById('securityChecklist');
    if (!container) return;

    const checkBtn = container.querySelector('#checkChecklist');
    const resetBtn = container.querySelector('#resetChecklist');
    const feedbackEl = container.querySelector('#checklistFeedback');

    // Toggle checkbox on label click
    container.querySelectorAll('.checklist-item').forEach(label => {
      label.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const cb = label.querySelector('input[type="checkbox"]');
          cb.checked = !cb.checked;
        }
      });
    });

    if (checkBtn) {
      checkBtn.addEventListener('click', () => {
        const items = container.querySelectorAll('.checklist-item');
        let correct = 0;
        let total = items.length;

        items.forEach(item => {
          const cb = item.querySelector('input[type="checkbox"]');
          const shouldBeChecked = cb.dataset.correct === 'true';
          const isChecked = cb.checked;

          item.classList.remove('correct-answer', 'incorrect-answer');
          if (isChecked === shouldBeChecked) {
            item.classList.add('correct-answer');
            correct++;
          } else {
            item.classList.add('incorrect-answer');
          }
          cb.disabled = true;
        });

        checkBtn.classList.add('hidden');
        resetBtn.classList.remove('hidden');

        feedbackEl.classList.remove('hidden', 'success', 'error');
        if (correct === total) {
          feedbackEl.classList.add('success');
          feedbackEl.innerHTML = `<strong>Perfect!</strong> You correctly identified all ${total} items. You know which end-of-shift procedures protect PHI and which ones create risk.`;
          container.classList.add('activity-complete');
          if (typeof Celebrations !== 'undefined') {
            Celebrations.celebrateActivity('Checklist mastered!');
            Celebrations.showConfetti(20);
          }
        } else {
          feedbackEl.classList.add('error');
          feedbackEl.innerHTML = `<strong>${correct} of ${total} correct.</strong> Items highlighted in red were answered incorrectly. Green items with a check should be selected; traps (bad practices) should be left unchecked.`;
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        container.querySelectorAll('.checklist-item').forEach(item => {
          const cb = item.querySelector('input[type="checkbox"]');
          cb.checked = false;
          cb.disabled = false;
          item.classList.remove('correct-answer', 'incorrect-answer');
        });
        feedbackEl.classList.add('hidden');
        checkBtn.classList.remove('hidden');
        resetBtn.classList.add('hidden');
      });
    }
  }

  // ---- SPOT THE VIOLATION (Section 4) ----
  function initSpotViolation() {
    const container = document.getElementById('spotViolation');
    if (!container) return;

    const startBtn = container.querySelector('#spotStart');
    const timerEl = container.querySelector('#timerValue');
    const scene = container.querySelector('#spotScene');
    const resultsEl = container.querySelector('#spotResults');
    let timer = null;
    let timeLeft = 60;
    let found = 0;
    let totalViolations = 0;

    const violations = container.querySelectorAll('.violation-target');
    totalViolations = violations.length;

    // Scene starts inactive
    scene.classList.add('inactive');

    violations.forEach(v => {
      v.addEventListener('click', () => {
        if (scene.classList.contains('inactive')) return;
        if (v.classList.contains('found')) return;

        v.classList.add('found');
        found++;

        if (found === totalViolations) {
          endChallenge();
        }
      });
    });

    if (startBtn) {
      startBtn.addEventListener('click', () => {
        // Reset state
        found = 0;
        timeLeft = 60;
        violations.forEach(v => v.classList.remove('found', 'missed'));
        resultsEl.classList.add('hidden');
        scene.classList.remove('inactive');
        startBtn.classList.add('hidden');
        timerEl.classList.remove('warning');

        timer = setInterval(() => {
          timeLeft--;
          const mins = Math.floor(timeLeft / 60);
          const secs = timeLeft % 60;
          timerEl.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;

          if (timeLeft <= 10) timerEl.classList.add('warning');

          if (timeLeft <= 0) {
            endChallenge();
          }
        }, 1000);
      });
    }

    function endChallenge() {
      clearInterval(timer);
      scene.classList.add('inactive');

      // Mark missed violations
      violations.forEach(v => {
        if (!v.classList.contains('found')) {
          v.classList.add('missed');
        }
      });

      const scoreEl = resultsEl.querySelector('.spot-score');
      if (found === totalViolations) {
        scoreEl.innerHTML = `<span style="color: var(--success);">You found all ${totalViolations} violations!</span> Excellent HIPAA awareness.`;
        container.classList.add('activity-complete');
        if (typeof Celebrations !== 'undefined') {
          Celebrations.celebrateActivity('All violations found!');
          Celebrations.showConfetti(25);
        }
        // Quick Draw badge: all violations found with 30+ seconds remaining
        if (timeLeft >= 30 && typeof BadgeSystem !== 'undefined') {
          BadgeSystem.tryEarn('quick-draw');
        }
      } else {
        scoreEl.innerHTML = `You found <strong>${found} of ${totalViolations}</strong> violations. Missed violations are highlighted in red — review them to strengthen your awareness.`;
      }
      resultsEl.classList.remove('hidden');
      startBtn.classList.remove('hidden');
      startBtn.textContent = 'Try Again';
    }
  }

  // ---- BREACH FLOWCHART (Section 5) ----
  function initBreachFlowchart() {
    const container = document.getElementById('breachFlowchart');
    if (!container) return;

    const restartBtn = container.querySelector('#flowRestart');
    const crumbArea = container.querySelector('#flowBreadcrumb');
    const breadcrumbs = [];

    function showStep(stepId) {
      container.querySelectorAll('.flow-step').forEach(s => s.classList.remove('active'));
      const step = container.querySelector(`.flow-step[data-flow="${stepId}"]`);
      if (step) {
        step.classList.add('active');

        // Show restart on terminal nodes
        const isTerminal = step.querySelector('.flow-outcome');
        if (isTerminal) {
          restartBtn.classList.remove('hidden');
        } else {
          restartBtn.classList.add('hidden');
        }
      }
    }

    container.querySelectorAll('.flow-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.next;
        const answer = btn.dataset.answer;
        const stepNum = btn.closest('.flow-step').querySelector('.flow-step-number');
        const label = stepNum ? `Q${stepNum.textContent}: ${answer.charAt(0).toUpperCase() + answer.slice(1)}` : answer;
        breadcrumbs.push(label);

        if (crumbArea) {
          crumbArea.innerHTML = breadcrumbs.map(c => `<span class="flow-crumb">${c}</span>`).join('');
        }

        showStep(next);
      });
    });

    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        breadcrumbs.length = 0;
        if (crumbArea) crumbArea.innerHTML = '';
        showStep('q1');
      });
    }

    // Start at q1
    showStep('q1');
  }

  // ---- TYPEWRITER UTILITY ----
  function typewriterEffect(element, text, callback) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      element.textContent = text;
      if (callback) callback();
      return;
    }

    element.textContent = '';
    let i = 0;
    const speed = 20;
    let skipped = false;

    const skipBtn = document.createElement('button');
    skipBtn.textContent = 'Skip \u25B6';
    skipBtn.className = 'typewriter-skip';
    element.parentElement.appendChild(skipBtn);

    skipBtn.addEventListener('click', () => {
      skipped = true;
      element.textContent = text;
      skipBtn.remove();
      if (callback) callback();
    });

    function type() {
      if (skipped) return;
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      } else {
        skipBtn.remove();
        if (callback) callback();
      }
    }
    type();
  }

  return { init };
})();
