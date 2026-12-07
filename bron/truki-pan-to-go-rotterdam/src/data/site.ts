// Alle feiten komen uit het dagbestand van 07-12-2026 (lead truki-pan-to-go-rotterdam), met als bronnen
// de huidige bestelsite trukipantogo-rotterdam.nl (menu, prijzen, halal), de winkelpagina van Winkelcentrum
// Zuidplein (concept, adres, 06-nummer, socials), het-menu.nl (openingstijden) en Too Good To Go.
// Wat daar niet staat, staat hier ook niet. Er is geen logo gezien, dus kleuren en beeldmerk zijn een voorstel.
export const site = {
  naam: "Truk'i Pan To Go",
  straat: 'Zuidplein Hoog 502',
  postcode: '3083 BM',
  plaats: 'Rotterdam',
  plek: 'Winkelcentrum Zuidplein',
  mobiel: '06 45 31 70 99',
  mobielHref: 'tel:+31645317099',
  whatsapp: 'https://wa.me/31645317099',
  // De huidige site is de bestelsite van Thuisbezorgd. Daar blijft het online bestellen lopen.
  bestellen: 'https://www.trukipantogo-rotterdam.nl/',
  toogoodtogo: 'https://www.toogoodtogo.com/nl/find/rotterdam/trukipantogo/meal/verrassingspakket-34726795652897312',
  route: 'https://www.google.com/maps/search/?api=1&query=Zuidplein+Hoog+502+3083+BM+Rotterdam',
  facebook: 'https://www.facebook.com/trukipantogo',
  instagram: 'https://www.instagram.com/trukipantogo',
  tiktok: 'https://www.tiktok.com/@trukipantogo',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// Openingstijden volgens zuidplein.nl en het-menu.nl. Minuten na middernacht voor het lampje "nu open".
export const tijden = [
  { dag: 'Maandag', tijd: '11.00 tot 19.00', nr: 1, open: 660, dicht: 1140 },
  { dag: 'Dinsdag', tijd: '11.00 tot 19.00', nr: 2, open: 660, dicht: 1140 },
  { dag: 'Woensdag', tijd: '11.00 tot 19.00', nr: 3, open: 660, dicht: 1140 },
  { dag: 'Donderdag', tijd: '11.00 tot 19.00', nr: 4, open: 660, dicht: 1140 },
  { dag: 'Vrijdag', tijd: '11.00 tot 21.00', nr: 5, open: 660, dicht: 1260 },
  { dag: 'Zaterdag', tijd: '11.00 tot 19.00', nr: 6, open: 660, dicht: 1140 },
  { dag: 'Zondag', tijd: '12.00 tot 18.00', nr: 0, open: 720, dicht: 1080 },
];

type Regel = { naam: string; prijs: string };
type Groep = { titel: string; noot?: string; regels: Regel[] };

// De menukaart met prijzen zoals op de bestelsite. Namen letterlijk overgenomen.
export const menu: Groep[] = [
  {
    titel: 'Van de grill',
    regels: [
      { naam: "Stel jouw Truk'i Pan samen", prijs: '11,00' },
      { naam: "Stel jouw Truk'i Pan Salade samen", prijs: '6,50' },
      { naam: 'Truksalon', prijs: '12,00' },
      { naam: 'Chicken klein met drankje', prijs: '11,00' },
      { naam: 'Steak klein met drankje', prijs: '15,50' },
    ],
  },
  {
    titel: 'Johnny Cake',
    noot: 'Burgers op een Johnny Cake, het gebakken broodje uit de Caribische keuken.',
    regels: [
      { naam: 'Sensation Johnny Burger', prijs: '5,50' },
      { naam: 'Crispy Chicken Johnny Cake Burger', prijs: '8,50' },
      { naam: 'Double Crispy Chicken Johnny Cake Burger', prijs: '10,00' },
      { naam: 'Single Johnny Cake Burger', prijs: '9,50' },
      { naam: 'Double Johnny Cake Burger', prijs: '11,00' },
      { naam: 'Johnny Cake Döner Kebab', prijs: '9,50' },
    ],
  },
  {
    titel: 'Erbij',
    regels: [
      { naam: 'Truffel Loaded Fries', prijs: '4,50' },
      { naam: 'Aros Moro', prijs: '4,50' },
      { naam: 'SmashDog', prijs: '6,93' },
      { naam: 'Kids Meal', prijs: '6,50' },
    ],
  },
];

// Sfeerbeelden van Unsplash. Nooit als eigen gerechten of eigen truck presenteren.
// Gevonden via WebSearch en WebFetch op unsplash.com/s/photos/street-food, /chicken-food, /chicken-burger
// en de fotopagina cooked-fries-eiOxQmYGQcA. Niet eerder gebruikt in een andere demo.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1603088549155-6ae9395b928f', w),
  bord: (w: number) => u('photo-1615557960916-5f4791effe9d', w),
  burger: (w: number) => u('photo-1761515397046-44035db91504', w),
  friet: (w: number) => u('photo-1565708409704-dd6416e94c20', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
