// Alle feiten komen uit het dagbestand van 2-12-2026 (lead zaza-barbershop-tilburg), met als bron
// het geverifieerde Google-bedrijfsprofiel (business.google.com/v/zaza-barbershop/...).
// Daar staan naam, adres, 06, openingstijden, de eigen zin over dames en heren en 18 jaar ervaring,
// de diensten haarkleuring en baardverzorging, en 4,7 uit 361 reviews.
// Prijzen, de naam van de eigenaar, een logo en eigen foto's zijn nergens gevonden, dus die staan er niet op.
export const site = {
  naam: 'Zaza Barbershop',
  straat: 'Westermarkt',
  huisnr: '20',
  postcode: '5042 MD',
  plaats: 'Tilburg',
  wijk: 'Tilburg-West',
  mobiel: '06 51 03 78 23',
  mobielHref: 'tel:+31651037823',
  score: '4,7',
  reviews: 361,
  // Eigen omschrijving van de zaak op het Google-profiel, letterlijk.
  eigenZin: 'Voor dames en heren tegen goede prijzen. Werkervaring van meer dan 18 jaar.',
  route: 'https://www.google.com/maps/search/?api=1&query=Zaza+Barbershop+Westermarkt+20+5042+MD+Tilburg',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// Review van Samuel Kyei Y. op Google (ongeveer een maand voor 2-12-2026). Letterlijk overgenomen, in het Engels geschreven.
export const review = {
  tekst: 'They cut Afro hair super well and they are also very nice people.',
  naam: 'Samuel K.',
};

// dagNr volgt Date.getDay() (zondag 0), zodat een klein script vandaag kan markeren.
// van/tot in minuten, voor de regel "nu open" in de hero.
export const tijden = [
  { dag: 'Maandag', kort: 'ma', dagNr: 1, tijd: '9.00 tot 19.00', van: 540, tot: 1140 },
  { dag: 'Dinsdag', kort: 'di', dagNr: 2, tijd: '9.00 tot 19.00', van: 540, tot: 1140 },
  { dag: 'Woensdag', kort: 'wo', dagNr: 3, tijd: '9.00 tot 19.00', van: 540, tot: 1140 },
  { dag: 'Donderdag', kort: 'do', dagNr: 4, tijd: '9.00 tot 19.00', van: 540, tot: 1140 },
  { dag: 'Vrijdag', kort: 'vr', dagNr: 5, tijd: '9.00 tot 20.00', van: 540, tot: 1200 },
  { dag: 'Zaterdag', kort: 'za', dagNr: 6, tijd: '9.00 tot 19.00', van: 540, tot: 1140 },
  { dag: 'Zondag', kort: 'zo', dagNr: 0, tijd: '11.00 tot 18.00', van: 660, tot: 1080 },
];

// Sfeerbeelden van Unsplash. Nooit als eigen werk of als de zaak zelf presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1672642150228-3fcd5826ec26', w),
  knippen: (w: number) => u('photo-1783908688260-0c47404926f3', w),
  baard: (w: number) => u('photo-1517832606299-7ae9b720a186', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
