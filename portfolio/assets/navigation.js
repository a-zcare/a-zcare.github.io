// Colour theme: follows the system until the visitor picks one; the choice is remembered.
const root = document.documentElement;
const media = window.matchMedia('(prefers-color-scheme: dark)');
const current = () => root.dataset.theme || (media.matches ? 'dark' : 'light');

for (const button of document.querySelectorAll('[data-theme-toggle]')) {
  const sync = () => button.setAttribute('aria-pressed', String(current() === 'dark'));
  sync();
  media.addEventListener('change', sync);
  button.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage unavailable: the choice lasts for this page only */
    }
    sync();
  });
}

// In-page links move keyboard focus to the target section.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href*="#"]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (link.pathname === location.pathname && link.hash) {
    document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
  }
});
