const chooser = document.getElementById('theme');
const key = 'az-portfolio-theme';
const choices = ['system', 'light', 'dark'];

function applyTheme(theme) {
  chooser.value = theme;
  if (theme === 'system') {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = theme;
  }
}

let savedTheme;
try {
  savedTheme = localStorage.getItem(key);
} catch {
  // System colors stay available when storage is disabled.
}
applyTheme(choices.includes(savedTheme) ? savedTheme : 'system');
chooser.closest('label').hidden = false;

chooser.addEventListener('change', () => {
  applyTheme(chooser.value);
  try {
    localStorage.setItem(key, chooser.value);
  } catch {
    // The choice still applies to this page.
  }
});
