// Alle feiten komen uit het dagbestand van 02-12-2026 (lead heppie-hendzz-tilburg),
// met als bron de Salonkee-pagina van de salon. Wat daar niet staat, staat hier ook niet.
// Prijzen staan bewust niet op de site. Een deel van de bedragen op Salonkee lijkt niet te kloppen,
// daarom verwijzen we voor prijzen en boeken naar Salonkee.
// Er is geen logo gevonden, dus kleuren en beeldmerk zijn een voorstel.
export const site = {
  naam: 'Heppie Hendzz',
  eigenaar: 'Sjadira',
  sinds: 2011,
  slogan: 'Taking care of your natural nails & hands!',
  straat: 'De Nobelstraat 44',
  postcode: '5012 JR',
  plaats: 'Tilburg',
  mobiel: '06 43851309',
  mobielHref: 'tel:+31643851309',
  boeken: 'https://salonkee.nl/salon/heppie-hendzz',
  facebook: 'https://www.facebook.com/HeppieHendzz/',
  instagram: 'https://www.instagram.com/heppiehendzz',
  route: 'https://www.google.com/maps/search/?api=1&query=De+Nobelstraat+44+5012+JR+Tilburg',
  score: '5,0',
  reviews: 168,
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// Behandelingen zoals Salonkee ze noemt, gegroepeerd. Zonder prijzen, zie boven.
export const behandelingen: { groep: string; uitleg: string; items: string[] }[] = [
  {
    groep: 'Je eigen nagel',
    uitleg: 'Voor wie de natuurlijke nagel wil verzorgen of een kleurtje wil dat lang blijft zitten.',
    items: ['Droge manicure', 'Gellak manicure', 'Gellak pedicure (alleen lak)', 'BIAB kort'],
  },
  {
    groep: 'Langer en sterker',
    uitleg: 'Verlengen of verstevigen met gel, voor een nieuwe set of om bij te werken.',
    items: ['Hard gel lang', 'Polygel of acrylgel, nieuwe set', 'Polygel of acrylgel, opvullen'],
  },
  {
    groep: 'Verwijderen en herstellen',
    uitleg: 'Oude lagen er zorgvuldig af, of een kapotte nagel weer heel.',
    items: ['BIAB of rubberbase verwijderen', 'Hard gel verwijderen', 'Polygel of acrylgel verwijderen', 'Nagel repareren'],
  },
  {
    groep: 'Extra',
    uitleg: 'Een detail erbij, of hulp bij het stoppen met nagelbijten.',
    items: ['Nailart', 'Nagelbijt-arrangement'],
  },
];

export const tijden = [
  { dag: 'Maandag', kort: 'ma', tijd: 'Gesloten' },
  { dag: 'Dinsdag', kort: 'di', tijd: '14.30 tot 20.00' },
  { dag: 'Woensdag', kort: 'wo', tijd: '10.00 tot 20.00' },
  { dag: 'Donderdag', kort: 'do', tijd: '10.00 tot 20.00' },
  { dag: 'Vrijdag', kort: 'vr', tijd: '10.00 tot 19.00' },
  { dag: 'Zaterdag', kort: 'za', tijd: '11.00 tot 15.00' },
  { dag: 'Zondag', kort: 'zo', tijd: 'Gesloten' },
];

// Korte stukjes uit reviews op Salonkee. Zonder naam, met maand, tot de schrijvers akkoord geven.
export const reviews = [
  { tekst: 'Sjadira is een enorme vakvrouw.', wanneer: 'juli 2026' },
  { tekst: '… wat is Sjadira professioneel', wanneer: 'oktober 2026' },
  { tekst: 'Lieve dame, kundig, vlot en een mooi resultaat (gellak)', wanneer: 'mei 2026' },
];

// Wat klanten in de reviews op Salonkee steeds noemen.
export const genoemd = [
  'Professioneel en kundig',
  'Goed advies over nagelverzorging',
  'Oude lak zorgvuldig verwijderd',
  'Een heerlijke tijd voor jezelf, met fijne gesprekken',
];

// Sfeerbeelden van Unsplash. Nooit als eigen werk of eigen salon van Heppie Hendzz presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1762373349045-c2decd4ec3f3', w),
  hand: (w: number) => u('photo-1610992015762-45dca7fa3a85', w),
  plant: (w: number) => u('photo-1534793046328-2ab81d910768', w),
  tools: (w: number) => u('photo-1775500835259-d3b3f6d6e2f2', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
