// Alle feiten komen uit het dagbestand van 07-12-2026 (lead beautycolour-leerdam).
// Bronnen: beautycolourleerdam.nl (aanbod, adres, telefoon, mail, recensies, boek),
// hetkontakt.nl (2019, ervaring, duizenden analyses, citaten over het boek) en vrouwenvannu.nl (lezing 28-10-2026).
// Er staan nergens prijzen voor behandelingen en geen openingstijden, daarom noemt deze site die ook niet.
// WhatsApp op het 06-nummer is niet bevestigd, daarom alleen bellen en mailen.
export const site = {
  naam: 'Beauty Colour',
  eigenaar: 'Marjolein van der Velden-Develing',
  voornaam: 'Marjolein',
  straat: 'Boeylaan 1',
  postcode: '4143 BX',
  plaats: 'Leerdam',
  telefoon: '06 27 24 51 60',
  telefoonHref: 'tel:+31627245160',
  mail: 'info@beautycolourleerdam.nl',
  mailHref: 'mailto:info@beautycolourleerdam.nl',
  mailMarjolein: 'marjolein@beautycolourleerdam.nl',
  route: 'https://www.google.com/maps/search/?api=1&query=Boeylaan+1+4143+BX+Leerdam',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// De vier kleurtypes uit haar methode. Warm en koel komen uit de bron.
// De kleurvlakken zijn alleen een beeld van warm en koel, geen advies van Marjolein.
export const seizoenen = [
  { naam: 'Lente', soort: 'warm', vlak: 'bg-lente', tekst: 'text-mos' },
  { naam: 'Zomer', soort: 'koel', vlak: 'bg-zomer', tekst: 'text-mos' },
  { naam: 'Herfst', soort: 'warm', vlak: 'bg-herfst', tekst: 'text-wit' },
  { naam: 'Winter', soort: 'koel', vlak: 'bg-winter', tekst: 'text-wit' },
];

// Het aanbod zoals het in het menu van de huidige site staat, alleen gegroepeerd.
export const aanbod = [
  {
    id: 'kleur-en-stijl',
    titel: 'Kleur en stijl',
    items: [
      { naam: 'Kleurenanalyse', uitleg: 'Welk van de vier kleurtypes ben jij, en welke kleuren horen daarbij.' },
      { naam: 'Kledingadvies', uitleg: 'Advies over stijl en model, zodat je kleding beter bij je past.' },
      { naam: 'Karakteranalyse', uitleg: 'Je kleurtype gekoppeld aan je karakter.' },
      { naam: 'Make-up cursussen', uitleg: 'Zelf leren opmaken, in een cursus van een visagist.' },
    ],
  },
  {
    id: 'salon',
    titel: 'Schoonheids\u00ADsalon',
    items: [
      { naam: 'Gezichtsbehandelingen' },
      { naam: 'Massage' },
      { naam: 'Acnebehandeling' },
      { naam: 'Harsen' },
      { naam: 'Manicure' },
      { naam: 'Make-up' },
    ],
  },
  {
    id: 'samen',
    titel: 'Samen',
    items: [
      { naam: 'K3 Workshop', uitleg: 'Kleur, kleding en karakter in een groep van 6 tot 12 personen.' },
      { naam: 'Vriendinnendag', uitleg: 'Een dag met een groep, voor een bruid of een jarige.' },
      { naam: 'Lezingen', uitleg: 'In de regio, zoals op 28 oktober 2026 bij Vrouwen van Nu in Numansdorp.' },
    ],
  },
];

// Letterlijk overgenomen van de recensiepagina van de huidige site. Zonder namen, want die gaven geen akkoord voor deze site.
export const recensies = [
  { tekst: 'Het resultaat was verbluffend.', over: 'Over de make-upcursus' },
  { tekst: 'Het meest waardevolle cadeau dat je jezelf kunt geven.', over: 'Over de kleur- en stijlanalyse' },
  { tekst: 'Een aanrader voor iedereen die er goed uit wil zien en daardoor meer zelfvertrouwen krijgt.', over: 'Uit de recensies' },
];

// Sfeerbeelden van Unsplash. Nooit als eigen werk, eigen salon of klanten van Marjolein presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1781888699751-15f2b304693c', w),
  kleding: (w: number) => u('photo-1573612664822-d7d347da7b80', w),
  salon: (w: number) => u('photo-1761718209835-c8586b7dcac0', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
