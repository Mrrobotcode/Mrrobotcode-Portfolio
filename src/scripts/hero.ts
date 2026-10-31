const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const lines = [...document.querySelectorAll<HTMLElement>('#terminal-lines p')];
let timers: ReturnType<typeof setTimeout>[] = [];
function terminal() {
  timers.forEach(clearTimeout);
  timers = [];
  lines.forEach((line, i) => {
    line.getAnimations().forEach((animation) => animation.cancel());
    line.style.opacity = '1';
    if (!reduced.matches) {
      line.style.opacity = '0';
      timers.push(
        setTimeout(
          () => {
            line.style.opacity = '1';
            line.animate(
              [
                { opacity: 0, transform: 'translateY(4px)' },
                { opacity: 1, transform: 'translateY(0)' },
              ],
              { duration: 250, easing: 'cubic-bezier(0.16,1,0.3,1)' },
            );
          },
          250 + i * 450,
        ),
      );
    }
  });
}
terminal();
reduced.addEventListener('change', terminal);
const hero = document.querySelector<HTMLElement>('#sobre-mi')!;
const icons = [...document.querySelectorAll<HTMLElement>('.tech-field-icon')];
const wide = matchMedia('(min-width: 600px)');
let centers: { x: number; y: number }[] = [];
let frame = 0;
let pointer = { x: -1000, y: -1000 };
function measure() {
  centers = icons.map((icon) => {
    const r = icon.getBoundingClientRect();
    return {
      x: r.left + scrollX + r.width / 2,
      y: r.top + scrollY + r.height / 2,
    };
  });
}
function reset() {
  cancelAnimationFrame(frame);
  frame = 0;
  icons.forEach((icon) => {
    icon.style.transform = '';
    icon.style.opacity = '';
  });
}
function react() {
  frame = 0;
  icons.forEach((icon, i) => {
    const center = centers[i];
    if (!center) return;
    const strength = Math.max(
      0,
      1 - Math.hypot(pointer.x - center.x, pointer.y - center.y) / 150,
    );
    icon.style.transform = `scale(${1 + strength * 0.35})`;
    icon.style.opacity = String(0.035 + strength * 0.16);
  });
}
hero.addEventListener(
  'pointermove',
  (event) => {
    if (reduced.matches || !wide.matches || event.pointerType === 'touch')
      return;
    pointer = { x: event.pageX, y: event.pageY };
    if (!frame) frame = requestAnimationFrame(react);
  },
  { passive: true },
);
hero.addEventListener('pointerleave', reset);
addEventListener(
  'resize',
  () => {
    reset();
    measure();
  },
  { passive: true },
);
reduced.addEventListener('change', reset);
new ResizeObserver(() => {
  reset();
  measure();
}).observe(hero);
document.fonts.ready.then(measure);

const topics =
  document.querySelectorAll<HTMLButtonElement>('[data-about-topic]');
topics.forEach((button) =>
  button.addEventListener('click', () => {
    timers.forEach(clearTimeout);
    topics.forEach((item) =>
      item.setAttribute('aria-pressed', String(item === button)),
    );
    lines.forEach((line, i) => {
      line.hidden = i !== Number(button.dataset.aboutTopic);
      line.style.opacity = '1';
      if (!line.hidden && !reduced.matches)
        line.animate(
          [
            { opacity: 0, transform: 'translateY(6px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 250 },
        );
    });
  }),
);
document.querySelector('[data-about-all]')?.addEventListener('click', () => {
  topics.forEach((button) => button.setAttribute('aria-pressed', 'false'));
  lines.forEach((line) => (line.hidden = false));
  terminal();
});
