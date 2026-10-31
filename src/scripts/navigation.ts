import { normalizeTheme, resolveTheme } from './policies';
const root = document.documentElement;
const media = matchMedia('(prefers-color-scheme: dark)');
let preference = normalizeTheme(root.dataset.preference);
const syncTheme = () => {
  root.dataset.theme = resolveTheme(preference, media.matches);
  root.dataset.preference = preference;
  document.querySelectorAll<HTMLElement>('[data-theme-icon]').forEach((el) => {
    el.hidden = el.dataset.themeIcon !== preference;
  });
  document
    .querySelectorAll<HTMLButtonElement>('[data-theme-option]')
    .forEach((el) =>
      el.setAttribute(
        'aria-pressed',
        String(el.dataset.themeOption === preference),
      ),
    );
};
syncTheme();
media.addEventListener('change', syncTheme);
function closeThemes() {
  document
    .querySelectorAll<HTMLButtonElement>('[data-theme-toggle]')
    .forEach((button) => {
      button.setAttribute('aria-expanded', 'false');
      const panel = document.getElementById(
        button.getAttribute('aria-controls') || '',
      );
      if (panel) panel.hidden = true;
    });
}
document
  .querySelectorAll<HTMLElement>('[data-theme-control]')
  .forEach((control) => {
    const toggle = control.querySelector<HTMLButtonElement>(
      '[data-theme-toggle]',
    )!;
    const panel = document.getElementById(
      toggle.getAttribute('aria-controls')!,
    )!;
    toggle.addEventListener('click', () => {
      const open = panel.hidden;
      closeThemes();
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    });
    control
      .querySelectorAll<HTMLButtonElement>('[data-theme-option]')
      .forEach((button) =>
        button.addEventListener('click', () => {
          preference = normalizeTheme(button.dataset.themeOption);
          try {
            localStorage.setItem('mrrobotcode.theme', preference);
          } catch {
            /* Storage is optional. */
          }
          syncTheme();
          closeThemes();
          toggle.focus();
        }),
      );
    control.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !panel.hidden) {
        event.preventDefault();
        event.stopPropagation();
        closeThemes();
        toggle.focus();
      }
    });
  });
document.addEventListener('click', (event) => {
  if (!(event.target as Element).closest('[data-theme-control]')) closeThemes();
});
document
  .querySelectorAll<HTMLAnchorElement>('[data-language]')
  .forEach((link) => {
    link.addEventListener('click', () => {
      try {
        localStorage.setItem('mrrobotcode.language', link.dataset.language!);
      } catch {
        /* Navigation remains available. */
      }
      link.hash = location.hash;
    });
  });
const menu = document.querySelector<HTMLDialogElement>('#mobile-menu')!;
const openButton = document.querySelector<HTMLButtonElement>('#menu-open')!;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
openButton.addEventListener('click', () => {
  menu.showModal();
  root.style.overflow = 'hidden';
  openButton.setAttribute('aria-expanded', 'true');
  document.querySelector<HTMLButtonElement>('#menu-close')?.focus();
  if (!reduced.matches)
    menu.querySelectorAll('.mobile-nav-link').forEach((el, i) =>
      el.animate(
        [
          { opacity: 0, transform: 'translateY(8px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        {
          duration: 220,
          delay: i * 25,
          easing: 'cubic-bezier(0.16,1,0.3,1)',
          fill: 'backwards',
        },
      ),
    );
});
document
  .querySelector('#menu-close')
  ?.addEventListener('click', () => menu.close());
menu.addEventListener('close', () => {
  root.style.overflow = '';
  openButton.setAttribute('aria-expanded', 'false');
  closeThemes();
  if (innerWidth < 1280) openButton.focus();
});
menu.querySelectorAll<HTMLAnchorElement>('[data-menu-link]').forEach((link) =>
  link.addEventListener('click', () => {
    menu.close();
    const target = document.querySelector<HTMLElement>(link.hash);
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  }),
);
matchMedia('(min-width: 1280px)').addEventListener('change', (event) => {
  if (event.matches && menu.open) menu.close();
});
const header = document.querySelector<HTMLElement>('#site-header')!;
const scrollHeader = () => {
  header.dataset.scrolled = String(scrollY > 12);
};
scrollHeader();
addEventListener('scroll', scrollHeader, { passive: true });
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        document
          .querySelectorAll<HTMLAnchorElement>('[data-section-link]')
          .forEach((link) => {
            if (link.hash === `#${entry.target.id}`)
              link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
      }
  },
  { rootMargin: '-20% 0px -55% 0px', threshold: 0 },
);
document
  .querySelectorAll('main > section[id]')
  .forEach((section) => observer.observe(section));
