const root = document.documentElement;
const theme = document.querySelector('#theme');
function applyTheme(value) {
  root.dataset.theme = value;
  theme.setAttribute('aria-label', value === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç');
}
applyTheme(root.dataset.theme || 'light');
theme.onclick = () => {
  applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  try {
    localStorage.setItem('theme', root.dataset.theme);
  } catch {}
};
const photos = [
  ['binaryx', 'BinaryX ekibinin yarışma masasına yapılan ziyaret'],
  ['beu45', 'Millî Teknoloji Atölyesi’nde ekiplerle sohbet'],
  ['beu50', 'Code Night v2.0 atölyesinde sunum'],
  ['beu51', 'Yarışma boyunca projeleri üzerinde çalışan ekipler'],
];
const view = document.querySelector('dialog');
const picture = document.querySelector('.picture');
let current = 0;
function show(step) {
  current = (current + step + photos.length) % photos.length;
  const [file, description] = photos[current];
  for (const image of document.querySelectorAll('.picture img,dialog img')) {
    image.src = 'assets/' + file + '.jpg';
    image.alt = description;
  }
  view.querySelector('p').textContent = description + ' · Fotoğraf: BEÜ';
  document
    .querySelectorAll('.counter')
    .forEach((el) => (el.textContent = '0' + (current + 1) + ' / 0' + photos.length));
}
for (const btn of document.querySelectorAll('.prev,.next'))
  btn.onclick = () => show(btn.classList.contains('prev') ? -1 : 1);
picture.onclick = () => {
  show(0);
  view.showModal();
};
view.querySelector('.close').onclick = () => view.close();
view.onclick = (e) => {
  if (e.target === view) view.close();
};
document.addEventListener('keydown', (e) => {
  if (!view.open && !e.target.closest('.gallery')) return;
  if (e.key === 'ArrowLeft') show(-1);
  if (e.key === 'ArrowRight') show(1);
});
for (const el of [view.querySelector('img'), picture]) {
  let start;
  el.addEventListener('touchstart', (e) => (start = e.touches[0].clientX), { passive: true });
  el.addEventListener(
    'touchend',
    (e) => {
      const distance = e.changedTouches[0].clientX - start;
      if (Math.abs(distance) > 60) show(distance < 0 ? 1 : -1);
    },
    { passive: true },
  );
}
