// Alle inhoud komt uit src/gen/demo.json (door bouw.mjs gekopieerd uit demos/<slug>/demo.json).
import ruw from '../gen/demo.json';
import type { ImageMetadata } from 'astro';

export interface Dienst { titel: string; tekst: string; foto: string; alt: string }
export interface Review { tekst: string; naam: string; wanneer?: string; sterren?: number; bron?: string } // sterren alleen invullen als je ze op Google zag; bron alleen als de review NIET van Google komt (bv. "Klantreactie op eigen website")
export interface Tijd { dag: number; open: string } // dag = getDay(): 0 zondag t/m 6 zaterdag; open '' = gesloten
export interface Demo {
  slug: string; naam: string; branche: string; plaats: string; straat: string; postcode?: string;
  // kort: alleen hero, aanbod en voet (Michael 25-12-2026, mockups bij de brieven per post). tijdenKort = regel onderin de hero.
  kort?: boolean; tijdenKort?: string;
  tel?: string; // leeg laten als het bedrijf nergens een nummer noemt: de knoppen worden dan een route
  whatsapp?: string; mail?: string; kvk?: string; logo?: string;
  logoLos?: boolean; // logo zonder wit vlak eromheen: alleen bij een doorzichtige png die op een donkere foto leesbaar is
  stijl: string; werkgebied?: string; kleuren: { accent: string; donker: string; licht?: string };
  google?: { score: string; aantal: number; url?: string };
  hero: { foto: string; alt: string; kicker?: string; titel: string; intro: string; focus?: string; accent?: string;
    fotoMobiel?: string; // staande uitsnede voor de telefoon: tekst bovenin, onderwerp van de foto onderin
    maxVw?: number; // kopgrootte begrenzen op de telefoon, bij een lang woord in de titel (bv. 9.2)
    helder?: boolean }; // lichtere waas op desktop, als het onderwerp rechts op de foto staat
  punten?: string[];
  cta?: { tekst?: string; aanbod?: string; // aanbod = tweede heroknop naar het aanbod in plaats van nog eens het nummer
    whatsappBericht?: string };
  diensten: { titel: string; intro?: string; items: Dienst[]; alles?: string[] };
  over?: { titel: string; tekst: string[]; foto: string; alt: string; stappen?: { titel: string; tekst: string }[]; stappenTitel?: string };
  uitgelicht?: { foto: string; alt: string; review?: number };
  bezoek?: { titel?: string; tekst?: string; foto?: string; alt?: string; label?: string };
  afsluiter?: { titel: string; tekst?: string };
  reviews?: Review[];
  reviewsTitel?: string;
  tijden: Tijd[]; tijdenNotitie?: string;
  // Geen betrouwbare weektijden? Zet hier de zin die dan getoond wordt (bv. "Bel of app voor de openingstijden."); tijden mag dan leeg.
  tijdenOnbekend?: string;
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
export const wa = d.whatsapp
  ? `https://wa.me/${internationaal(d.whatsapp).replace('+', '')}?text=${encodeURIComponent(d.cta?.whatsappBericht || `Goedendag, ik heb een vraag voor ${d.naam}.`)}`
  : null;
// Straatnaam zonder huisnummer, voor koppen als "Kom langs aan de Noordenweg."
export const straatnaam = d.straat.replace(/\s+\d.*$/, '');
export const adres = [d.straat, [d.postcode, d.plaats].filter(Boolean).join(' ')].join(', ');
export const route = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${d.naam} ${adres}`)}`;

export const telHref = d.tel ? 'tel:' + internationaal(d.tel) : route;
// Standaardknop: bellen, of de route als er geen nummer is.
export const direct = d.tel ? { icoon: 'tel', kort: 'Bellen', lang: 'Bel direct', nummer: d.tel } : { icoon: 'pin', kort: 'Route', lang: 'Plan je route', nummer: 'Route' };
export const menu: [string, string][] = d.kort ? [['#aanbod', 'Aanbod'], ['#contact', 'Contact']]
  : [['#aanbod', 'Aanbod'], ['#over', 'Over ons'], ...(d.reviews?.length ? [['#reviews', 'Reviews'] as [string, string]] : []), ['#bezoek', 'Contact']];

export const KORT = ['Zo', 'Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za'];
const DAGEN = ['Zondag', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag'];
// Maandag bovenaan, zoals mensen een week lezen.
export const tijdenOnbekend = d.tijdenOnbekend || '';
export const tijden = tijdenOnbekend ? [] : [1, 2, 3, 4, 5, 6, 0].map((n) => {
  const t = (d.tijden || []).find((x) => x.dag === n);
  return { dag: n, naam: DAGEN[n], open: t?.open || '' };
});

// Foto's: alle bestanden in src/gen/fotos, opgezocht op bestandsnaam.
const alle = import.meta.glob<{ default: ImageMetadata }>('../gen/fotos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true });
export function foto(naam: string): ImageMetadata {
  const hit = Object.entries(alle).find(([k]) => k.endsWith('/' + naam));
  if (!hit) throw new Error(`Foto niet gevonden: ${naam}`);
  return hit[1].default;
}
