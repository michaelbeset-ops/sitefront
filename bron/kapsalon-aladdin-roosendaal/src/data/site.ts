// Alle feiten komen uit het dagbestand van 30-11-2026 (lead kapsalon-aladdin-roosendaal).
// Bronnen: kapper.vindlokaal.eu (adres, 06, 4,9 op Google, plek 2 van 32 kappers in Roosendaal,
// omschrijving "regulier werk en uitgebreidere wensen") en barberhead.com (adres, 06, 5 van 5 uit 43,
// ingedeeld als barbershop, volledige weekopeningstijden).
// De gidsen spreken elkaar tegen over de openingstijden. Het dagbestand noemt barberhead als eerste bron
// voor de tijden, dus die staan hier. Diensten, prijzen, eigenaar, KvK en logo zijn nergens gevonden,
// daarom staan ze er niet in.
export const site = {
  naam: 'Kapsalon Aladdin',
  straat: 'Markt 66',
  postcode: '4701 PJ',
  plaats: 'Roosendaal',
  mobiel: '06 87 03 30 30',
  mobielHref: 'tel:+31687033030',
  route: 'https://www.google.com/maps/search/?api=1&query=Kapsalon+Aladdin+Markt+66+4701+PJ+Roosendaal',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

export const cijfers = {
  barberhead: { score: '5', reviews: 43 },
  google: '4,9',
  plek: 2,
  kappers: 32,
};

// dagNr volgt Date.getDay() (zondag 0). open/dicht in minuten, zodat een klein script kan zeggen of de zaak nu open is.
export const tijden = [
  { dag: 'Maandag', dagNr: 1, tijd: '10.30 tot 18.00', open: 630, dicht: 1080 },
  { dag: 'Dinsdag', dagNr: 2, tijd: '10.30 tot 18.00', open: 630, dicht: 1080 },
  { dag: 'Woensdag', dagNr: 3, tijd: '10.30 tot 18.00', open: 630, dicht: 1080 },
  { dag: 'Donderdag', dagNr: 4, tijd: 'gesloten' },
  { dag: 'Vrijdag', dagNr: 5, tijd: '10.30 tot 21.00', open: 630, dicht: 1260, extra: 'lange avond' },
  { dag: 'Zaterdag', dagNr: 6, tijd: '10.30 tot 18.00', open: 630, dicht: 1080 },
  { dag: 'Zondag', dagNr: 0, tijd: '12.00 tot 17.00', open: 720, dicht: 1020 },
];

// Sfeerbeelden van Unsplash. Nooit als eigen werk of als de zaak zelf presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1761064039763-0d9aa5124510', w),
  stoelen: (w: number) => u('photo-1600948836101-f9ffda59d250', w),
  interieur: (w: number) => u('photo-1773904215697-e6c21fc27ac2', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
