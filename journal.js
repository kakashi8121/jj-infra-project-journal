const coverButtons = [...document.querySelectorAll('[data-cover]')];
coverButtons.forEach(button => button.addEventListener('click', () => {
  const image = document.getElementById('cover-image');
  image.src = button.dataset.cover;
  image.alt = button.dataset.alt;
  document.getElementById('cover-caption').textContent = button.dataset.caption;
  coverButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
}));
const filters = [...document.querySelectorAll('[data-filter]')];
filters.forEach(button => button.addEventListener('click', () => {
  const sector = button.dataset.filter;
  let visible = 0;
  document.querySelectorAll('[data-sector]').forEach(card => {
    card.hidden = sector !== 'All' && card.dataset.sector !== sector;
    if (!card.hidden) visible++;
  });
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.getElementById('results').textContent = visible + ' projects shown.';
}));
const viewer = document.querySelector('dialog');
if (viewer) {
  const photos = [...document.querySelectorAll('[data-photo]')];
  let active = 0;
  function show(index) {
    active = (index + photos.length) % photos.length;
    const source = photos[active].querySelector('img');
    const enlarged = document.getElementById('zoom-image');
    enlarged.src = source.src;
    enlarged.alt = source.alt;
    document.getElementById('zoom-caption').textContent = (active + 1) + ' / ' + photos.length + ' · ' + source.alt;
  }
  photos.forEach((button, index) => button.addEventListener('click', () => {
    show(index);
    viewer.showModal();
    viewer.querySelector('[data-close]').focus();
  }));
  viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
  viewer.querySelector('[data-prev]')?.addEventListener('click', () => show(active - 1));
  viewer.querySelector('[data-next]')?.addEventListener('click', () => show(active + 1));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(active + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
}
