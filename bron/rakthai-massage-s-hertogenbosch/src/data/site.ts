// Alle feiten komen uit het dagbestand van 29-11-2026 (lead rakthai-massage-s-hertogenbosch),
// met als bron de Salonkee-pagina van de salon. Wat daar niet staat, staat hier ook niet.
// Er is geen logo gevonden, dus kleuren en beeldmerk zijn een voorstel.
export const site = {
  naam: 'RakThai Massage',
  eigenaar: 'Nok',
  straat: 'Van Veldekekade 9',
  postcode: '5216 KS',
  plaats: "'s-Hertogenbosch",
  mobiel: '06 27 36 17 09',
  mobielHref: 'tel:+31627361709',
  boeken: 'https://salonkee.nl/salon/rakthai-massage',
  route: 'https://www.google.com/maps/search/?api=1&query=Van+Veldekekade+9+5216+KS+%27s-Hertogenbosch',
  score: '4,6',
  reviews: 62,
  vijfSterren: 52,
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// De speciale behandelingen bij klachten, zoals Salonkee ze noemt. Bedragen in euro.
// vanaf = true waar Salonkee 'vanaf' zegt.
export type Regel = { naam: string; prijs: string; vanaf?: boolean; noot?: string };
export const klachten: Regel[] = [
  { naam: 'Migrainebehandeling', prijs: '40', vanaf: true },
  { naam: 'Ischiasbehandeling', prijs: '65' },
  { naam: 'RSI', prijs: '40', vanaf: true },
  { naam: 'Triggerpointmassage', prijs: '40', vanaf: true },
  { naam: 'Stand-up Spine', prijs: '70', vanaf: true },
  { naam: 'Sportmassage', prijs: '45', vanaf: true },
];

// Volledige prijslijst van Salonkee, in groepen gezet zodat je sneller vindt wat je zoekt.
// De duur per massage staat niet op Salonkee, dus ook niet hier.
export const prijzen: { groep: string; uitleg: string; regels: Regel[] }[] = [
  {
    groep: 'Thais',
    uitleg: 'De klassieke Thaise massages, van hoofd tot voet.',
    regels: [
      { naam: 'Traditionele Thaise lichaamsmassage', prijs: '65', vanaf: true },
      { naam: 'Thaise hoofd-, nek- en schoudermassage', prijs: '40', vanaf: true },
      { naam: 'Thaise voetreflexmassage', prijs: '40', vanaf: true },
      { naam: 'Thaise handmassage', prijs: '40' },
      { naam: 'Combinatie Thai en olie', prijs: '40', vanaf: true },
    ],
  },
  {
    groep: 'Ontspannen',
    uitleg: 'Warmte, olie en kruiden. En massages voor als je zwanger bent of met z’n tweeën komt.',
    regels: [
      { naam: 'Ontspanningsmassage', prijs: '40', vanaf: true },
      { naam: 'Hotstonemassage', prijs: '79' },
      { naam: 'Kruidenstempelmassage', prijs: '79' },
      { naam: 'Zwangerschapsmassage', prijs: '65', vanaf: true },
      { naam: 'Duomassage', prijs: '130', vanaf: true, noot: 'Bel eerst even of er plek is' },
    ],
  },
  {
    groep: 'Bij klachten',
    uitleg: 'Voor hoofdpijn, rugklachten, ischias, RSI en spieren die vastzitten.',
    regels: klachten,
  },
];

// Salonkee noemt dinsdag tot 22.00, de andere dagen tot 21.00.
export const tijden = [
  { dag: 'Maandag', kort: 'ma', tijd: '10.00 tot 21.00' },
  { dag: 'Dinsdag', kort: 'di', tijd: '10.00 tot 22.00' },
  { dag: 'Woensdag', kort: 'wo', tijd: '10.00 tot 21.00' },
  { dag: 'Donderdag', kort: 'do', tijd: '10.00 tot 21.00' },
  { dag: 'Vrijdag', kort: 'vr', tijd: '10.00 tot 21.00' },
  { dag: 'Zaterdag', kort: 'za', tijd: '10.00 tot 21.00' },
  { dag: 'Zondag', kort: 'zo', tijd: '10.00 tot 21.00' },
];

// Recente reviews op Salonkee, in eigen woorden naverteld en zonder naam.
// Letterlijke citaten met naam pas na akkoord van de schrijver.
export const verhalen = [
  { datum: '14 oktober 2026', waarvoor: 'Hoofdpijn', tekst: 'Kwam voor hoofdpijn. De ervaren, krachtige handen van de masseuse gaven direct verlichting.' },
  { datum: '28 augustus 2026', waarvoor: 'Rug', tekst: 'Een intense massage die echt geholpen heeft. De rug voelt een stuk beter, een aanrader.' },
];
export const kort = [
  { datum: '31 oktober 2026', tekst: 'Helemaal top, schreef iemand na de massage.' },
  { datum: '1 september 2026', tekst: 'Een ander vond het fantastisch.' },
  { datum: '27 augustus 2026', tekst: 'Kwam al meerdere keren en is steeds tevreden.' },
];

// Sfeerbeelden van Unsplash. Nooit als eigen werk of eigen ruimte van RakThai Massage presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1775133262667-316bd4d9e5b5', w),
  hand: (w: number) => u('photo-1611073615830-9f76902c10fe', w),
  stenen: (w: number) => u('photo-1696841212541-449ca29397cc', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
