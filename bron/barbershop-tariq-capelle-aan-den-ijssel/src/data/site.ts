// Alle feiten komen uit het dagbestand van 29-11-2026 (lead barbershop-tariq-capelle-aan-den-ijssel),
// met als bronnen bottin.nl (adres, 06, openingstijden, toegankelijkheid, 4,9 uit 60 stemmen),
// oozo.nl (KvK, eenmanszaak met 1 persoon, gestart 15-02-2016, wijk Schollevaar Zuid) en Fresha ("Call to book").
// Diensten en prijzen zijn nergens gevonden. Daarom staan hier algemene barbierdiensten zonder prijs,
// en geen naam van de eigenaar (Tariq is de naam van de zaak, niet bevestigd als naam van de barbier).
export const site = {
  naam: 'Barbershop Tariq',
  straat: 'Reidans 66',
  postcode: '2907 TD',
  plaats: 'Capelle aan den IJssel',
  wijk: 'Schollevaar Zuid',
  mobiel: '06 59 60 09 08',
  mobielHref: 'tel:+31659600908',
  kvk: '65310292',
  sinds: 'februari 2016',
  score: '4,9',
  stemmen: 60,
  facebook: 'https://www.facebook.com/p/Barbershop-Tariq-100063489253462/',
  route: 'https://www.google.com/maps/search/?api=1&query=Reidans+66+2907+TD+Capelle+aan+den+IJssel',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// dagNr volgt Date.getDay() (zondag 0), zodat een klein script de dag van vandaag kan markeren.
export const tijden = [
  { dag: 'Maandag', dagNr: 1, tijd: 'gesloten' },
  { dag: 'Dinsdag', dagNr: 2, tijd: '09.30 tot 19.00' },
  { dag: 'Woensdag', dagNr: 3, tijd: '09.30 tot 19.00' },
  { dag: 'Donderdag', dagNr: 4, tijd: '09.30 tot 19.00' },
  { dag: 'Vrijdag', dagNr: 5, tijd: '09.30 tot 21.00', extra: 'lange avond' },
  { dag: 'Zaterdag', dagNr: 6, tijd: '09.30 tot 18.00' },
  { dag: 'Zondag', dagNr: 0, tijd: 'gesloten' },
];

export const diensten = [
  { nr: '01', naam: 'Knippen', tekst: 'Kort of wat langer, met tondeuse en schaar. Zeg hoe je het wilt hebben.' },
  { nr: '02', naam: 'Fade', tekst: 'Strak oplopend aan de zijkant en achter, zo laag of hoog als jij wilt.' },
  { nr: '03', naam: 'Baard', tekst: 'Je baard bijwerken en in model brengen, met scherpe lijnen.' },
];

// Sfeerbeelden van Unsplash. Nooit als eigen werk of als de zaak zelf presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1585747860715-2ba37e788b70', w),
  knippen: (w: number) => u('photo-1634480257305-7f4ca3582e6a', w),
  schaar: (w: number) => u('photo-1657105052497-f996284ffff8', w),
  baard: (w: number) => u('photo-1494873446894-adbfecfc407a', w),
  zaak: (w: number) => u('photo-1675599193990-33d71150902b', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
