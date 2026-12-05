// Alle feiten komen uit het dagbestand van 05-12-2026 (lead broodbar-boern-bontje-dordrecht). Bronnen daar zijn de
// huidige sjabloonsite broodbar-boern-bontje.nl, het Google-profiel zoals Wanderlog het toont, HappyCow en spinach.guide.
// Wat daar niet staat, staat hier ook niet. Geen prijzen, geen naam van de eigenaar, geen logo gezien.
export const site = {
  naam: "Broodbar Boer'n Bontje",
  kort: "Boer'n Bontje",
  straat: 'Voorstraat 257',
  postcode: '3311 EP',
  plaats: 'Dordrecht',
  oudAdres: 'Tolbrugstraat Landzijde 27',
  mobiel: '06 14525160',
  mobielHref: 'tel:+31614525160',
  instagram: 'https://www.instagram.com/boernbontje/',
  instagramNaam: '@boernbontje',
  // De bestelsite die de zaak nu heeft (Thuisbezorgd-sjabloon). Daar loopt het online bestellen echt.
  bestellen: 'https://www.broodbar-boern-bontje.nl/',
  route: 'https://www.google.com/maps/search/?api=1&query=Voorstraat+257+3311+EP+Dordrecht',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// Openingstijden volgens het Google-profiel (Wanderlog). Dag 0 is zondag, net als in JavaScript.
export const tijden = [
  { dag: 'Maandag', nr: 1, open: null, dicht: null },
  { dag: 'Dinsdag', nr: 2, open: '12.00', dicht: '20.00' },
  { dag: 'Woensdag', nr: 3, open: '12.00', dicht: '20.00' },
  { dag: 'Donderdag', nr: 4, open: '12.00', dicht: '20.00' },
  { dag: 'Vrijdag', nr: 5, open: '12.00', dicht: '20.00' },
  { dag: 'Zaterdag', nr: 6, open: '12.00', dicht: '17.00' },
  { dag: 'Zondag', nr: 0, open: null, dicht: null },
];

// Bezorgtijden zoals de huidige bestelsite ze noemt.
export const bezorgen = 'Dinsdag tot en met zaterdag, 11.45 tot 17.00';

// Gerechten die in de bronnen genoemd worden. Bewust zonder beschrijving of prijs, want die staan er niet.
export const kaart = [
  {
    kop: 'Uit de wok en de pan',
    gerechten: [
      { naam: 'Roti uit de wok' },
      { naam: 'Bruine bonen met rijst en kip' },
      { naam: 'Rijst met pom' },
      { naam: 'Bulgur met kofte en aubergine' },
    ],
  },
  {
    kop: 'Broodjes en wraps',
    gerechten: [
      { naam: 'Masala chicken wrap' },
      { naam: 'Broodje pulled beef' },
    ],
  },
  {
    kop: 'Vegan',
    gerechten: [
      { naam: 'Vegan roti met oesterzwammen' },
      { naam: 'Vegan rotirol' },
      { naam: 'Gebakken rijst met oesterzwammen' },
      { naam: 'Rijst met groenten, zoals courgette en pompoen' },
      { naam: 'Soep van de week, vaak vegan' },
    ],
  },
];

// Wat gasten in reviews steeds noemen (Wanderlog en HappyCow). Samengevat, geen citaten van personen.
export const gasten = [
  'Een vriendelijke eigenaar die met je meedenkt',
  'Ruime porties',
  'Een warme, gezellige sfeer',
  'Midden in het centrum en toch rustig',
  'Een paar tafels buiten',
];

// Sfeerbeelden van Unsplash, gekozen op alt-tekst. Nooit als eigen gerecht of eigen zaak presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1565557623262-b51c2513a641', w),
  curry: (w: number) => u('photo-1708782344490-9026aaa5eec7', w),
  wraps: (w: number) => u('photo-1778168199427-4e839943d20f', w),
  zwammen: (w: number) => u('photo-1600013645296-2aabd2d77afd', w),
  soep: (w: number) => u('photo-1618449840665-9ed506d73a34', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
