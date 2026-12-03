const menu = document.querySelector('.mobile-menu');
const toggle = menu?.querySelector('summary');

menu?.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    toggle.focus();
  }
});

menu?.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  menu.open = false;
  if (link.pathname === location.pathname && link.hash) {
    const target = document.getElementById(link.hash.slice(1));
    target?.focus({ preventScroll: true });
  }
});
