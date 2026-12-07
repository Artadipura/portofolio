const nav = document.querySelector<HTMLElement>('[data-nav]');
const toggle = nav?.querySelector<HTMLButtonElement>('[data-nav-toggle]');
const label = nav?.querySelector<HTMLElement>('[data-nav-label]');
const links = nav?.querySelector<HTMLElement>('[data-nav-links]');

if (nav && toggle && label && links) {
  const setOpen = (open: boolean) => {
    nav.toggleAttribute('data-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    label.textContent = open ? 'Close menu' : 'Open menu';
  };

  toggle.addEventListener('click', () => setOpen(!nav.hasAttribute('data-open')));
  links.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.hasAttribute('data-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (nav.hasAttribute('data-open') && !nav.contains(event.target as Node)) setOpen(false);
  });
}
