// Alle inhoud komt uit src/gen/demo.json (door bouw.mjs gekopieerd uit demos/<slug>/demo.json).
import ruw from '../gen/demo.json';
import type { ImageMetadata } from 'astro';

export interface Dienst { titel: string; tekst: string; foto: string; alt: string }
export interface Review { tekst: string; naam: string; wanneer?: string }
export interface Tijd { dag: number; open: string } // dag = getDay(): 0 zondag t/m 6 zaterdag; open '' = gesloten
export interface Demo {
  slug: string; naam: string; branche: string; plaats: string; straat: string; postcode?: string;
  tel: string; whatsapp?: string; mail?: string; kvk?: string; logo?: string;
  stijl: string; kleuren: { accent: string; donker: string; licht?: string };
  google?: { score: string; aantal: number; url?: string };
  hero: { foto: string; alt: string; kicker?: string; titel: string; intro: string; focus?: string };
  punten?: string[];
  cta?: { tekst?: string; whatsappBericht?: string };
  diensten: { kicker?: string; titel?: string; intro?: string; items: Dienst[] };
  over: { kicker?: string; titel?: string; tekst: string[]; foto: string; alt: string; stappen?: { titel: string; tekst: string }[] };
  reviews?: Review[];
  reviewsTitel?: string;
  tijden: Tijd[]; tijdenNotitie?: string;
  contact?: { titel?: string; tekst?: string };
}
export const d = ruw as unknown as Demo;

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;

const cijfers = (s: string) => s.replace(/[^0-9+]/g, '');
// 010 123 45 67 -> +31101234567; +32 ... blijft staan. Werkt voor NL en BE.
const internationaal = (s: string) => {
  const c = cijfers(s);
  if (c.startsWith('+')) return c;
  if (c.startsWith('00')) return '+' + c.slice(2);
  return '+31' + c.replace(/^0/, '');
};
export const telHref = 'tel:' + internationaal(d.tel);
export const wa = d.whatsapp
  ? `https://wa.me/${internationaal(d.whatsapp).replace('+', '')}?text=${encodeURIComponent(d.cta?.whatsappBericht || `Goedendag, ik heb een vraag voor ${d.naam}.`)}`
  : null;
export const adres = [d.straat, [d.postcode, d.plaats].filter(Boolean).join(' ')].join(', ');
export const route = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${d.naam} ${adres}`)}`;

const DAGEN = ['Zondag', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag'];
// Maandag bovenaan, zoals mensen een week lezen.
export const tijden = [1, 2, 3, 4, 5, 6, 0].map((n) => {
  const t = d.tijden.find((x) => x.dag === n);
  return { dag: n, naam: DAGEN[n], open: t?.open || '' };
});

// Foto's: alle bestanden in src/gen/fotos, opgezocht op bestandsnaam.
const alle = import.meta.glob<{ default: ImageMetadata }>('../gen/fotos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true });
export function foto(naam: string): ImageMetadata {
  const hit = Object.entries(alle).find(([k]) => k.endsWith('/' + naam));
  if (!hit) throw new Error(`Foto niet gevonden: ${naam}`);
  return hit[1].default;
}
