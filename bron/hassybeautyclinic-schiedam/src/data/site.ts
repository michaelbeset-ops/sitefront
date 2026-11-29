// Alle feiten komen uit het dagbestand van 29-11-2026 (lead hassybeautyclinic-schiedam) en de bronnen daarin.
// bottin.nl: adres, 06, openingstijden, 5,0 uit 20 stemmen (allemaal vijf sterren).
// Treatwell (reviewpagina's): 4,9 uit 412 reviews, de behandelingen uit het filter en de namen Hassy en Larissa.
// Prijzen en een omschrijving van de salon zijn nergens gevonden, dus die staan er niet.
// Achternamen staan er bewust niet, en niemand wordt als eigenaar genoemd (niet letterlijk bevestigd).
export const site = {
  naam: 'HassyBeautyClinic',
  straat: 'Broersvest 54A',
  postcode: '3112 DE',
  plaats: 'Schiedam',
  mobiel: '06 28 58 55 58',
  mobielHref: 'tel:+31628585558',
  score: '4,9',
  reviews: 412,
  bottinScore: '5,0',
  bottinStemmen: 20,
  // Dit adres stond letterlijk als boekknop op de Treatwell-reviewpagina.
  treatwell: 'https://www.treatwell.nl/salon/hassybeautyclinic/',
  route: 'https://www.google.com/maps/search/?api=1&query=Broersvest+54A+3112+DE+Schiedam',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// dagNr volgt Date.getDay() (zondag 0), zodat een klein script de dag van vandaag kan markeren.
export const tijden = [
  { dag: 'Maandag', dagNr: 1, tijd: '10.00 tot 18.00' },
  { dag: 'Dinsdag', dagNr: 2, tijd: '10.00 tot 18.00' },
  { dag: 'Woensdag', dagNr: 3, tijd: '10.00 tot 18.00' },
  { dag: 'Donderdag', dagNr: 4, tijd: '10.00 tot 18.00' },
  { dag: 'Vrijdag', dagNr: 5, tijd: '10.00 tot 18.00' },
  { dag: 'Zaterdag', dagNr: 6, tijd: '10.00 tot 18.00' },
  { dag: 'Zondag', dagNr: 0, tijd: 'gesloten' },
];

// Behandelingen zoals Treatwell ze bij de salon noemt. De uitleg is algemeen en waar, geen beloftes.
export const behandelingen = [
  {
    nr: '01',
    groep: 'Wenkbrauwen',
    items: ['Threaden', 'Brow lamination'],
    tekst: 'Bij threaden gaan de haartjes eruit met een gedraaide katoenen draad. Zo krijg je een strakke lijn. Met brow lamination zet je de haartjes in model, zodat ze netjes dezelfde kant op liggen.',
  },
  {
    nr: '02',
    groep: 'Wimpers',
    items: ['Wimperextensions'],
    tekst: 'Losse wimpers die een voor een op je eigen wimpers worden gezet.',
  },
  {
    nr: '03',
    groep: 'Nagels',
    items: ['Builder gel manicure', 'Gellak manicure', 'French nails'],
    tekst: 'Builder gel geeft je eigen nagel een stevige laag. Gellak is kleur die hard wordt onder een lamp. French is de klassieke witte rand.',
  },
  {
    nr: '04',
    groep: 'Gezicht',
    items: ['Klassieke gezichtsbehandeling'],
    tekst: 'Een behandeling voor je huid, met reinigen en verzorgen.',
  },
  {
    nr: '05',
    groep: 'Ontharen',
    items: ['Laserontharing'],
    tekst: 'Haartjes langdurig weg met laser. Klanten schrijven dat ze zich er op hun gemak voelden en resultaat zagen.',
  },
  {
    nr: '06',
    groep: 'Permanente make-up',
    items: ['Permanente make-up', 'Semi-permanente make-up'],
    tekst: 'Kleur die in de huid wordt gezet. Semi-permanent vervaagt na verloop van tijd, permanent blijft langer zitten.',
  },
];

// Sfeerbeelden van Unsplash. Nooit als eigen werk of als de salon zelf presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1790244342917-b08f24662dde', w),
  nagels: (w: number) => u('photo-1610992015762-45dca7fa3a85', w),
  french: (w: number) => u('photo-1772322586754-34c9e6f5be6f', w),
  wimpers: (w: number) => u('photo-1589710751893-f9a6770ad71b', w),
  salon: (w: number) => u('photo-1792792747504-35e67572f529', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
