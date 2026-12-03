const sidebar = document.querySelector('#sidebar');
const menuBtn = document.querySelector('#menuBtn');
const tocLinks = [...document.querySelectorAll('#toc a')];
const chapters = tocLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

menuBtn?.addEventListener('click', () => {
  const open = sidebar.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

tocLinks.forEach(link => link.addEventListener('click', () => {
  sidebar.classList.remove('open');
  menuBtn?.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    tocLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-20% 0px -68% 0px', threshold: 0 });
chapters.forEach(section => observer.observe(section));

document.querySelector('#printBtn')?.addEventListener('click', () => window.print());

const filterButtons = [...document.querySelectorAll('.filter-row button')];
const cardFigures = [...document.querySelectorAll('.card-gallery figure')];
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.toggle('active', item === button));
  const value = button.dataset.filter;
  cardFigures.forEach(card => card.classList.toggle('hidden', value !== 'all' && card.dataset.denom !== value));
}));

const dialog = document.querySelector('#imageDialog');
const dialogImage = dialog?.querySelector('img');
const dialogCaption = dialog?.querySelector('p');
document.querySelectorAll('.image-button').forEach(button => button.addEventListener('click', () => {
  const image = button.querySelector('img');
  const caption = button.closest('figure')?.querySelector('figcaption')?.innerText ?? image.alt;
  dialogImage.src = image.src;
  dialogImage.alt = image.alt;
  dialogCaption.textContent = caption;
  dialog.showModal();
}));
document.querySelector('#closeDialog')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && dialog?.open) dialog.close(); });

document.addEventListener('click', event => {
  if (window.innerWidth > 820 || !sidebar.classList.contains('open')) return;
  if (!sidebar.contains(event.target) && !menuBtn.contains(event.target)) {
    sidebar.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});
