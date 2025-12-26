(() => {
  'use strict';

  const ALERT_CLASS = 'max-length-alert-active';
  const TOOLTIP_CLASS = 'max-length-alert-tooltip';

  // Create tooltip element
  function createTooltip() {
    const tooltip = document.createElement('div');
    tooltip.className = TOOLTIP_CLASS;
    tooltip.style.display = 'none';
    document.body.appendChild(tooltip);
    return tooltip;
  }

  let tooltip = null;

  function getTooltip() {
    if (!tooltip || !document.body.contains(tooltip)) {
      tooltip = createTooltip();
    }
    return tooltip;
  }

  // Check if element has maxlength and update visual state
  function checkMaxLength(element) {
    const maxLength = element.getAttribute('maxlength');
    if (!maxLength) return;

    const max = parseInt(maxLength, 10);
    if (isNaN(max)) return;

    const currentLength = element.value.length;
    const remaining = max - currentLength;

    if (remaining <= 0) {
      element.classList.add(ALERT_CLASS);
      showTooltip(element, currentLength, max);
    } else if (remaining <= Math.ceil(max * 0.1) || remaining <= 5) {
      // Show warning when within 10% or 5 characters of limit
      element.classList.add(ALERT_CLASS);
      showTooltip(element, currentLength, max);
    } else {
      element.classList.remove(ALERT_CLASS);
      hideTooltip();
    }
  }

  // Show tooltip near the element
  function showTooltip(element, current, max) {
    const t = getTooltip();
    const remaining = max - current;

    if (remaining <= 0) {
      t.textContent = `Maximum length reached! (${current}/${max})`;
      t.classList.add('max-length-alert-limit-reached');
    } else {
      t.textContent = `${remaining} characters remaining (${current}/${max})`;
      t.classList.remove('max-length-alert-limit-reached');
    }

    const rect = element.getBoundingClientRect();
    t.style.display = 'block';
    t.style.top = `${window.scrollY + rect.bottom + 4}px`;
    t.style.left = `${window.scrollX + rect.left}px`;
  }

  // Hide tooltip
  function hideTooltip() {
    const t = getTooltip();
    t.style.display = 'none';
  }

  // Handle input event
  function handleInput(event) {
    const element = event.target;
    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
      checkMaxLength(element);
    }
  }

  // Handle focus event
  function handleFocus(event) {
    const element = event.target;
    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
      if (element.getAttribute('maxlength')) {
        checkMaxLength(element);
      }
    }
  }

  // Handle blur event
  function handleBlur(event) {
    const element = event.target;
    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
      element.classList.remove(ALERT_CLASS);
      hideTooltip();
    }
  }

  // Initialize
  function init() {
    document.addEventListener('input', handleInput, true);
    document.addEventListener('focus', handleFocus, true);
    document.addEventListener('blur', handleBlur, true);

    // Check all existing elements with maxlength
    const elements = document.querySelectorAll('input[maxlength], textarea[maxlength]');
    elements.forEach(element => {
      if (document.activeElement === element) {
        checkMaxLength(element);
      }
    });
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
