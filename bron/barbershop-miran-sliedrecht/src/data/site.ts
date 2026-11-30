// Alle feiten komen uit het dagbestand van 30-11-2026 (lead barbershop-miran-sliedrecht).
// Bronnen: knipklok.nl (behandelingen, prijzen, tijden, reviews, online boeken), bottin.nl (adres, 06,
// tijden, 4,7 uit 50+ stemmen, toegankelijkheid, betalen) en stagemarkt.nl (erkenningen SBB).
// Geen naam van de eigenaar, die is niet zeker. Miran, Ali en Massoud worden alleen genoemd als namen uit reviews.
export const site = {
  naam: 'Barbershop Miran',
  straat: 'Kerkbuurt 132',
  huisnummer: '132',
  postcode: '3361 BL',
  plaats: 'Sliedrecht',
  mobiel: '06 87 71 66 72',
  mobielHref: 'tel:+31687716672',
  boeken: 'https://knipklok.nl/shops/barbershop-miran-sliedrecht',
  route: 'https://www.google.com/maps/search/?api=1&query=Kerkbuurt+132+3361+BL+Sliedrecht',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// dagNr volgt Date.getDay() (zondag 0), zodat een klein script de dag van vandaag kan markeren.
// Bottin en knipklok geven dezelfde tijden.
export const tijden = [
  { dag: 'Maandag', dagNr: 1, tijd: '11.00 tot 18.30' },
  { dag: 'Dinsdag', dagNr: 2, tijd: '09.00 tot 18.30' },
  { dag: 'Woensdag', dagNr: 3, tijd: '09.00 tot 18.30' },
  { dag: 'Donderdag', dagNr: 4, tijd: '09.00 tot 21.00', extra: 'koopavond' },
  { dag: 'Vrijdag', dagNr: 5, tijd: '09.00 tot 18.30' },
  { dag: 'Zaterdag', dagNr: 6, tijd: '09.00 tot 17.30' },
  { dag: 'Zondag', dagNr: 0, tijd: 'gesloten' },
];

// Precies de behandelingen en prijzen van knipklok.nl, alleen in groepen gezet zodat het leest als een prijsbord.
export const prijzen = [
  {
    groep: 'Knippen',
    regels: [
      { naam: 'Heren haar knippen', duur: 30, prijs: 25 },
      { naam: 'Kinderen knippen', noot: 't/m 10 jaar', duur: 30, prijs: 23 },
      { naam: 'Dames haar knippen', duur: 30, prijs: 30 },
    ],
  },
  {
    groep: 'Haar en baard',
    regels: [
      { naam: 'Haar knippen en baard lijnen', duur: 30, prijs: 30 },
      { naam: 'Haar knippen en baard scheren of stylen', duur: 45, prijs: 38 },
      { naam: 'Baard scheren, bijwerken of stylen', duur: 15, prijs: 20 },
    ],
  },
  {
    groep: 'Gezicht',
    regels: [
      { naam: 'Wenkbrauwen epileren met touw', duur: 15, prijs: 15 },
      { naam: 'Hele gezicht epileren met touw', duur: 30, prijs: 23 },
      { naam: 'Harsen hele gezicht', duur: 15, prijs: 15 },
    ],
  },
];

// Sfeerbeelden van Unsplash. Nooit als eigen werk of als de zaak zelf presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1781455793310-8427c96454c7', w),
  gereedschap: (w: number) => u('photo-1621605815971-fbc98d665033', w),
  baard: (w: number) => u('photo-1599011176306-4a96f1516d4d', w),
  koffie: (w: number) => u('photo-1771736385651-c071580a9d78', w),
  knippen: (w: number) => u('photo-1647140655214-e4a2d914971f', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
