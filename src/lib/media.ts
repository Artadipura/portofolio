import type { ImageMetadata } from 'astro';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const mediaFiles = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/media/**/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
);

const logoFiles = import.meta.glob<string>('/src/assets/logos/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const decorFiles = import.meta.glob<{ default: ImageMetadata }>('/src/assets/decor/*.{png,webp}', {
  eager: true,
});

export function findMedia(src: string): ImageMetadata | undefined {
  return mediaFiles[`/src/assets/media/${src}`]?.default;
}

export function findLogo(fileName: string | undefined): string | undefined {
  if (!fileName) return undefined;
  const raw = logoFiles[`/src/assets/logos/${fileName}`];
  return raw?.replace(/<title>.*?<\/title>/, '').replace('<svg ', '<svg fill="currentColor" aria-hidden="true" focusable="false" ');
}

export function findDecor(fileName: string): ImageMetadata | undefined {
  return decorFiles[`/src/assets/decor/${fileName}`]?.default;
}

export function hasCv(): boolean {
  return existsSync(join(process.cwd(), 'public', 'cv.pdf'));
}
