import { galleryIndex } from './policies';
type GalleryImage = { src: string; alt: string; width: number; height: number };
const dialog = document.querySelector<HTMLDialogElement>('#lightbox')!;
const image = document.querySelector<HTMLImageElement>('#gallery-image')!;
const counter = document.querySelector<HTMLElement>('#gallery-counter')!;
const previous = document.querySelector<HTMLButtonElement>('#gallery-prev')!;
const next = document.querySelector<HTMLButtonElement>('#gallery-next')!;
let images: GalleryImage[] = [];
let index = 0;
let trigger: HTMLButtonElement | null = null;
let previousOverflow = '';
function render() {
  const current = images[index];
  if (!current) return;
  image.src = current.src;
  image.alt = current.alt;
  image.width = current.width;
  image.height = current.height;
  counter.textContent = `${index + 1} / ${images.length}`;
  previous.hidden = next.hidden = images.length < 2;
  const upcoming = images[galleryIndex(index, 1, images.length)];
  if (upcoming && images.length > 1) {
    const preload = new Image();
    preload.src = upcoming.src;
  }
}
function move(direction: number) {
  index = galleryIndex(index, direction, images.length);
  render();
}
document
  .querySelectorAll<HTMLButtonElement>('[data-gallery]')
  .forEach((button) =>
    button.addEventListener('click', () => {
      images = JSON.parse(button.dataset.gallery || '[]') as GalleryImage[];
      if (!images.length) return;
      trigger = button;
      index = 0;
      render();
      document.querySelector('#gallery-title')!.textContent =
        button.dataset.galleryTitle || '';
      previousOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      dialog.showModal();
      document.querySelector<HTMLButtonElement>('#gallery-close')?.focus();
    }),
  );
document
  .querySelector('#gallery-close')
  ?.addEventListener('click', () => dialog.close());
previous.addEventListener('click', () => move(-1));
next.addEventListener('click', () => move(1));
dialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
dialog.addEventListener('click', (event) => {
  const r = dialog.getBoundingClientRect();
  if (
    event.target === dialog &&
    (event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom)
  )
    dialog.close();
});
dialog.addEventListener('close', () => {
  document.documentElement.style.overflow = previousOverflow;
  trigger?.focus({ preventScroll: true });
});
let startX = 0;
let startY = 0;
image.addEventListener(
  'touchstart',
  (event) => {
    const point = event.changedTouches[0];
    if (point) {
      startX = point.clientX;
      startY = point.clientY;
    }
  },
  { passive: true },
);
image.addEventListener(
  'touchend',
  (event) => {
    const point = event.changedTouches[0];
    if (!point) return;
    const dx = point.clientX - startX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(point.clientY - startY))
      move(dx < 0 ? 1 : -1);
  },
  { passive: true },
);
