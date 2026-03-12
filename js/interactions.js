/* ============================================================
   Interactive Components
   Tabs, Accordions, Click-to-Reveal, Labeled Graphics
   With activity-completion tracking for intra-section gating
   ============================================================ */

const Interactions = (() => {

  function init() {
    initTabs();
    initAccordions();
    initClickToReveal();
    initHotspots();
  }

  // ---- TABS ----
  function initTabs() {
    document.querySelectorAll('.tabs-container').forEach(container => {
      const buttons = container.querySelectorAll('.tab-btn');
      const panels = container.querySelectorAll('.tab-panel');

      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          const tabId = btn.dataset.tab;

          buttons.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
          });
          panels.forEach(p => p.classList.remove('active'));

          btn.classList.add('active');
          btn.setAttribute('aria-selected', 'true');

          const target = container.querySelector(`[data-tab-panel="${tabId}"]`);
          if (target) target.classList.add('active');
        });

        // Keyboard navigation for tabs
        btn.addEventListener('keydown', (e) => {
          const tabs = Array.from(buttons);
          const idx = tabs.indexOf(btn);
          let newIdx = idx;

          if (e.key === 'ArrowRight') {
            newIdx = (idx + 1) % tabs.length;
          } else if (e.key === 'ArrowLeft') {
            newIdx = (idx - 1 + tabs.length) % tabs.length;
          } else {
            return;
          }

          e.preventDefault();
          tabs[newIdx].click();
          tabs[newIdx].focus();
        });
      });
    });
  }

  // ---- ACCORDIONS ----
  function initAccordions() {
    document.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        const body = header.nextElementSibling;
        const isOpen = header.getAttribute('aria-expanded') === 'true';

        // Toggle
        header.setAttribute('aria-expanded', !isOpen);
        body.classList.toggle('open', !isOpen);
      });

      // Keyboard: Enter/Space
      header.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          header.click();
        }
      });
    });
  }

  // ---- CLICK TO REVEAL (Scenario Cards, Myth/Fact) ----
  function initClickToReveal() {
    // Scenario cards (reveal back)
    document.querySelectorAll('.scenario-card[data-reveal]').forEach(card => {
      card.addEventListener('click', () => {
        card.classList.toggle('revealed');
        checkRevealCompletion(card);
      });

      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', 'Click to reveal answer');

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });
    });

    // Welcome myth cards (reveal)
    document.querySelectorAll('.myth-card-welcome[data-reveal]').forEach(card => {
      card.addEventListener('click', () => {
        card.classList.toggle('revealed');
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });
    });

    // Myth/Fact cards (reveal)
    document.querySelectorAll('.myth-fact-card[data-reveal]').forEach(card => {
      card.addEventListener('click', () => {
        card.classList.toggle('revealed');
        checkRevealCompletion(card);
      });

      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', 'Click to reveal myth or fact');

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });
    });
  }

  // Check if all reveal cards in a section's primary activity are revealed
  function checkRevealCompletion(card) {
    const section = card.closest('.course-section');
    if (!section) return;

    const sectionIdx = parseInt(section.dataset.section);
    if (ProgressTracker.isActivityComplete(sectionIdx)) return; // already done

    // Find the parent activity container (scenario-cards or analysis-cards)
    const container = card.closest('.scenario-cards, .myth-fact-grid');
    if (!container) return;

    // For section 2: all 4 scenario cards must be revealed
    // For section 4: the analysis-cards container must be fully revealed
    //   (analysis cards are the primary gated activity)
    const allCards = container.querySelectorAll('[data-reveal]');
    const allRevealed = Array.from(allCards).every(c => c.classList.contains('revealed'));

    if (allRevealed) {
      ProgressTracker.completeActivity(sectionIdx);
      container.classList.add('activity-complete');
      if (typeof Celebrations !== 'undefined') {
        Celebrations.celebrateActivity('All scenarios reviewed!');
      }
    }
  }

  // ---- LABELED GRAPHIC (HOTSPOTS) ----
  function initHotspots() {
    const hotspots = document.querySelectorAll('.hotspot');
    const infoContainer = document.getElementById('hotspotInfo');

    if (!hotspots.length || !infoContainer) return;

    const visitedHotspots = new Set();

    hotspots.forEach(hotspot => {
      hotspot.addEventListener('click', () => {
        const id = hotspot.dataset.hotspot;

        // Update active state
        hotspots.forEach(h => h.classList.remove('active'));
        hotspot.classList.add('active');

        // Hide placeholder
        const placeholder = infoContainer.querySelector('.hotspot-placeholder');
        if (placeholder) placeholder.classList.add('hidden');

        // Show correct detail
        infoContainer.querySelectorAll('.hotspot-detail').forEach(detail => {
          detail.classList.toggle('hidden', detail.dataset.detail !== id);
        });

        // Track visited hotspots for activity completion
        visitedHotspots.add(id);
        if (visitedHotspots.size === hotspots.length) {
          const section = hotspot.closest('.course-section');
          if (section) {
            const sectionIdx = parseInt(section.dataset.section);
            ProgressTracker.completeActivity(sectionIdx);
          }
          const graphicContainer = hotspot.closest('.labeled-graphic-container');
          if (graphicContainer) graphicContainer.classList.add('activity-complete');
          if (typeof Celebrations !== 'undefined') {
            Celebrations.celebrateActivity('All areas explored!');
          }
          // Deep Diver badge: explored all hotspots
          if (typeof BadgeSystem !== 'undefined') {
            BadgeSystem.tryEarn('deep-diver');
          }
        }
      });
    });
  }

  return { init };
})();
