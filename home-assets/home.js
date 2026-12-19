'use strict';
document.documentElement.classList.add('js');
for (const button of document.querySelectorAll('[data-load-winter]')) {
  button.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.title = button.dataset.frameTitle;
    frame.src = 'https://www.youtube-nocookie.com/embed/GZV-5c7x_sI?autoplay=1&rel=0';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    button.closest('.player').replaceChildren(frame);
    frame.focus();
  }, { once: true });
}
const menu = document.querySelector('.mobile');
if (menu) {
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) menu.open = false;
  });
}
