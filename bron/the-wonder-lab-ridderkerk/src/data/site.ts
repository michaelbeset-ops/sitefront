// Alle feiten komen uit het dagbestand van 09-12-2026 (lead the-wonder-lab-ridderkerk).
// Bron is het Salonkee-profiel (https://salonkee.nl/salon/the-wonder-lab?search=eyebrows-and-makeup),
// 'Since 2017' en 'by Christy' komen uit de titel van het Instagram-profiel.
export const site = {
  naam: 'The Wonder Lab',
  eigenaar: 'Christy Caruso',
  voornaam: 'Christy',
  straat: 'Jasmijnstraat 59',
  postcode: '2982 CL',
  plaats: 'Ridderkerk',
  mobiel: '06 18360074',
  mobielHref: 'tel:+31618360074',
  whatsapp: 'https://wa.me/31618360074',
  boeken: 'https://salonkee.nl/salon/the-wonder-lab',
  instagram: 'https://www.instagram.com/thewonderlabc/',
  facebook: 'https://www.facebook.com/thewonderlabc/',
  route: 'https://www.google.com/maps/search/?api=1&query=Jasmijnstraat+59+2982+CL+Ridderkerk',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

export const tijden = [
  { dag: 'Maandag', tijd: '10.00 tot 21.30' },
  { dag: 'Dinsdag', tijd: '9.00 tot 13.30' },
  { dag: 'Woensdag', tijd: '9.00 tot 16.00' },
  { dag: 'Donderdag', tijd: '9.00 tot 13.30' },
  { dag: 'Vrijdag', tijd: '10.00 tot 17.00' },
  { dag: 'Zaterdag', tijd: '9.00 tot 13.00' },
  { dag: 'Zondag', tijd: 'Gesloten' },
];

// Letterlijke citaten uit de nieuwste reviews op Salonkee, met datum zoals in het dagbestand.
export const reviews = [
  { naam: 'Kirsten', datum: '12 oktober 2026', over: 'Henna brows', tekst: 'Ik voelde me meteen welkom en op mijn gemak.' },
  { naam: 'Raicheline', datum: '9 oktober 2026', over: '', tekst: 'Best of the best!' },
  { naam: 'Merline', datum: '6 oktober 2026', over: '', tekst: 'Zoals gewoonlijk weer hartelijk ontvangen en mijn wenkies zien er weer top uit!' },
  { naam: 'Naishelline', datum: '26 september 2026', over: '', tekst: 'Super fijne salon!' },
];

// Prijzen zoals op Salonkee. Daar staat geen duur bij, dus hier ook niet.
export const prijzen = [
  {
    id: 'brows',
    groep: 'Wenkbrauwen',
    intro: 'Van een keer netjes epileren tot henna en lamination.',
    items: [
      { naam: 'Epileren', prijs: '€ 20' },
      { naam: 'Epileren tieners t/m 14 jaar', prijs: '€ 15' },
      { naam: 'Epileren mannen', prijs: '€ 15' },
      { naam: 'Henna Brows', prijs: '€ 40' },
      { naam: 'Brow Lamination incl. shaping', prijs: '€ 50' },
      { naam: 'Brow Lamination incl. shaping en verven', prijs: '€ 70' },
    ],
    ook: 'Ook Hybrid Brows en Brow Shaping. Vraag Christy naar de prijs.',
  },
  {
    id: 'pmu',
    groep: 'Permanente make-up',
    intro: 'Powderbrows en Lip Blushing, ook als cover-up van oude PMU.',
    items: [
      { naam: 'Powderbrows', extra: 'exclusief touch-up', prijs: '€ 300' },
      { naam: 'Touch-up', prijs: 'vanaf € 80' },
      { naam: 'Kleine correctie of aanpassing kleur', extra: '6 tot 8 weken', prijs: '€ 50' },
      { naam: 'Cover-up Powderbrows', extra: 'exclusief touch-up', prijs: '€ 350' },
      { naam: 'Cover-up touch-up', prijs: '€ 200' },
      { naam: 'Lip Blushing', extra: 'exclusief touch-up', prijs: '€ 325' },
      { naam: 'Epileren PMU', prijs: '€ 15' },
    ],
    ook: '',
  },
  {
    id: 'laser',
    groep: 'Laser',
    intro: 'Oude PMU of een tattoo weghalen, en Carbon Laser Peel.',
    items: [
      { naam: 'Intake PMU- of tattoo laser', prijs: 'Gratis' },
      { naam: 'PMU verwijderen', prijs: '€ 50' },
    ],
    ook: 'Ook tatoeage laseren en Carbon Laser Peel. Vraag Christy naar de prijs.',
  },
];

// Sfeerbeelden van Unsplash (adressen uit de zoekpagina's brows, eyebrow-threading en beauty-salon).
// Nooit als eigen werk van The Wonder Lab presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1519415387722-a1c3bbef716c', w),
  oog: (w: number) => u('photo-1516220362602-dba5272034e7', w),
  makeup: (w: number) => u('photo-1773688189414-7637b9b138e1', w),
  huid: (w: number) => u('photo-1616394584738-fc6e612e71b9', w),
};

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
