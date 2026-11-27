import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  './img/**/*.{png,jpeg,jpg}',
  { eager: true },
);

export function asset(name: string): ImageMetadata {
  const entry = files[`./img/${name}`];
  if (!entry) throw new Error(`Missing image asset: ${name}`);
  return entry.default;
}
