// Alle feiten komen uit het dagbestand van 30-11-2026 (lead xandra-styling-dordrecht).
// Bron is vooral Salonkee (adres, salonnummer, openingstijden, team, behandelingen, reviews),
// aangevuld met dordrechtkrant.nl (adres). Oud adres en leerbedrijf bewust weggelaten door de controle (Kim, 30-11).
// Op Salonkee staan geen prijzen en geen duur, daarom noemt deze site die ook niet.
// Xandra staat in het team, maar nergens staat dat zij de eigenaar is. Daarom wordt ze niet zo genoemd.
// WhatsApp op het salonnummer is niet bevestigd, daarom geen app-knop.
export const site = {
  naam: 'Xandra Styling',
  tagline: 'YOUR BEST YOU',
  straat: 'Rechte Zandweg 26a',
  postcode: '3319 GR',
  plaats: 'Dordrecht',
  telefoon: '06 52 66 53 01',
  telefoonHref: 'tel:+31652665301',
  boeken: 'https://salonkee.nl/salon/xandra-styling',
  instagram: 'https://www.instagram.com/xandrastyling_/',
  instagramNaam: '@xandrastyling_',
  route: 'https://www.google.com/maps/search/?api=1&query=Rechte+Zandweg+26a+3319+GR+Dordrecht',
  score: '4,9',
  reviews: 131,
  vijf: 127,
  vier: 4,
  team: ['Kim', 'Naomi', 'Lynn', 'Xandra'],
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// dagNr volgt Date.getDay() (zondag 0), zodat een klein script de dag van vandaag kan markeren.
export const tijden = [
  { dag: 'Maandag', dagNr: 1, tijd: '9.00 tot 18.00' },
  { dag: 'Dinsdag', dagNr: 2, tijd: '9.00 tot 18.00' },
  { dag: 'Woensdag', dagNr: 3, tijd: '9.00 tot 18.00' },
  { dag: 'Donderdag', dagNr: 4, tijd: '9.00 tot 21.00', noot: 'koopavond' },
  { dag: 'Vrijdag', dagNr: 5, tijd: '9.00 tot 18.00' },
  { dag: 'Zaterdag', dagNr: 6, tijd: 'gesloten' },
  { dag: 'Zondag', dagNr: 0, tijd: 'gesloten' },
];

// De behandelingen zoals ze op Salonkee heten, alleen gegroepeerd en netjes geschreven.
export const behandelingen = [
  {
    id: 'kleur',
    titel: 'Kleur',
    items: ['Uitgroei kleuren', 'Enkele kleur', 'Toner', 'Scalp foliën', 'Helemaal folies'],
    noot: 'Uitgroei kleuren, scalp foliën en enkele kleur zijn ook te boeken samen met knippen en drogen.',
  },
  {
    id: 'knippen',
    titel: 'Knippen en föhnen',
    items: ['Dames knippen', 'Dames knippen + drogen', 'Heren knippen', 'Kind knippen', 'Wassen + föhnen', 'Föhnen lang haar of opsteken'],
  },
  {
    id: 'extensions',
    titel: 'Extensions',
    items: ['Intakegesprek extensions', 'Extensions plaatsen', 'Extensions omhoog plaatsen', 'Extensions verwijderen'],
  },
  {
    id: 'nagels',
    titel: 'Nagels',
    items: ['BIAB', 'Gellak', 'Gellak met versteviging', 'BIAB + gellak', 'Gellak op eigen nagels'],
  },
  {
    id: 'verzorging',
    titel: 'Verzorging',
    items: ['Olaplex-behandeling'],
  },
];

// Letterlijk overgenomen uit Salonkee-reviews. Anoniem, want de reviewers gaven geen akkoord voor hun naam.
// De review van 19-11-2026 noemt "Lin". Die spelling staat niet in het team op Salonkee, daarom niet gebruikt.
export const quotes = [
  { tekst: 'Altijd fijn geholpen door Kim', datum: '28 oktober 2026' },
  { tekst: 'Het was weer heel fijn om bij Lynn mijn haar weer model te geven.', datum: '21 oktober 2026' },
  { tekst: 'Ik voel heel goed mensen daar heel vriendelijk en Ik ben erg blij met mijn kapsel.', datum: '14 november 2026' },
];

// Sfeerbeelden van Unsplash. Nooit als eigen werk, team of de zaak zelf presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1634449571010-02389ed0f9b0', w),
  kleur: (w: number) => u('photo-1614020863825-28a0bb7e3c3c', w),
  extensions: (w: number) => u('photo-1785456463151-623876d5b7af', w),
  nagels: (w: number) => u('photo-1604654894610-df63bc536371', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
