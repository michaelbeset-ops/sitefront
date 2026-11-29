// Alle feiten komen uit het dagbestand van 29-11-2026 (lead massage-spa-zwijndrecht),
// met als bronnen salonkee.nl/salon/massage-spa-zwijndrecht en de Fresha-overzichtspagina voor Zwijndrecht.
// Wat daar niet staat, staat hier ook niet. Er is geen eigen site en geen logo gezien,
// dus kleuren en beeldmerk zijn een voorstel.
export const site = {
  naam: 'Massage & Spa Zwijndrecht',
  straat: 'Passage 9',
  postcode: '3331 CM',
  plaats: 'Zwijndrecht',
  mobiel: '06 38123946',
  mobielHref: 'tel:+31638123946',
  boeken: 'https://salonkee.nl/salon/massage-spa-zwijndrecht',
  facebook: 'https://www.facebook.com/massagespazwijndrecht',
  instagram: 'https://www.instagram.com/massagespazwijndrecht',
  route: 'https://www.google.com/maps/search/?api=1&query=Passage+9+3331+CM+Zwijndrecht',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// Prijzen zoals op Salonkee, daar staan ze allemaal als 'vanaf'. Duur alleen waar Salonkee die noemt.
export type Item = { naam: string; prijs: string; noot?: string };
export const menu: { groep: string; noot: string; items: Item[] }[] = [
  {
    groep: 'Thaise massage',
    noot: 'De basis van de salon. Je kiest zelf, gewoon of extra stevig.',
    items: [
      { naam: 'Traditionele thaise massage', prijs: '62,50' },
      { naam: 'Traditionele thaise massage, stevig', prijs: '62,50' },
    ],
  },
  {
    groep: 'Olie en warmte',
    noot: 'Warme olie of warme stenen, los of samen met thaise massage.',
    items: [
      { naam: 'Hot oil massage', prijs: '35' },
      { naam: 'Hotstone massage', noot: '60 minuten', prijs: '62,50' },
      { naam: 'Thai en hot oil', prijs: '87,50' },
      { naam: 'Thai en hotstone', prijs: '87,50' },
    ],
  },
  {
    groep: 'Gericht',
    noot: 'Gericht werken bij klachten aan rug, nek of schouders, of alleen de voeten.',
    items: [
      { naam: 'Rug, nek en schouders', prijs: '35' },
      { naam: 'Voetmassage', prijs: '35' },
    ],
  },
  {
    groep: 'Cups en scrub',
    noot: 'Bellabaci cupping voor gezicht en lichaam, en een bodyscrub.',
    items: [
      { naam: 'Bellabaci gezichtscups', prijs: '35' },
      { naam: 'Bellabaci lichaamscups', prijs: '35' },
      { naam: 'Lichaam- en gezichtscups', prijs: '87,50' },
      { naam: 'Bodyscrub', prijs: '60' },
    ],
  },
];

export const tijden = [
  { dag: 'Maandag', tijd: '10.00 tot 20.00' },
  { dag: 'Dinsdag', tijd: '10.00 tot 20.00' },
  { dag: 'Woensdag', tijd: '10.00 tot 20.00' },
  { dag: 'Donderdag', tijd: '10.00 tot 20.00' },
  { dag: 'Vrijdag', tijd: '10.00 tot 20.00' },
  { dag: 'Zaterdag', tijd: '10.00 tot 18.00' },
  { dag: 'Zondag', tijd: 'Gesloten' },
];

// Verdeling van de reviews op Salonkee (412 in totaal).
export const sterren = [
  { s: 5, keer: 393 },
  { s: 4, keer: 19 },
  { s: 3, keer: 0 },
  { s: 2, keer: 0 },
  { s: 1, keer: 0 },
];

// Sfeerbeelden van Unsplash. Nooit als eigen werk of eigen ruimte van de salon presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1741522509438-a120c0bb5e88', w),
  stenen: (w: number) => u('photo-1600334089648-b0d9d3028eb2', w),
  olie: (w: number) => u('photo-1515377905703-c4788e51af15', w),
  ruimte: (w: number) => u('photo-1745327883290-1e9c6447b938', w),
};

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
