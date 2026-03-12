/* ============================================================
   Drag and Drop Sorting Activity
   Supports multiple activities with touch support
   ============================================================ */

const DragDrop = (() => {
  let draggedEl = null;
  let touchOffsetX = 0;
  let touchOffsetY = 0;
  let touchClone = null;

  function init() {
    // Initialize all drag-drop containers on the page
    document.querySelectorAll('.drag-drop-container').forEach(container => {
      initActivity(container);
    });
  }

  function initActivity(container) {
    const items = container.querySelectorAll('.drag-item');
    const dropZones = container.querySelectorAll('.drop-zone');
    const dragItemsContainer = container.querySelector('.drag-items');
    const checkBtn = container.querySelector('.btn-check');
    const resetBtn = container.querySelector('.btn-reset');

    // Drag events for items
    items.forEach(item => {
      item.addEventListener('dragstart', handleDragStart);
      item.addEventListener('dragend', () => handleDragEnd(container));
      item.addEventListener('touchstart', handleTouchStart, { passive: false });
      item.addEventListener('touchmove', (e) => handleTouchMove(e, container), { passive: false });
      item.addEventListener('touchend', (e) => handleTouchEnd(e, container));
    });

    // Drop zone events
    dropZones.forEach(zone => {
      zone.addEventListener('dragover', handleDragOver);
      zone.addEventListener('dragenter', handleDragEnter);
      zone.addEventListener('dragleave', handleDragLeave);
      zone.addEventListener('drop', handleDrop);
    });

    // Allow dropping back to source
    if (dragItemsContainer) {
      dragItemsContainer.addEventListener('dragover', handleDragOver);
      dragItemsContainer.addEventListener('drop', (e) => {
        e.preventDefault();
        if (draggedEl) {
          dragItemsContainer.appendChild(draggedEl);
          draggedEl.classList.remove('dragging');
        }
      });
    }

    // Check answers
    if (checkBtn) {
      checkBtn.addEventListener('click', () => checkAnswers(container));
    }

    // Reset
    if (resetBtn) {
      resetBtn.addEventListener('click', () => resetActivity(container, items, dragItemsContainer));
    }
  }

  function handleDragStart(e) {
    draggedEl = e.target;
    e.target.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', e.target.dataset.id);
  }

  function handleDragEnd(container) {
    if (draggedEl) draggedEl.classList.remove('dragging');
    container.querySelectorAll('.drop-zone').forEach(z => z.classList.remove('drag-over'));
  }

  function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }

  function handleDragEnter(e) {
    e.preventDefault();
    const zone = e.target.closest('.drop-zone');
    if (zone) zone.classList.add('drag-over');
  }

  function handleDragLeave(e) {
    const zone = e.target.closest('.drop-zone');
    if (zone && !zone.contains(e.relatedTarget)) {
      zone.classList.remove('drag-over');
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    const zone = e.target.closest('.drop-zone');
    if (zone && draggedEl) {
      const hint = zone.querySelector('.drop-zone-hint');
      if (hint) hint.style.display = 'none';
      zone.appendChild(draggedEl);
      draggedEl.classList.remove('dragging');
      zone.classList.remove('drag-over');
    }
  }

  // ---- Touch Support ----
  function handleTouchStart(e) {
    const item = e.target.closest('.drag-item');
    if (!item) return;

    e.preventDefault();
    draggedEl = item;

    const touch = e.touches[0];
    const rect = item.getBoundingClientRect();
    touchOffsetX = touch.clientX - rect.left;
    touchOffsetY = touch.clientY - rect.top;

    touchClone = item.cloneNode(true);
    touchClone.style.position = 'fixed';
    touchClone.style.width = rect.width + 'px';
    touchClone.style.zIndex = '9999';
    touchClone.style.pointerEvents = 'none';
    touchClone.style.opacity = '0.85';
    touchClone.style.transform = 'rotate(2deg)';
    touchClone.style.left = (touch.clientX - touchOffsetX) + 'px';
    touchClone.style.top = (touch.clientY - touchOffsetY) + 'px';
    document.body.appendChild(touchClone);

    item.classList.add('dragging');
  }

  function handleTouchMove(e, container) {
    if (!touchClone) return;
    e.preventDefault();

    const touch = e.touches[0];
    touchClone.style.left = (touch.clientX - touchOffsetX) + 'px';
    touchClone.style.top = (touch.clientY - touchOffsetY) + 'px';

    const target = document.elementFromPoint(touch.clientX, touch.clientY);
    container.querySelectorAll('.drop-zone').forEach(z => z.classList.remove('drag-over'));
    const zone = target ? target.closest('.drop-zone') : null;
    if (zone) zone.classList.add('drag-over');
  }

  function handleTouchEnd(e, container) {
    if (!draggedEl || !touchClone) return;

    const touch = e.changedTouches[0];
    const target = document.elementFromPoint(touch.clientX, touch.clientY);
    const zone = target ? target.closest('.drop-zone') : null;

    if (zone) {
      const hint = zone.querySelector('.drop-zone-hint');
      if (hint) hint.style.display = 'none';
      zone.appendChild(draggedEl);
    }

    draggedEl.classList.remove('dragging');
    container.querySelectorAll('.drop-zone').forEach(z => z.classList.remove('drag-over'));

    if (touchClone.parentNode) {
      touchClone.parentNode.removeChild(touchClone);
    }
    touchClone = null;
    draggedEl = null;
  }

  // ---- Check Answers ----
  function checkAnswers(container) {
    const feedback = container.querySelector('.drag-drop-feedback');
    const dragItemsSource = container.querySelector('.drag-items');
    const dropZones = container.querySelectorAll('.drop-zone');

    // Check if all items have been placed
    const unplaced = dragItemsSource.querySelectorAll('.drag-item');
    if (unplaced.length > 0) {
      feedback.textContent = 'Please sort all items into a category before checking.';
      feedback.className = 'drag-drop-feedback show partial';
      return;
    }

    let correct = 0;
    let total = 0;

    dropZones.forEach(zone => {
      const zoneId = zone.dataset.zone;
      zone.querySelectorAll('.drag-item').forEach(item => {
        total++;
        if (item.dataset.correct === zoneId) {
          item.classList.add('correct');
          item.classList.remove('incorrect');
          correct++;
        } else {
          item.classList.add('incorrect');
          item.classList.remove('correct');
        }
      });
    });

    // Track first attempt for PHI Detective badge
    if (typeof ProgressTracker !== 'undefined') {
      ProgressTracker.recordFirstAttempt(container.id, correct === total);
    }

    if (correct === total) {
      feedback.textContent = `Perfect! All ${total} items sorted correctly!`;
      feedback.className = 'drag-drop-feedback show success';

      // Mark activity complete for the section this drag-drop belongs to
      const section = container.closest('.course-section');
      if (section) {
        const sectionIdx = parseInt(section.dataset.section);
        ProgressTracker.completeActivity(sectionIdx);
      }

      // Celebration
      container.classList.add('activity-complete');
      if (typeof Celebrations !== 'undefined') {
        Celebrations.celebrateActivity('All items sorted correctly!');
        Celebrations.showConfetti(20);
      }

      // PHI Detective badge: perfect on first attempt
      if (typeof BadgeSystem !== 'undefined' && ProgressTracker.wasFirstAttemptPerfect(container.id)) {
        BadgeSystem.tryEarn('phi-detective');
      }
    } else {
      feedback.textContent = `${correct} of ${total} correct. Items highlighted in red are in the wrong category. Try again!`;
      feedback.className = 'drag-drop-feedback show error';
    }
  }

  // ---- Reset ----
  function resetActivity(container, items, dragItemsContainer) {
    const feedback = container.querySelector('.drag-drop-feedback');

    items.forEach(item => {
      item.classList.remove('correct', 'incorrect', 'dragging');
      dragItemsContainer.appendChild(item);
    });

    container.querySelectorAll('.drop-zone-hint').forEach(h => h.style.display = '');

    if (feedback) {
      feedback.className = 'drag-drop-feedback';
      feedback.textContent = '';
    }
  }

  return { init };
})();
