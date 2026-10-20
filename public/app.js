const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
if (menu && nav) menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});
document.querySelectorAll('[data-partner]').forEach(link => {
  if (link.getAttribute('href')?.includes('/bonus/')) link.dataset.pending = 'true';
});
