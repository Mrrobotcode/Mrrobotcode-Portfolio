import { gsap } from 'gsap';
const studio = document.querySelector<HTMLElement>('[data-skills-studio]')!;
const buttons = [
  ...studio.querySelectorAll<HTMLButtonElement>('[data-filter]'),
];
const items = [...studio.querySelectorAll<HTMLElement>('[data-category]')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let dispose: (() => void) | undefined;
let disposed = false;
const loader = new IntersectionObserver(
  (entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    loader.disconnect();
    import('./skills-scene')
      .then(({ mountSkills }) => {
        if (!disposed) dispose = mountSkills(studio);
      })
      .catch(() => {
        studio.dataset.renderer = 'fallback';
      });
  },
  { rootMargin: '150px' },
);
loader.observe(studio);
items.forEach((item) => {
  const button = item.querySelector<HTMLButtonElement>('.skill-key')!;
  button.addEventListener('click', () => {
    items.forEach((entry) =>
      entry
        .querySelector('button')
        ?.setAttribute('aria-pressed', String(entry === item)),
    );
    studio.querySelector('[data-skill-name]')!.textContent =
      button.getAttribute('aria-label');
  });
});
buttons.forEach((button) =>
  button.addEventListener('click', () => {
    buttons.forEach((item) =>
      item.setAttribute('aria-pressed', String(item === button)),
    );
    let count = 0;
    items.forEach((item) => {
      item.hidden =
        button.dataset.filter !== 'all' &&
        item.dataset.category !== button.dataset.filter;
      if (!item.hidden) count++;
    });
    const status = studio.querySelector<HTMLElement>('#skills-status')!;
    status.textContent = `${count} ${status.dataset.label}`;
    if (!reduced.matches)
      gsap.fromTo(
        items
          .filter((item) => !item.hidden)
          .map((item) => item.querySelector('span:last-child')),
        { opacity: 0.4, y: 5 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.018,
          overwrite: true,
          clearProps: 'transform,opacity',
        },
      );
    requestAnimationFrame(() =>
      studio.dispatchEvent(new Event('skills-layout')),
    );
  }),
);
if (import.meta.hot)
  import.meta.hot.dispose(() => {
    disposed = true;
    loader.disconnect();
    dispose?.();
  });
