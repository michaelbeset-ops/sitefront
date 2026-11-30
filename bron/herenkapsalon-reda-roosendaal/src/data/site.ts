// Alle feiten komen uit het dagbestand van 30-11-2026 (lead herenkapsalon-reda-roosendaal),
// met als bronnen kapper.vindlokaal.eu (adres met 58a, 06, richt zich op mannen, 4,7 op Google,
// "gezellig adres waar klanten graag terugkomen") en barberhead.com (openingstijden, 4,7 uit 31 reviews).
// Diensten, prijzen, eigenaar en logo zijn nergens gevonden. WhatsApp op het 06 is niet bevestigd, daarom geen app-knop.
// Daarom staat er geen dienstenlijst,
// geen prijs en geen naam van een kapper op deze site.
export const site = {
  naam: 'Herenkapsalon Reda',
  straat: 'Molenstraat 58a',
  postcode: '4701 JT',
  plaats: 'Roosendaal',
  mobiel: '06 13 09 67 26',
  mobielHref: 'tel:+31613096726',
  score: '4,7',
  reviews: 31,
  barberhead: 'https://barberhead.com/roosendaal/herenkapsalon-reda',
  vindlokaal: 'https://kapper.vindlokaal.eu/kapper/roosendaal/herenkapsalon-reda/',
  route: 'https://www.google.com/maps/search/?api=1&query=Molenstraat+58a+4701+JT+Roosendaal',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// dagNr volgt Date.getDay() (zondag 0), zodat een klein script de dag van vandaag kan markeren.
export const tijden = [
  { dag: 'Maandag', kort: 'ma', dagNr: 1, tijd: '9.00 tot 18.00' },
  { dag: 'Dinsdag', kort: 'di', dagNr: 2, tijd: '9.00 tot 18.00' },
  { dag: 'Woensdag', kort: 'wo', dagNr: 3, tijd: '9.00 tot 18.00' },
  { dag: 'Donderdag', kort: 'do', dagNr: 4, tijd: '9.00 tot 18.00' },
  { dag: 'Vrijdag', kort: 'vr', dagNr: 5, tijd: '9.00 tot 18.00' },
  { dag: 'Zaterdag', kort: 'za', dagNr: 6, tijd: '9.00 tot 17.00' },
  { dag: 'Zondag', kort: 'zo', dagNr: 0, tijd: 'gesloten' },
];

// Sfeerbeelden van Unsplash. Nooit als eigen werk of als de zaak zelf presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1576168056582-0a851a87ab8e', w),
  gereedschap: (w: number) => u('photo-1621607505833-616916c46a25', w),
  schaar: (w: number) => u('photo-1621607512022-6aecc4fed814', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
