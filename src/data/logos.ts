// Logos and icons live in src/assets so Astro can convert them to WebP,
// add width/height (no layout shift) and give them long-cache file names.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>('../assets/logos/**/*.png', { eager: true, import: 'default' });

export function logo(folder: string, name: string): ImageMetadata {
  const img = files[`../assets/logos/${folder}/${name}.png`];
  if (!img) throw new Error(`Missing logo: src/assets/logos/${folder}/${name}.png`);
  return img;
}
