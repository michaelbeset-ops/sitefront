// Alle feiten komen uit het dagbestand van 3-12-2026 (lead jnd-hair-beauty-tilburg), met als bron het
// Salonkee-profiel https://salonkee.nl/salon/jnd-hairbeauty-beauty (op 3-12 ook zelf nagelezen).
// Daar staan naam, motto, adres, 06 met WhatsApp, de melding over Reeshof en Hamiltonlab, hoe je per dag boekt,
// openingstijden, de regel over kaartgegevens, de volledige prijslijst en 5,0 uit 65 beoordelingen.
// Niet gevonden en dus niet op de site: naam van de eigenaar, logo, eigen foto's, e-mailadres.
// Het webadres van Hamiltonlab staat op Salonkee met een tikfout (thehamitonlab.nl), daarom geen link ernaartoe.
export const site = {
  naam: 'JND Hair&Beauty',
  motto: 'Be kind to yourself!',
  straat: 'Goirkestraat',
  huisnr: '53',
  postcode: '5046 GD',
  plaats: 'Tilburg',
  mobiel: '06 49 17 95 72',
  mobielHref: 'tel:+31649179572',
  whatsapp: 'https://wa.me/31649179572',
  salonkee: 'https://salonkee.nl/salon/jnd-hairbeauty-beauty',
  facebook: 'https://www.facebook.com/profile.php?id=100087304902822',
  score: '5,0',
  reviews: 65,
  vijfSterren: 63,
  route: 'https://www.google.com/maps/search/?api=1&query=Goirkestraat+53+5046+GD+Tilburg',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// Drie recente reviews van Salonkee, letterlijk. Alleen de voornaam, zoals Salonkee ze toont.
export const reviews = [
  { tekst: 'Zoals altijd ben ik weer supertevreden met het resultaat! Echt een aanrader!', naam: 'Aliye', datum: '25 september 2026' },
  { tekst: 'Kan er niks anders van maken als dat het gewoon goed is.', naam: 'Claudia', datum: '18 juni 2026' },
  { tekst: 'Weer superblij met mijn kapsel.', naam: 'Joke', datum: '16 juni 2026' },
];

// Hoe je per dag boekt, zoals Salonkee het meldt. dagNr volgt Date.getDay() (zondag 0).
// van/tot in minuten, voor de regel "nu open" in de hero. Zaterdag is gesloten, maar op aanvraag via WhatsApp.
export type Boeken = 'salonkee' | 'hamiltonlab' | 'whatsapp' | 'dicht';
export const tijden: { dag: string; dagNr: number; tijd: string; extra?: string; boeken: Boeken; van?: number; tot?: number }[] = [
  { dag: 'Maandag', dagNr: 1, tijd: '10.00 tot 19.00', extra: 'Om de week alleen de ochtend, vanaf 9.00', boeken: 'salonkee', van: 600, tot: 1140 },
  { dag: 'Dinsdag', dagNr: 2, tijd: '9.00 tot 17.30', boeken: 'hamiltonlab', van: 540, tot: 1050 },
  { dag: 'Woensdag', dagNr: 3, tijd: 'Gesloten', boeken: 'dicht' },
  { dag: 'Donderdag', dagNr: 4, tijd: '12.00 tot 20.00', boeken: 'salonkee', van: 720, tot: 1200 },
  { dag: 'Vrijdag', dagNr: 5, tijd: '9.00 tot 17.30', boeken: 'hamiltonlab', van: 540, tot: 1050 },
  { dag: 'Zaterdag', dagNr: 6, tijd: 'Op aanvraag', boeken: 'whatsapp' },
  { dag: 'Zondag', dagNr: 0, tijd: 'Gesloten', boeken: 'dicht' },
];

export const boekLabel: Record<Boeken, string> = {
  salonkee: 'Boeken via Salonkee',
  hamiltonlab: 'Boeken via de site van Hamiltonlab',
  whatsapp: 'Aanvragen via WhatsApp',
  dicht: '',
};

// De prijslijst van Salonkee, in euro. v = vanaf-prijs (zo staat het daar).
// Bij behandelingen die per lengte verschillen staan kort, medium en lang naast elkaar.
type Prijs = { p: string; v?: boolean } | null;
export type Regel = { naam: string; noot?: string; prijs?: Prijs; lengtes?: [Prijs, Prijs, Prijs] };
export type Groep = { id: string; titel: string; intro?: string; regels: Regel[] };

const p = (prijs: string, v = false): Prijs => ({ p: prijs, v });

export const prijzen: Groep[] = [
  {
    id: 'knippen', titel: 'Knippen',
    regels: [
      { naam: 'Dames knippen zonder wassen', prijs: p('30', true) },
      { naam: 'Dames wassen en knippen', prijs: p('35') },
      { naam: 'Wassen, knippen en model drogen', prijs: p('38', true) },
      { naam: 'Wassen, knippen en föhnen', prijs: p('47', true) },
      { naam: 'Heren wassen en knippen', prijs: p('35') },
      { naam: 'Heren knippen', prijs: p('30') },
      { naam: 'Heren, elke 2 weken', prijs: p('27,50') },
      { naam: 'Tondeuse', prijs: p('22') },
      { naam: 'Kinderen 5 t/m 12 jaar', prijs: p('27') },
      { naam: 'Kinderen t/m 4 jaar', prijs: p('23') },
      { naam: 'Pony of lok', prijs: p('17') },
    ],
  },
  {
    id: 'stylen', titel: 'Föhnen en verzorgen',
    regels: [
      { naam: 'Modeldrogen, met wassen', prijs: p('22', true) },
      { naam: 'Föhnen stevig, met wassen', prijs: p('35', true) },
      { naam: 'Krultang', prijs: p('30', true) },
      { naam: 'K18 treatment', prijs: p('35', true) },
      { naam: 'Basis wassen met K18', prijs: p('6') },
    ],
  },
  {
    id: 'kleuren', titel: 'Kleuren en blond',
    regels: [
      { naam: 'Uitgroei kleuren', prijs: p('50', true) },
      { naam: 'Toner', prijs: p('55', true) },
      { naam: 'Geheel kleuren', lengtes: [p('55', true), p('75'), p('85', true)] },
      { naam: 'Ontkleuren en toner', lengtes: [p('95'), p('150'), p('190')] },
      { naam: 'Highlights, tot 25 folies', lengtes: [null, p('70', true), p('85', true)] },
      { naam: 'Highlights, tot 30 folies', lengtes: [null, p('80', true), p('95', true)] },
      { naam: 'Balayage met toner', lengtes: [null, p('140', true), p('155', true)] },
      { naam: 'Compleet blond make-over', lengtes: [p('55', true), p('70', true), p('90', true)] },
    ],
  },
  {
    id: 'opsteken', titel: 'Opsteken en bruid',
    regels: [
      { naam: 'Opsteken', prijs: p('37', true) },
      { naam: 'Hollywood waves', prijs: p('65', true) },
      { naam: 'Vlechten, per 30 minuten', prijs: p('30') },
      { naam: 'Bruidskapsel', noot: 'Met intake en de dag zelf, zonder proefkapsel', prijs: p('255') },
    ],
  },
  {
    id: 'permanent', titel: 'Permanent',
    intro: 'Met knippen en drogen.',
    regels: [
      { naam: 'Permanent', lengtes: [p('90', true), p('140', true), p('180', true)] },
    ],
  },
  {
    id: 'extensions', titel: 'Extensions',
    regels: [
      { naam: 'Adviesgesprek weft', prijs: p('30') },
      { naam: 'Nieuwe set wefts, met knippen', prijs: p('210', true) },
      { naam: 'Invisible tape extensions', noot: '45 cm, 50 gram, met knippen', prijs: p('230') },
      { naam: 'Invisible weft terugplaatsen, 1 baan', prijs: p('60') },
      { naam: 'Invisible weft terugplaatsen, 2 banen', prijs: p('120') },
      { naam: 'Weft terugplaatsen', prijs: p('30', true) },
      { naam: 'Verwijderen, per baan', prijs: p('15', true) },
    ],
  },
  {
    id: 'wenkbrauwen', titel: 'Wenkbrauwen',
    regels: [
      { naam: 'Epileren', prijs: p('15') },
      { naam: 'Epileren en kleuren', prijs: p('22') },
      { naam: 'Wenkbrauwen verven', prijs: p('10') },
    ],
  },
];

// Sfeerbeelden van Unsplash, eerder gevonden voor andere demo's. Nooit als eigen werk of als de salon presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1785456463151-623876d5b7af', w),
  knippen: (w: number) => u('photo-1634449571010-02389ed0f9b0', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
