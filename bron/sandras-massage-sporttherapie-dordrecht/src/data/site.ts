// Alle feiten komen uit het dagbestand van 04-12-2026 (lead sandras-massage-sporttherapie-dordrecht),
// met als bronnen de eigen site massagesporttherapiesandra.nl, het BMS-register (masseurs en sportmasseurs Dordrecht)
// en natuurlijkemassage.nl. Wat daar niet staat, staat hier ook niet. Er is geen logo gezien, dus kleuren en
// beeldmerk zijn een voorstel. Huisnummer en postcode volgens het BMS-register (de eigen site schrijft Wittestein).
export const site = {
  naam: "Sandra's Massage- & Sporttherapie",
  kort: 'Sandra Pot',
  straat: 'Wittenstein 204',
  postcode: '3328 MX',
  plaats: 'Dordrecht',
  wijk: 'Sterrenburg',
  mobiel: '06 51 37 65 80',
  mobielHref: 'tel:+31651376580',
  whatsapp: 'https://wa.me/31651376580',
  mail: 'afspraak@massagesporttherapiesandra.nl',
  route: 'https://www.google.com/maps/search/?api=1&query=Wittenstein+204+3328+MX+Dordrecht',
  natuur: 'https://www.natuurlijkemassage.nl/',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// Op de eigen site heten de prijzen "behandeling naar keus". Ze gelden dus voor elke behandeling uit de lijst.
export const tarieven = [
  { duur: '30 minuten', prijs: '37,50' },
  { duur: '60 minuten', prijs: '55' },
];

// De behandelingen zoals de eigen site ze noemt. Bewust zonder uitleg per behandeling,
// want die staat niet in de bronnen en verzinnen doen we niet.
export const behandelingen = [
  'Ontspanningsmassage',
  'Sportmassage',
  'Massage- en sporttherapie',
  'Manuele lymfedrainage',
  'Cupping',
];

// Natuurlijke Massage, samen met sporttherapeut Inge Vermaas (natuurlijkemassage.nl).
export const natuur = {
  prijs: '50',
  stappen: [
    { kop: 'Ophalen bij De Elzen', tekst: 'Je spreekt af bij het natuurgebied De Elzen in Dordrecht.' },
    { kop: '10 tot 15 minuten wandelen', tekst: 'Samen met je masseur loop je naar de plek waar de massage is.' },
    { kop: 'Een uur buiten in het groen', tekst: 'Een ontspanningsmassage van 60 minuten, in de natuur.' },
  ],
  weer: 'Regent of stormt het, dan verzet je de afspraak of doe je de massage in de praktijk.',
};

// Over Sandra, van de eigen site. Jaartallen zoals ze daar staan.
export const verhaal = [
  { wanneer: 'Vanaf haar 18e', wat: 'Aan het werk in de zorg, opgeleid als VIG niveau 3.' },
  { wanneer: '2017', wat: 'Liep de marathon van Rotterdam.' },
  { wanneer: '2019', wat: 'Opleiding sportmassage.' },
  { wanneer: '2020', wat: 'Opleiding massage- en sporttherapie.' },
  { wanneer: 'Juli 2021', wat: 'Start van de eigen praktijk aan huis, naast haar werk in de zorg.' },
];

// Sfeerbeelden van Unsplash. Nooit als eigen werk of eigen ruimte van Sandra presenteren.
// WebSearch zat bijna aan de daglimiet van de ploeg. De hero en de foto van de massageruimte komen daarom van adressen die
// eerdere demo's al via Unsplash vonden, het bospad is vandaag nieuw gevonden.
// Hero door Kim (controle 04-12) vervangen. De eerste keus (photo-1650044252595, man krijgt rugmassage van een vrouw)
// kon niemand bekijken en toont mogelijk het gezicht van de masseuse, wat als Sandra gelezen kan worden. Nu de foto
// van een vrouw op haar buik op de massagetafel, gezicht niet te zien (ook de hero van vital-massagesalon-zwijndrecht).
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1544161515-4ab6ce6db874', w),
  bos: (w: number) => u('photo-1785230465338-6fe3c8245c7e', w),
  ruimte: (w: number) => u('photo-1745327883290-1e9c6447b938', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
