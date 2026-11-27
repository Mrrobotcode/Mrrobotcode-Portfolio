import { gsap } from 'gsap';

const enabled = matchMedia(
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
);
const halo = document.createElement('div');
const point = document.createElement('div');
halo.className = 'cursor-halo';
point.className = 'cursor-point';
for (const element of [halo, point]) {
  element.setAttribute('aria-hidden', 'true');
  document.body.append(element);
}
gsap.set([halo, point], { xPercent: -50, yPercent: -50 });
const xTo = gsap.quickTo(halo, 'x', { duration: 0.16, ease: 'power3.out' });
const yTo = gsap.quickTo(halo, 'y', { duration: 0.16, ease: 'power3.out' });
const scaleTo = gsap.quickTo(halo, 'scale', {
  duration: 0.16,
  ease: 'power3.out',
});
let shown = false;
const hide = () => {
  shown = false;
  document.documentElement.classList.remove('cursor-art');
  halo.classList.remove('is-visible');
  point.classList.remove('is-visible');
};
const place = () => {
  const parent = document.querySelector('dialog[open]') || document.body;
  if (halo.parentElement !== parent) parent.append(halo, point);
};
const move = (event: PointerEvent) => {
  if (!enabled.matches || event.pointerType === 'touch') return hide();
  const target = event.target as Element;
  if (target.closest('input,textarea,select,[contenteditable="true"]'))
    return hide();
  place();
  if (!shown) {
    gsap.set(halo, { x: event.clientX, y: event.clientY });
    shown = true;
    document.documentElement.classList.add('cursor-art');
    halo.classList.add('is-visible');
    point.classList.add('is-visible');
  }
  xTo(event.clientX);
  yTo(event.clientY);
  gsap.set(point, { x: event.clientX, y: event.clientY });
  const interactive = !!target.closest('a,button,summary,[role="button"]');
  halo.classList.toggle('is-interactive', interactive);
  scaleTo(interactive ? 1.35 : 1);
};
const down = () => {
  if (shown) scaleTo(0.82);
};
const up = () => {
  if (shown) scaleTo(halo.classList.contains('is-interactive') ? 1.35 : 1);
};
const leave = (event: PointerEvent) => {
  if (!event.relatedTarget) hide();
};
const observer = new MutationObserver(place);
observer.observe(document.body, {
  subtree: true,
  attributes: true,
  attributeFilter: ['open'],
});
document.addEventListener('pointermove', move, { passive: true });
document.addEventListener('pointerout', leave);
document.addEventListener('pointerdown', down);
document.addEventListener('pointerup', up);
document.addEventListener('keydown', hide);
document.addEventListener('visibilitychange', hide);
window.addEventListener('blur', hide);
enabled.addEventListener('change', hide);
if (import.meta.hot)
  import.meta.hot.dispose(() => {
    hide();
    observer.disconnect();
    [xTo, yTo, scaleTo].forEach((tween) => tween.tween.kill());
    document.removeEventListener('pointermove', move);
    document.removeEventListener('pointerout', leave);
    document.removeEventListener('pointerdown', down);
    document.removeEventListener('pointerup', up);
    document.removeEventListener('keydown', hide);
    document.removeEventListener('visibilitychange', hide);
    window.removeEventListener('blur', hide);
    enabled.removeEventListener('change', hide);
    halo.remove();
    point.remove();
  });
