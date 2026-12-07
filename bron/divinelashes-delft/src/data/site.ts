// Alle feiten komen uit het dagbestand van 07-12-2026 (lead divinelashes-delft), met als bronnen
// divinelashes.nl (home, contact-gegevens, prijslijst, planning en info).
export const site = {
  naam: 'DivineLashes',
  eigenaar: 'Jeannette de Groot',
  straat: 'Hof van Zilverlicht 51',
  postcode: '2614 TV',
  plaats: 'Delft',
  kvk: '67037941',
  mobiel: '06 52793530',
  mobielHref: 'tel:+31652793530',
  mail: 'info@divinelashes.nl',
  // De bestaande online agenda op de eigen site.
  boeken: 'https://divinelashes.nl/planning/',
  route: 'https://www.google.com/maps/search/?api=1&query=Hof+van+Zilverlicht+51+2614+TV+Delft',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// Het verhaal van Jeannette, zoals op divinelashes.nl/info.
export const verhaal = [
  { wanneer: '2010', tekst: 'Jeannette begint met wimpers, gewoon thuis aan huis.' },
  { wanneer: 'Een jaar later', tekst: 'Samen met twee partners opent ze een echte salon.' },
  { wanneer: 'Daarna', tekst: 'De salon groeit uit tot een opleidingscentrum en een groothandel voor andere lashstylisten.' },
  { wanneer: 'Nu', tekst: 'Jeannette behandelt zelf klanten in Delft en geeft als officieel trainer cursussen.' },
];

// Prijslijst van divinelashes.nl/prijslijst, inclusief btw.
// Refill-prijzen per aantal weken sinds de vorige afspraak.
export const refillWeken = [2, 3, 4, 5];
export const sets = [
  { naam: 'One by One', extra: 'inclusief lashbrush', duur: 'ongeveer 2 uur', prijs: '75,00', refill: ['36,50', '44,00', '54,00', '64,00'] },
  { naam: '2D', duur: 'ongeveer 2,5 uur', prijs: '85,00', refill: ['39,00', '46,50', '56,50', '66,50'] },
  { naam: 'Hybrid', duur: 'ongeveer 2,5 uur', prijs: '90,00', refill: ['38,50', '46,00', '56,00', '66,00'] },
  { naam: '3D Volume', duur: 'ongeveer 3 uur', prijs: '95,00', refill: ['41,50', '49,00', '59,00', '69,00'] },
];

export const lifting = [
  { naam: 'Zonder verven', prijs: '48,00' },
  { naam: 'Met verven', prijs: '58,00' },
];

export const verwijderen = [
  { naam: 'Set van DivineLashes', prijs: 'gratis' },
  { naam: 'Set van elders, samen met een nieuwe set', prijs: '15,00' },
  { naam: 'Set van elders, los', prijs: '20,00' },
];

export const tijden = [
  { dag: 'Maandag tot en met vrijdag', tijd: '9.00 tot 17.00 uur' },
  { dag: 'Zaterdag en zondag', tijd: 'gesloten' },
];

export const werkgebied = ['Delft', 'Den Hoorn', 'Rijswijk', 'Den Haag', 'Voorburg'];

// Sfeerbeelden van Unsplash. Nooit als eigen werk van DivineLashes presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1589710751893-f9a6770ad71b', w),
  oog: (w: number) => u('photo-1639629509821-c54cdd984227', w),
  pincet: (w: number) => u('photo-1770999086860-143f54adf01b', w),
  lift: (w: number) => u('photo-1683719312734-e31de63957ab', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
