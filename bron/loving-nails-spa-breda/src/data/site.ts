// Alle feiten komen uit het dagbestand van 02-12-2026 (lead loving-nails-spa-breda).
// Bron is vooral Salonkee (adres, telefoon, openingstijden, prijzen, eigen tekst, reviews),
// aangevuld met Fresha (wijk Biesdonk, manicure en pedicure voor mannen, zelfde openingstijden).
// Naam van de eigenaar en logokleuren zijn niet gevonden, daarom noemt de site geen namen.
// WhatsApp op het 06-nummer is niet bevestigd, daarom geen app-knop.
export const site = {
  naam: 'Loving Nails&Spa',
  straat: 'Moerwijk 38',
  postcode: '4826 HP',
  plaats: 'Breda',
  wijk: 'Biesdonk',
  telefoon: '06 85414457',
  telefoonHref: 'tel:+31685414457',
  boeken: 'https://salonkee.nl/salon/loving-nails-spa',
  instagram: 'https://www.instagram.com/lovingnails.spa',
  instagramNaam: '@lovingnails.spa',
  facebook: 'https://www.facebook.com/profile.php?id=100092252293734',
  route: 'https://www.google.com/maps/search/?api=1&query=Moerwijk+38+4826+HP+Breda',
  score: '4,9',
  reviews: 231,
  vijf: 210,
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// dagNr volgt Date.getDay() (zondag 0), zodat een klein script de dag van vandaag kan markeren.
export const tijden = [
  { dag: 'Maandag', dagNr: 1, tijd: '10.00 tot 18.00' },
  { dag: 'Dinsdag', dagNr: 2, tijd: '10.00 tot 18.00' },
  { dag: 'Woensdag', dagNr: 3, tijd: '10.00 tot 18.00' },
  { dag: 'Donderdag', dagNr: 4, tijd: '10.00 tot 20.00'},
  { dag: 'Vrijdag', dagNr: 5, tijd: '10.00 tot 18.00' },
  { dag: 'Zaterdag', dagNr: 6, tijd: '10.00 tot 17.00' },
  { dag: 'Zondag', dagNr: 0, tijd: 'gesloten' },
];

// Prijzen precies zoals op Salonkee, alleen gegroepeerd. "vanaf" alleen waar Salonkee dat ook zegt.
export type Regel = { naam: string; prijs: string; vanaf?: boolean; noot?: string };
export const prijzen: { id: string; titel: string; intro?: string; regels: Regel[] }[] = [
  {
    id: 'acryl',
    titel: 'Acryl',
    intro: 'Een nieuwe set is inclusief lak. Wil je ze langer dan standaard, dan komt er 5 euro bij.',
    regels: [
      { naam: 'Nieuwe set acryl', prijs: '42', vanaf: true },
      { naam: 'Opvullen', prijs: '42' },
      { naam: 'Kleurpoeder', prijs: '42', vanaf: true },
      { naam: 'Baby Boom', prijs: '42', vanaf: true },
      { naam: 'Cat Eyes', prijs: '45', vanaf: true },
      { naam: 'Glitter', prijs: '45', vanaf: true },
      { naam: 'Chrome', prijs: '47', vanaf: true },
      { naam: 'Pink & White', prijs: '48', vanaf: true },
      { naam: 'Versteviging', prijs: '42' },
    ],
  },
  {
    id: 'gellak',
    titel: 'BIAB en gellak',
    regels: [
      { naam: 'BIAB', prijs: '40' },
      { naam: 'Gellak handen', prijs: '28', vanaf: true },
      { naam: 'Gellak voeten', prijs: '28', vanaf: true },
    ],
  },
  {
    id: 'verzorging',
    titel: 'Manicure en pedicure',
    intro: 'Ook voor mannen.',
    regels: [
      { naam: 'Manicure', prijs: '25', vanaf: true },
      { naam: 'Pedicure', prijs: '38', vanaf: true },
      { naam: 'Speciale pedicure', prijs: '70', vanaf: true },
    ],
  },
  {
    id: 'extra',
    titel: 'Extra’s en herstel',
    regels: [
      { naam: 'Nail art, per nagel', prijs: '1', vanaf: true },
      { naam: 'Steentjes, per nagel', prijs: '0,50', vanaf: true },
      { naam: 'Nagel repareren', prijs: '5', vanaf: true },
      { naam: 'Nagels inkorten', prijs: '10', vanaf: true },
      { naam: 'Gellak verwijderen', prijs: '10' },
      { naam: 'Acryl verwijderen', prijs: '20', noot: '5 euro extra bij heel dik acryl' },
    ],
  },
];

// Letterlijk overgenomen uit Salonkee-reviews, met datum. Zonder naam, want de reviewers gaven geen akkoord.
export const quotes = [
  { tekst: 'Lieve dames en goed werk. Blij met dit adresje voor mijn nagels.', datum: '17 oktober 2026' },
  { tekst: 'Altijd top, vaste plek!!', datum: '28 oktober 2026' },
  { tekst: 'Zo als altijd, goed!', datum: '29 oktober 2026' },
];

// Sfeerbeelden van Unsplash. Nooit als eigen werk, team of de salon zelf presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  // "woman in red manicure and gold ring"
  hero: (w: number) => u('photo-1590736945722-bf5c39bc6513', w),
  // "A manicurist paints long artificial nails"
  acryl: (w: number) => u('photo-1753285311550-154917dab783', w),
  // "a woman's feet with red nail polish on them"
  pedicure: (w: number) => u('photo-1707725238063-0c54fb6963d1', w),
  // "Rows of colorful nail polish bottles on gold triangular shelves against a wall"
  lakken: (w: number) => u('photo-1619607146034-5a05296c8f9a', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
