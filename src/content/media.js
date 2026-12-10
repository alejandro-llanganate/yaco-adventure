import { HERO_MOSAIC } from '../data/services';

function urlsFromText(text) {
  if (typeof text !== 'string') return null;
  const urls = text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  return urls.length ? urls : null;
}

export function serviceMedia(content, service) {
  const custom = content?.media?.[service.id] || {};
  const featured = (custom.featured || '').trim() || service.featured;
  const gallery = urlsFromText(custom.galleryText) || service.gallery;
  return { featured, gallery };
}

export function heroCells(content) {
  const urls = urlsFromText(content?.media?.heroText);
  if (!urls) return HERO_MOSAIC;
  return HERO_MOSAIC.map((cell, index) => ({
    ...cell,
    src: urls[index] || cell.src,
  }));
}
