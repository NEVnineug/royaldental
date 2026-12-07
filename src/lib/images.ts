import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

/** Large optimized version of an image, used as the lightbox target. */
export async function zoomSrc(img: ImageMetadata, width = 1600): Promise<string> {
  const r = await getImage({ src: img, width: Math.min(width, img.width), format: 'webp', quality: 82 });
  return r.src;
}
