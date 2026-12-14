const STORAGE_KEY = 'vinland-theme';

function currentTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function syncToggle() {
  const button = document.querySelector('#theme-toggle');
  if (!button) return;
  const dark = currentTheme() === 'dark';
  button.setAttribute('aria-pressed', String(dark));
  button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage may be unavailable; the in-memory theme still applies.
  }
  syncToggle();
  window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
}

function init() {
  const button = document.querySelector('#theme-toggle');
  if (button) button.addEventListener('click', () => applyTheme(currentTheme() === 'dark' ? 'light' : 'dark'));
  syncToggle();
}

init();
