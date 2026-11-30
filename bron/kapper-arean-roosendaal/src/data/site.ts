// Alle feiten komen uit het dagbestand van 30-11-2026 (lead kapper-arean-roosendaal), met als bronnen
// bottin.nl (adres, 06, openingstijden, toegankelijkheid, betalen, 4,7 uit 110 stemmen met verdeling)
// en kapper.vindlokaal.eu (adres, 4,6 op Google, de omschrijving "gezellig adres").
// De openingstijden komen van bottin, de eerste bron. Vindlokaal noemt zondag 12.00 tot 18.00, bottin zondag gesloten.
// Diensten, prijzen, de naam van de eigenaar en een logo zijn nergens gevonden, dus die staan er niet op.
export const site = {
  naam: 'Kapper Arean',
  straat: 'Tussen de Markten',
  huisnr: '4',
  postcode: '4701 AS',
  plaats: 'Roosendaal',
  mobiel: '06 33 34 76 43',
  mobielHref: 'tel:+31633347643',
  score: '4,7',
  stemmen: 110,
  google: '4,6',
  route: 'https://www.google.com/maps/search/?api=1&query=Tussen+de+Markten+4+4701+AS+Roosendaal',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// Verdeling van de 110 stemmen op bottin, in procenten.
export const verdeling = [
  { sterren: 5, pct: 83 },
  { sterren: 4, pct: 10 },
  { sterren: 3, pct: 1 },
  { sterren: 2, pct: 2 },
  { sterren: 1, pct: 4 },
];

// dagNr volgt Date.getDay() (zondag 0), zodat een klein script vandaag kan markeren.
// van/tot in minuten, voor de regel "vandaag open" in de hero.
export const tijden = [
  { dag: 'Maandag', dagNr: 1, tijd: '9.30 tot 18.00', van: 570, tot: 1080 },
  { dag: 'Dinsdag', dagNr: 2, tijd: '9.30 tot 18.00', van: 570, tot: 1080 },
  { dag: 'Woensdag', dagNr: 3, tijd: '9.30 tot 18.00', van: 570, tot: 1080 },
  { dag: 'Donderdag', dagNr: 4, tijd: '9.30 tot 18.00', van: 570, tot: 1080 },
  { dag: 'Vrijdag', dagNr: 5, tijd: '10.00 tot 21.00', van: 600, tot: 1260, extra: 'lange avond' },
  { dag: 'Zaterdag', dagNr: 6, tijd: '9.30 tot 18.00', van: 570, tot: 1080 },
  { dag: 'Zondag', dagNr: 0, tijd: 'gesloten' },
];

// Sfeerbeelden van Unsplash. Nooit als eigen werk of als de zaak zelf presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1637777277435-3c44f82fd0c9', w),
  stoel: (w: number) => u('photo-1790009419892-f6f3fd516fb2', w),
  spiegels: (w: number) => u('photo-1633681926022-84c23e8cb2d6', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
