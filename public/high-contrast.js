/**
 * High Contrast Mode Handler
 * Gestiona el toggle de alto contraste para Brain Tracker
 */

function toggleHighContrast(btn) {
  const isActive = document.body.classList.toggle('high-contrast');
  const btn_el = btn instanceof HTMLElement ? btn : document.getElementById('cfg-highContrast');

  if (btn_el) {
    btn_el.setAttribute('aria-pressed', isActive);
    btn_el.classList.toggle('on', isActive);
  }

  localStorage.setItem('high-contrast', isActive ? 'true' : 'false');

  // Announce the change to screen readers
  const message = isActive ? 'Alto contraste activado' : 'Alto contraste desactivado';
  announceToScreenReader(message);
}

function initializeHighContrast() {
  const isEnabled = localStorage.getItem('high-contrast') === 'true';

  if (isEnabled) {
    document.body.classList.add('high-contrast');
  }

  // Update button state if it exists
  const btn = document.getElementById('cfg-highContrast');
  if (btn) {
    btn.setAttribute('aria-pressed', isEnabled);
    if (isEnabled) {
      btn.classList.add('on');
    }
  }
}

function announceToScreenReader(message) {
  const announcement = document.createElement('div');
  announcement.setAttribute('aria-live', 'polite');
  announcement.setAttribute('aria-atomic', 'true');
  announcement.className = 'sr-only';
  announcement.textContent = message;
  document.body.appendChild(announcement);

  // Remove after announcement
  setTimeout(() => announcement.remove(), 1000);
}

// Initialize on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeHighContrast);
} else {
  initializeHighContrast();
}
