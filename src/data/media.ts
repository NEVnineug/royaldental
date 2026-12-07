import type { ImageMetadata } from 'astro';

/** YouTube videos from the clinic channel, grouped by the page they were embedded on. */
export type Video = { id: string; topic: string };

export const videos: Video[] = [
  { id: 'iBbgWxlwlHs', topic: 'Цифровий протокол' },
  { id: 'LajbZ0GGG78', topic: 'Про клініку' },
  { id: 'pWOQbws-wfc', topic: 'Про клініку' },
  { id: 'EOQeZZilaDM', topic: 'Про клініку' },
  { id: 'DwDQL9-fwEY', topic: 'Про клініку' },
  { id: '-fiavevWUxw', topic: 'Вініри' },
  { id: '16ghOyxzpxw', topic: 'Вініри' },
  { id: 'GtdAgVYHD6M', topic: 'Вініри' },
  { id: 'THcZlHmmRq8', topic: 'Вініри' },
  { id: 'os9TIACwUBU', topic: 'Імплантація' },
  { id: 'LGcV4SDrm24', topic: 'Імплантація' },
  { id: 'kCOZuipHvp8', topic: 'Імплантація' },
  { id: 'xOhXHtKAVF8', topic: 'Імплантація' },
  { id: '19M5gYl1eE4', topic: 'Протезування' },
  { id: '7KhmUtq3uTg', topic: 'Відео клініки' },
  { id: 'ECs2yiDvnrk', topic: 'Відео клініки' },
  { id: 'OxC9bpKtu3c', topic: 'Відео клініки' },
  { id: 'TcXMyqhDbSo', topic: 'Відео клініки' },
  { id: 'VgVthtr6hBY', topic: 'Відео клініки' },
  { id: 'aLVlZBvkNTM', topic: 'Відео клініки' },
  { id: 'finWUqgHyvc', topic: 'Відео клініки' },
  { id: 'onDd1lacE7E', topic: 'Відео клініки' },
  { id: 'u0v8o1rPfiw', topic: 'Відео клініки' },
];

/* ---------- before / after gallery ---------- */
const galleryFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/gallery/*.jpg', { eager: true });

function pairs(prefix: string) {
  const keys = Object.keys(galleryFiles)
    .filter((k) => k.includes(`/${prefix}-`) && k.endsWith('-before.jpg'))
    .sort();
  return keys.map((b) => ({
    before: galleryFiles[b].default,
    after: galleryFiles[b.replace('-before.jpg', '-after.jpg')].default,
  }));
}

export const beforeAfter = pairs('ba');
export const portraitPairs = pairs('portrait');

/* ---------- certificates ---------- */
const certFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/certificates/*.jpg', { eager: true });
export const certificates = Object.keys(certFiles)
  .sort()
  .map((k) => certFiles[k].default);
