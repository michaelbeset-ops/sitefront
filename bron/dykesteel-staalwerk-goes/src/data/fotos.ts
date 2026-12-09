import type { ImageMetadata } from 'astro';
const alle = import.meta.glob<{ default: ImageMetadata }>('../assets/*.jpg', { eager: true });
export const foto = (naam: string): ImageMetadata => {
  const f = alle[`../assets/${naam}.jpg`];
  if (!f) throw new Error(`Foto ontbreekt: ${naam}`);
  return f.default;
};
// Eigen foto's van het Google-profiel van DykeSteel, plus twee sfeerfoto's van Unsplash (us-), die als illustratie gemarkeerd staan.
export const alt: Record<string, string> = {
  'hero-frames': 'Gelaste stalen kokerframes naast elkaar in de werkplaats, met een kolomboor op de achtergrond',
  'plaat-bus': 'Stalen plaat met een ingelaste bus, vastgezet met een lijmtang op de werkbank',
  railbocht: 'Gebogen rail aan het plafond met een ophangbalk en haak',
  'spuitcabine-rails': 'Spuitcabine met rails aan het plafond waaraan kozijnen hangen',
  trapboom: 'Gebogen zwarte stalen trapboom tegen een muur, tijdens de montage',
  'werkplaats-rolbok': 'Zelfgemaakte rolbok van een groene gasfles in de werkplaats, met lastafel en kolomboor',
  'us-vonken': 'Lasser aan het werk in een donkere werkplaats, met een waaier van vonken',
  'us-snijden': 'Stalen kokers worden gesneden, met gloeiend metaal en vonken',
};
