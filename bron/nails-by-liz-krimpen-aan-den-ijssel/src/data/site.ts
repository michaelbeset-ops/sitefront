// Alle feiten komen uit het dagbestand van 02-12-2026 (lead nails-by-liz-krimpen-aan-den-ijssel).
// Hoofdbron is de Salonkee-pagina van Nails by Liz. Geen WhatsApp-knop, want niet bevestigd
// dat het 06-nummer op WhatsApp zit. Online boeken gaat naar Salonkee.
export const site = {
  naam: 'Nails by Liz',
  eigenaar: 'Liz',
  straat: 'Kortlandstraat 2b',
  postcode: '2922 XE',
  plaats: 'Krimpen aan den IJssel',
  mobiel: '06 10111903',
  mobielHref: 'tel:+31610111903',
  boeken: 'https://salonkee.nl/salon/nails-by-liz?search=nagel-studio',
  salonkee: 'https://salonkee.nl/salon/nails-by-liz?search=nagel-studio',
  facebook: 'https://www.facebook.com/hairandnailsbyliz',
  instagram: 'https://www.instagram.com/nails_by_liz._krimpen',
  route: 'https://www.google.com/maps/search/?api=1&query=Kortlandstraat+2b+2922+XE+Krimpen+aan+den+IJssel',
  cijfer: '4,9',
  reviews: 39,
  vijfSterren: 38,
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// Letterlijk de tekst die Liz zelf op Salonkee zette.
export const belofte = 'Voor mooie verzorgde nagels en een heerlijk verwenmoment met respect en in wederzijds vertrouwen.';

type Item = { naam: string; prijs: string; noot?: string };
type Groep = { id: string; groep: string; items: Item[] };

// Prijzen zoals op Salonkee. Geen duur, die staat niet in de bron.
export const prijzen: Groep[] = [
  {
    id: 'handen',
    groep: 'Gellak, BIAB en Firm Flux',
    items: [
      { naam: 'Gellak', prijs: '43,50' },
      { naam: 'Extra verstevigingslaag', prijs: '5,00' },
      { naam: 'BIAB met kleur', prijs: '57,50' },
      { naam: 'BIAB naturel', prijs: '55,00' },
      { naam: 'Firm Flux gel met kleur', prijs: '58,50' },
      { naam: 'Firm Flux naturel', prijs: '54,50' },
      { naam: 'Controle gel met gellak', prijs: '58,50' },
      { naam: 'Controle naturel', prijs: '55,00' },
      { naam: 'Verlengen met gellak', prijs: '59,50' },
      { naam: 'Verlengen naturel', prijs: '57,50' },
    ],
  },
  {
    id: 'nailart',
    groep: 'Nail art',
    items: [
      { naam: 'Cat-eye of silky', prijs: '4,50' },
      { naam: '2 nagels glitter of een andere kleur', prijs: '4,50' },
      { naam: 'Nail art tot 4 nagels', prijs: '6,00' },
      { naam: 'Meerdere kleuren, maximaal 5', prijs: '5,00' },
      { naam: 'Nail art op alle nagels', prijs: '9,95' },
      { naam: 'Glazed donut', prijs: '7,50' },
    ],
  },
  {
    id: 'pedicure',
    groep: 'Pedicure',
    items: [
      { naam: 'Gellak op de teennagels', noot: 'inclusief knippen en vijlen', prijs: '42,50' },
      { naam: 'Cosmetische spa-pedicure met gellak', prijs: '69,95' },
      { naam: 'Mini pedicure', prijs: '29,50' },
      { naam: 'Eelt verwijderen', prijs: '15,00' },
      { naam: 'Teennagel verlengen of herstellen', noot: 'per nagel', prijs: '5,00' },
      { naam: 'Gellak van elders verwijderen', prijs: '19,50' },
    ],
  },
  {
    id: 'manicure',
    groep: 'Manicure',
    items: [
      { naam: 'Mini manicure', prijs: '29,50' },
      { naam: 'Volledige manicure, all-in', prijs: '45,00' },
    ],
  },
  {
    id: 'verwijderen',
    groep: 'Verwijderen',
    items: [
      { naam: 'Gellak of BIAB', prijs: '29,50' },
      { naam: 'Werk van een andere salon', prijs: '9,50' },
      { naam: 'Hard gel', prijs: '35,00' },
      { naam: 'Verwijderen voor een pauze', prijs: '35,00' },
    ],
  },
  {
    id: 'reparatie',
    groep: 'Reparatie',
    items: [
      { naam: 'Binnen 1 week', prijs: 'gratis' },
      { naam: '1 tot 2 weken', prijs: '5,00' },
      { naam: '2 tot 3 weken', prijs: '9,50' },
      { naam: 'Gebroken of zwakke nagel verstevigen', prijs: '7,50' },
    ],
  },
];

export const ibx: Item[] = [
  { naam: 'IBX start, zonder product', prijs: '34,50' },
  { naam: 'IBX start, met product', prijs: '44,50' },
  { naam: 'IBX Next', prijs: '34,50' },
  { naam: 'IBX Next met versteviging, naturel', prijs: '70,00' },
  { naam: 'IBX Next met versteviging, met kleur', prijs: '75,00' },
];

export const tijden = [
  { dag: 'Maandag', tijd: 'Gesloten' },
  { dag: 'Dinsdag', tijd: '08.00 tot 18.00' },
  { dag: 'Woensdag', tijd: '08.00 tot 22.00' },
  { dag: 'Donderdag', tijd: 'Gesloten' },
  { dag: 'Vrijdag', tijd: '08.00 tot 18.00' },
  { dag: 'Zaterdag', tijd: '08.00 tot 13.00' },
  { dag: 'Zondag', tijd: 'Gesloten' },
];

// Wat klanten op Salonkee schreven, in eigen woorden samengevat. Geen letterlijke citaten
// zonder akkoord van de klant.
export const reviews = [
  { naam: 'Elly', datum: 'oktober 2026', tekst: 'voelde zich bij haar eerste bezoek meteen op haar gemak, was blij met het resultaat en plande direct twee nieuwe afspraken.' },
  { naam: 'Ginny', datum: 'september 2026', tekst: 'is blij met het herstel van haar nagels en noemt de sfeer gezellig.' },
  { naam: 'Linda', datum: 'september 2026', tekst: 'is erg blij met haar nagels.' },
];

// Sfeerbeelden van Unsplash. Nooit als eigen werk van Liz presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1772322586785-3a34772cbc61', w),
  werkplek: (w: number) => u('photo-1775500835259-d3b3f6d6e2f2', w),
  lak: (w: number) => u('photo-1599948128020-9a44505b0d1b', w),
  herstel: (w: number) => u('photo-1610992015732-2449b76344bc', w),
  bruid: (w: number) => u('photo-1762373349045-c2decd4ec3f3', w),
};

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
