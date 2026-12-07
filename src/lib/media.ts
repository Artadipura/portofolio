import type { ImageMetadata } from 'astro';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const mediaFiles = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/media/**/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
);

// Experience photos are picked up from each role's folder, so adding a file is enough to show it.
const altFiles = import.meta.glob<Record<string, string>>('/src/assets/media/**/alt.json', {
  eager: true,
  import: 'default',
});

const logoFiles = import.meta.glob<string>('/src/assets/logos/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const orgLogoFiles = import.meta.glob<{ default: ImageMetadata }>('/src/assets/logos/orgs/*.{png,jpg,jpeg,webp}', {
  eager: true,
});

const decorFiles = import.meta.glob<{ default: ImageMetadata }>('/src/assets/decor/*.{png,webp}', {
  eager: true,
});

export function findMedia(src: string): ImageMetadata | undefined {
  return mediaFiles[`/src/assets/media/${src}`]?.default;
}

export interface FolderImage {
  file: string;
  asset: ImageMetadata;
  alt: string | undefined;
}

/** Images directly inside a media folder, sorted by file name, with alt text from the folder's alt.json. */
export function listFolderImages(folder: string): FolderImage[] {
  const prefix = `/src/assets/media/${folder.replace(/^\/+|\/+$/g, '')}/`;
  const alts = altFiles[`${prefix}alt.json`] ?? {};
  return Object.entries(mediaFiles)
    .filter(([path]) => path.startsWith(prefix) && !path.slice(prefix.length).includes('/'))
    .map(([path, module]) => {
      const file = path.slice(prefix.length);
      return { file, asset: module.default, alt: alts[file] };
    })
    .sort((a, b) => a.file.localeCompare(b.file, 'en', { numeric: true }));
}

export function findLogo(fileName: string | undefined): string | undefined {
  if (!fileName) return undefined;
  const raw = logoFiles[`/src/assets/logos/${fileName}`];
  return raw?.replace(/<title>.*?<\/title>/, '').replace('<svg ', '<svg fill="currentColor" aria-hidden="true" focusable="false" ');
}

export function findOrgLogo(fileName: string | undefined): ImageMetadata | undefined {
  if (!fileName) return undefined;
  return orgLogoFiles[`/src/assets/logos/orgs/${fileName}`]?.default;
}

export function findDecor(fileName: string): ImageMetadata | undefined {
  return decorFiles[`/src/assets/decor/${fileName}`]?.default;
}

export function hasCv(): boolean {
  return existsSync(join(process.cwd(), 'public', 'cv.pdf'));
}
