// Alle feiten komen uit het dagbestand van 03-12-2026 (lead roselyns-nails-beauty-capelle-aan-den-ijssel).
// Enige bron is de Salonkee-pagina van Roselyn's Nails & Beauty. Geen WhatsApp-knop, want nergens
// bevestigd dat het 06-nummer op WhatsApp zit. De naam van de eigenaar staat niet los in de bron,
// daarom spreekt de site over "de salon" en niet over een persoon.
export const site = {
  naam: "Roselyn's Nails & Beauty",
  kort: "Roselyn's",
  slogan: 'Certified nail tech',
  straat: 'Meerkoetstraat 8',
  postcode: '2903 EP',
  plaats: 'Capelle aan den IJssel',
  mobiel: '06 84496528',
  mobielHref: 'tel:+31684496528',
  boeken: 'https://salonkee.nl/salon/roselyns-nails-beauty',
  instagram: 'https://www.instagram.com/roselynnailsbeauty',
  instagramNaam: '@roselynnailsbeauty',
  tiktok: 'https://www.tiktok.com/@roselynnailsbeauty',
  route: 'https://www.google.com/maps/search/?api=1&query=Meerkoetstraat+8+2903+EP+Capelle+aan+den+IJssel',
  cijfer: '5,0',
  reviews: 17,
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// De drie lengtes zoals Salonkee ze noemt. `nagel` is de hoogte van het getekende nageltje,
// zodat je het verschil in lengte ziet in plaats van alleen leest.
export const lengtes = [
  { id: 'kort', naam: 'Kort', mani: '55', combi: '110', nagel: 46 },
  { id: 'midden', naam: 'Kort tot middellang', mani: '60', combi: '115', nagel: 66 },
  { id: 'lang', naam: 'Middellang tot lang', mani: '65', combi: '120', nagel: 90 },
];

type Item = { naam: string; prijs: string; vanaf?: boolean };

export const pedicure: Item[] = [
  { naam: 'Acryl op de tenen', prijs: '50', vanaf: true },
  { naam: 'Soak off inclusief gellak op de tenen', prijs: '55' },
  { naam: 'Soak off', prijs: '15' },
];

export const losse: Item[] = [{ naam: 'Soak off bij een manicure', prijs: '5', vanaf: true }];

export const tijden = [
  { dag: 'Maandag', tijd: '10.00 tot 18.00' },
  { dag: 'Dinsdag', tijd: '10.00 tot 18.00' },
  { dag: 'Woensdag', tijd: '10.00 tot 18.00' },
  { dag: 'Donderdag', tijd: '10.00 tot 18.00' },
  { dag: 'Vrijdag', tijd: '10.00 tot 18.00' },
  { dag: 'Zaterdag', tijd: '10.00 tot 14.00' },
  { dag: 'Zondag', tijd: 'Gesloten' },
];

// Reviews van Salonkee. Alleen korte stukjes die de klant zelf schreef, de rest in eigen woorden.
export const reviews = [
  { naam: 'Janivien', datum: '23 oktober 2026', citaat: 'In love with my Nails' },
  { naam: 'Nuralia', datum: '26 augustus 2026', tekst: 'komt al vier maanden vast, vanwege de eindresultaten en de professionele, vriendelijke service.' },
  { naam: 'Amira', datum: '8 juli 2026', citaat: 'Perfect like always' },
  { naam: 'Jordaily', datum: '17 juni 2026', citaat: 'Top service en kwaliteit' },
];

// De huisregels van de salon op Salonkee, in gewone woorden.
export const regels = [
  { kop: 'Plekken via Instagram', tekst: 'Elke maand staat de beschikbaarheid in de Instagram-stories.' },
  { kop: 'Aanbetaling vooraf', tekst: 'Je betaalt vooraf een aanbetaling. Die krijg je niet terug.' },
  { kop: 'Alleen eigen werk', tekst: 'Werk van een andere styliste wordt niet opgevuld.' },
  { kop: 'Buiten de beschikbaarheid', tekst: 'Een afspraak buiten de gedeelde plekken kost 20 euro extra.' },
  { kop: 'Annuleren', tekst: 'Minstens 24 uur van tevoren. Later annuleren kost 15 euro.' },
  { kop: 'Te laat', tekst: 'Ben je te laat, dan zit er 10 minuten speling in.' },
];

// Sfeerbeelden van Unsplash, eerder via Unsplash gevonden voor andere demo's (zie foto_noot).
// Nooit als eigen werk van de salon presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1753285311550-154917dab783', w),
  reviews: (w: number) => u('photo-1604654894610-df63bc536371', w),
  tenen: (w: number) => u('photo-1707725238063-0c54fb6963d1', w),
  salon: (w: number) => u('photo-1632345031435-8727f6897d53', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
