// Alle feiten komen uit het dagbestand van 05-12-2026 (lead sharinas-kiosk-rotterdam), met als bronnen
// de huidige bestelsite sharinas-kiosk-rotterdam.nl (home, contact, review) en Stagemarkt.nl.
// Wat daar niet staat, staat hier ook niet. Er is geen logo gezien, dus kleuren en woordmerk zijn een voorstel.
export const site = {
  naam: "Sharina's Kiosk",
  straat: 'Kralingseweg 451',
  postcode: '3065 RG',
  plaats: 'Rotterdam',
  mobiel: '06 46 71 25 77',
  mobielHref: 'tel:+31646712577',
  whatsapp: 'https://wa.me/31646712577',
  kvk: '87427230',
  // De huidige site is de bestelsite. Daar blijft het online bestellen lopen.
  bestellen: 'https://www.sharinas-kiosk-rotterdam.nl/',
  route: 'https://www.google.com/maps/search/?api=1&query=Kralingseweg+451+3065+RG+Rotterdam',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// Bezorgtijden volgens de contactpagina van de bestelsite. Openingstijden van de kiosk zelf staan nergens,
// daarom heten ze hier eerlijk bestel- en bezorgtijden.
export const tijden = [
  { dag: 'Maandag', tijd: '11.00 tot 18.30', nr: 1 },
  { dag: 'Dinsdag', tijd: '11.00 tot 18.30', nr: 2 },
  { dag: 'Woensdag', tijd: '11.00 tot 18.30', nr: 3 },
  { dag: 'Donderdag', tijd: '11.00 tot 18.30', nr: 4 },
  { dag: 'Vrijdag', tijd: '11.00 tot 18.30', nr: 5 },
  { dag: 'Zaterdag', tijd: 'Gesloten', nr: 6 },
  { dag: 'Zondag', tijd: '11.00 tot 18.30', nr: 0 },
];

type Regel = { naam: string; prijs: string; vega?: boolean };
type Groep = { titel: string; noot?: string; regels: Regel[] };

// De menukaart met prijzen zoals op de bestelsite.
export const maaltijden: Groep[] = [
  {
    titel: 'Roti',
    regels: [
      { naam: 'Roti hete kip', prijs: '16,50' },
      { naam: 'Roti kipfilet', prijs: '16,50' },
      { naam: 'Roti vegetarisch', prijs: '12,50', vega: true },
    ],
  },
  {
    titel: 'Nasi',
    regels: [
      { naam: 'Nasi geroosterde kip', prijs: '16,50' },
      { naam: 'Nasi hete kip', prijs: '16,50' },
      { naam: 'Nasi kip ketjap', prijs: '16,50' },
    ],
  },
  {
    titel: 'Bami',
    regels: [
      { naam: 'Bami hete kip', prijs: '16,50' },
      { naam: 'Bami kip ketjap', prijs: '16,50' },
      { naam: 'Bami geroosterde kip', prijs: '16,50' },
      { naam: 'Bami vegetarisch', prijs: '12,50', vega: true },
    ],
  },
];

export const snacks: Groep = {
  titel: 'Snacks',
  regels: [
    { naam: 'Rotirol vega', prijs: '9,50', vega: true },
    { naam: 'Rotirol kipfilet', prijs: '10,00' },
    { naam: 'Gevulde bara hete kipfilet, kip-kerrie of ketjap kipfilet', prijs: '7,50' },
    { naam: 'Gevulde bara bakkeljauw', prijs: '8,50' },
    { naam: 'Pastei kip, vega of bakkeljauw', prijs: '2,00' },
    { naam: 'Bara', prijs: '3,00' },
    { naam: 'Surinaams saucijzenbroodje', prijs: '2,00' },
  ],
};

export const extras: Groep = {
  titel: "Extra's",
  regels: [
    { naam: 'Bakje vlees, 150 gram', prijs: '5,00' },
    { naam: 'Bakje bami', prijs: '6,50' },
    { naam: 'Bakje groente', prijs: '4,00' },
    { naam: 'Blanco rotiplaat', prijs: '3,00' },
    { naam: 'Chutney of sambal', prijs: '0,50' },
  ],
};

// Belegde broodjes. Twee prijsgroepen, zoals op de bestelsite.
export const broodjes = {
  vijfvijftig: ['Kip kerrie', 'Hete kip', 'Kerrie ei', 'Ketjap kip', 'Sojabonen', "Broodje Sharina's", 'Broodje dynamite'],
  zes: ['Garnalen en kousenband', 'Bakkeljauw', 'Pom kip'],
};

// Zonder prijzen, want die staan niet in de bronnen.
export const snoep = ['Fernandes krakeling', 'Tesa fesa', 'Krie kra', 'Bananenchips', 'Cassavechips', 'Pejeh'];
export const dranken = ['Fernandes frisdranken', 'Mr. Cool', 'Markoesa sap', 'Gemberdrank'];

// Letterlijke stukjes uit reviews op de bestelsite (pagina /review), zonder namen van de schrijvers.
export const reviews = [
  { tekst: 'Lekkerste broodjes kipkerrie', datum: '21 mei 2026' },
  { tekst: 'Erg lekkere hete kip, super goed bereid!', datum: '26 augustus 2026' },
  { tekst: 'Wij komen zeker nog een keertje terug', datum: '20 mei 2026' },
];
export const cijfer = { sterren: '4', aantal: '88' };

// Sfeerbeelden van Unsplash. Nooit als eigen gerechten of eigen kiosk presenteren.
// Gevonden via WebSearch en WebFetch op unsplash.com/de/s/fotos/curry en de pagina van de baguette.
// Bewust andere foto's dan de broodbar-demo van dezelfde dag (die heeft photo-1565557623262 als hero en photo-1708782344490).
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1710091691780-c7eb0dc50cf8', w),
  rijst: (w: number) => u('photo-1631452180519-c014fe946bc7', w),
  pan: (w: number) => u('photo-1596797038530-2c107229654b', w),
  brood: (w: number) => u('photo-1698230653361-76de0fe012ac', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
