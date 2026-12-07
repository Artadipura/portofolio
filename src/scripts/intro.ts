const intro = document.querySelector<HTMLElement>('[data-intro]');
const root = document.documentElement;

if (intro && !root.classList.contains('intro-done')) {
  const skip = () => root.classList.add('intro-skip');
  intro.addEventListener('click', skip, { once: true });
  window.addEventListener('keydown', skip, { once: true });
  intro.addEventListener('animationend', (event) => {
    if (event.target === intro && event.animationName.includes('intro-exit')) intro.remove();
  });
}
