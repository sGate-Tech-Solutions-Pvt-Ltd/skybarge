// Logos and icons live in src/assets so Astro can convert them to WebP,
// add width/height (no layout shift) and give them long-cache file names.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>('../assets/logos/**/*.{webp,png}', { eager: true, import: 'default' });

// Name without extension: a .webp file is used first, then .png.
export function logo(folder: string, name: string): ImageMetadata {
  const base = `../assets/logos/${folder}/${name}`;
  const img = files[`${base}.webp`] ?? files[`${base}.png`];
  if (!img) throw new Error(`Missing logo: src/assets/logos/${folder}/${name}.webp (or .png)`);
  return img;
}
