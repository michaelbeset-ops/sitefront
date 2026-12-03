// Alle feiten komen uit het dagbestand van 03-12-2026 (lead kapsalon-haar-beauty-delft).
// Bron is steeds de Salonkee-pagina van de salon: adres, telefoon, openingstijden, prijzen,
// de over-ons-zin, de slogan Hair Botox Queen en de reviews.
// Naam van de eigenaar is niet gevonden, daarom noemt de site geen naam.
// Of de salon WhatsApp gebruikt is niet bevestigd, daarom alleen bellen.
// Online boeken op Salonkee is niet bevestigd, daarom verwijst de site daar alleen naar voor de reviews.
export const site = {
  naam: 'Kapsalon Haar Beauty',
  slogan: 'Hair Botox Queen',
  straat: 'Leeuwenstein 8',
  postcode: '2627 AM',
  plaats: 'Delft',
  telefoon: '06 48 13 61 90',
  telefoonHref: 'tel:+31648136190',
  salonkee: 'https://salonkee.nl/salon/kapsalon-haar-beauty',
  route: 'https://www.google.com/maps/search/?api=1&query=Leeuwenstein+8+2627+AM+Delft',
  // Letterlijk van Salonkee.
  overOns: 'Wij zijn de leukste salon van de regio met ruim twintig jaar ervaring, waarbij Hair Botox op afspraak mogelijk is.',
  score: '4,7',
  reviews: 22,
  vijf: 18,
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// dagNr volgt Date.getDay() (zondag 0), zodat een klein script de dag van vandaag kan markeren.
export const tijden = [
  { dag: 'Maandag', dagNr: 1, tijd: '10.00 tot 20.00' },
  { dag: 'Dinsdag', dagNr: 2, tijd: 'gesloten' },
  { dag: 'Woensdag', dagNr: 3, tijd: '10.00 tot 20.00' },
  { dag: 'Donderdag', dagNr: 4, tijd: '10.00 tot 20.00' },
  { dag: 'Vrijdag', dagNr: 5, tijd: '10.00 tot 20.00' },
  { dag: 'Zaterdag', dagNr: 6, tijd: 'gesloten' },
  { dag: 'Zondag', dagNr: 0, tijd: 'gesloten' },
];

// De specialiteit. Prijzen zoals op Salonkee, daar staan ze voor kort haar.
export const specialiteit = [
  { naam: 'Hair Botox', haar: 'kort haar', prijs: '130' },
  { naam: 'Hair Botox magic', haar: 'kort haar', prijs: '190' },
  { naam: 'Keratinebehandeling', haar: 'kort haar', prijs: '300' },
];

// De prijslijst van Salonkee, alleen gegroepeerd. 'vanaf' staat erbij waar Salonkee het ook zegt.
export const prijzen = [
  {
    id: 'dames',
    titel: 'Dames',
    items: [
      { naam: 'Knippen', prijs: '30' },
      { naam: 'Wassen, knippen, drogen', prijs: '40', vanaf: true },
      { naam: 'Wassen, knippen, föhnen', noot: 'kort haar', prijs: '55' },
      { naam: 'Wassen en föhnen', noot: 'kort haar', prijs: '40', vanaf: true },
      { naam: 'Wassen, knippen, model föhnen', noot: 'lang haar', prijs: '80' },
      { naam: 'Wassen, model föhnen', noot: 'lang haar', prijs: '55' },
      { naam: 'Opsteken', prijs: '55', vanaf: true },
    ],
  },
  {
    id: 'kleur',
    titel: 'Kleur en vorm',
    items: [
      { naam: 'Uitgroei verven', prijs: '45', vanaf: true },
      { naam: 'Balayage', noot: 'kort haar', prijs: '180' },
      { naam: 'Coupe soleil', prijs: '180', vanaf: true },
      { naam: 'Permanent', prijs: '130', vanaf: true },
    ],
  },
  {
    id: 'heren',
    titel: 'Heren en kinderen',
    items: [
      { naam: 'Heren knippen', prijs: '23' },
      { naam: 'Heren wassen en knippen', prijs: '25' },
      { naam: 'Kinderen knippen', noot: 'tot 10 jaar', prijs: '20' },
    ],
  },
  {
    id: 'beauty',
    titel: 'Beauty',
    items: [
      { naam: 'Bovenlip epileren', prijs: '5' },
      { naam: 'Wenkbrauwen epileren', prijs: '10' },
      { naam: 'Hele gezicht epileren', prijs: '30' },
    ],
  },
];

// Letterlijk uit Salonkee-reviews. Zonder naam, want de reviewers gaven geen akkoord.
export const quotes = [
  { tekst: 'Prachtig geknipt door een erg aardige kapster', datum: '20 juli 2026' },
  { tekst: 'Blij mee! Bedankt voor de snelle en goeie service', datum: '16 april 2026' },
];

// Sfeerbeelden van Unsplash, eerder gevonden voor andere demo's (zie foto_noot in het dagbestand).
// Nooit als eigen werk, team of de salon zelf presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1580618672591-eb180b1a973f', w),
  botox: (w: number) => u('photo-1614020863825-28a0bb7e3c3c', w),
  salon: (w: number) => u('photo-1773904215697-e6c21fc27ac2', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
