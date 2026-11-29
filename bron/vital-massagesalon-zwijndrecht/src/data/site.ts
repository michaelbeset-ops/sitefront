// Alle feiten komen uit het dagbestand van 29-11-2026 (lead vital-massagesalon-zwijndrecht),
// met als bronnen de Salonkee-pagina van de salon en openingstijden.nl.
// Wat daar niet staat, staat hier ook niet. Er is geen logo gevonden, dus kleuren en beeldmerk zijn een voorstel.
// Adres volgens Salonkee. openingstijden.nl noemt nog Kort-Ambachtlaan 26, waarschijnlijk het oude adres.
export const site = {
  naam: 'Vital Massagesalon',
  straat: 'Burgemeester de Bruïnelaan 50A',
  postcode: '3331 AG',
  plaats: 'Zwijndrecht',
  mobiel: '06 51652544',
  mobielHref: 'tel:+31651652544',
  whatsapp: 'https://wa.me/31651652544',
  boeken: 'https://salonkee.nl/salon/vital-massagesalon',
  facebook: 'https://www.facebook.com/Vitalmassagesalon',
  instagram: 'https://www.instagram.com/vitalmassagesalon',
  tiktok: 'https://www.tiktok.com/@vitalmassagesalon',
  route: 'https://www.google.com/maps/search/?api=1&query=Burgemeester+de+Bru%C3%AFnelaan+50A+3331+AG+Zwijndrecht',
  score: '4,9',
  reviews: 502,
  vijfSterren: 486,
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// Waar mensen voor komen (Salonkee, over de salon), gekoppeld aan de massage die erbij hoort.
// Prijzen zijn de vanaf-prijzen van Salonkee.
export const klachten = [
  { waar: 'Je wilt gewoon even niets', massage: 'Relaxmassage', prijs: '64' },
  { waar: 'Nek, schouders en rug zitten vast', massage: 'Rug-, schouder- en nekmassage', prijs: '45' },
  { waar: 'Je sport en je spieren voelen het', massage: 'Sportmassage', prijs: '47' },
  { waar: 'Pijn die maar niet overgaat', massage: 'Massage bij chronische pijnklachten', prijs: '47' },
  { waar: 'Je voeten dragen alles', massage: 'Voetreflexmassage', prijs: '45' },
  { waar: 'Je bent zwanger', massage: 'Zwangerschapsmassage', prijs: '72' },
];

// Volledige prijslijst van Salonkee, alle bedragen vanaf, in euro.
// Waar Salonkee een duovariant noemt, staat die ernaast. Anders blijft het vak leeg.
export type Regel = { naam: string; solo?: string; duo?: string };
export const prijzen: { groep: string; regels: Regel[] }[] = [
  {
    groep: 'Ontspannen en losmaken',
    regels: [
      { naam: 'Relaxmassage', solo: '64', duo: '128' },
      { naam: 'Rug-, schouder- en nekmassage', solo: '45', duo: '95' },
      { naam: 'Sportmassage', solo: '47', duo: '94' },
      { naam: 'Massage bij chronische pijnklachten', solo: '47', duo: '95' },
    ],
  },
  {
    groep: 'Voeten en gezicht',
    regels: [
      { naam: 'Voetreflexmassage', solo: '45' },
      { naam: 'Voetmassage', duo: '90' },
      { naam: 'Gezichtsmassage', solo: '28', duo: '46' },
      { naam: 'Vital Natural Facelift', solo: '61' },
    ],
  },
  {
    groep: 'Zwanger en na de bevalling',
    regels: [
      { naam: 'Zwangerschapsmassage', solo: '72', duo: '144' },
      { naam: 'Voetmassage tijdens de zwangerschap', solo: '47', duo: '94' },
      { naam: 'Post partum massage', solo: '79' },
    ],
  },
  {
    groep: 'Bijzondere behandelingen',
    regels: [
      { naam: 'Hilot massage', solo: '69' },
      { naam: 'Lymfedrainage', solo: '47' },
      { naam: 'Lymfedrainage bij lipoedeem', solo: '67' },
      { naam: 'Kindermassage', solo: '45' },
    ],
  },
];

export const tijden = [
  { dag: 'Maandag', kort: 'ma', tijd: '12.00 tot 20.00' },
  { dag: 'Dinsdag', kort: 'di', tijd: '11.00 tot 20.00' },
  { dag: 'Woensdag', kort: 'wo', tijd: '11.00 tot 20.00' },
  { dag: 'Donderdag', kort: 'do', tijd: '11.00 tot 20.00' },
  { dag: 'Vrijdag', kort: 'vr', tijd: '11.00 tot 20.00' },
  { dag: 'Zaterdag', kort: 'za', tijd: '11.00 tot 18.00' },
  { dag: 'Zondag', kort: 'zo', tijd: '11.00 tot 18.00' },
];

// Wat klanten in de reviews op Salonkee steeds noemen. Geen citaten met naam.
export const genoemd = [
  'Professioneel personeel',
  'Een vriendelijke sfeer',
  'Goede masseuses',
  'Ontspannen weer naar buiten',
];

// Sfeerbeelden van Unsplash. Nooit als eigen werk of eigen ruimte van Vital Massagesalon presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1544161515-4ab6ce6db874', w),
  rug: (w: number) => u('photo-1650044252595-cacd425982ff', w),
  rust: (w: number) => u('photo-1620733723572-11c53f73a416', w),
};
export const srcset = (f: (w: number) => string, ws: number[]) => ws.map((w) => `${f(w)} ${w}w`).join(', ');

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
