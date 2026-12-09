// Alle feiten komen uit openbare bronnen van DykeSteel (verzameld nov 2026): Google-bedrijfsprofiel (lasser, adres,
// 06-nummer, 5,0 uit 1 review, 6 eigen foto's van aug 2026). Geen eigen website, geen openingstijden: "op afspraak".
// Geen prijzen, geen jaartallen, geen klantnamen: die staan nergens.
export const site = {
  naam: 'DykeSteel',
  soort: 'Lasser',
  straat: 'Columbusweg 34',
  postcode: '4462 HB',
  plaats: 'Goes',
  tel: '06 57 96 59 89',
  telHref: 'tel:+31657965989',
  wa: '31657965989',
  route: 'https://www.google.com/maps/dir/?api=1&destination=DykeSteel+Columbusweg+34+4462+HB+Goes',
  google: { score: '5,0', url: 'https://www.google.com/maps/search/?api=1&query=DykeSteel+Columbusweg+34+Goes' },
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

export const waLink = (tekst: string) => `https://wa.me/${site.wa}?text=${encodeURIComponent(tekst)}`;
export const waStandaard = waLink('Hallo DykeSteel, ik heb iets van staal nodig. Ik stuur een foto mee.');

// Wat er op hun eigen foto's te zien is. Teksten beschrijven alleen wat de foto laat zien.
export const werk = [
  { slug: 'trappen', naam: 'Trappen en trapbomen', kort: 'Gebogen of recht, op maat voor de ruimte.', foto: 'trapboom', tekst: 'Een gebogen stalen trapboom, tijdens de montage in een woning.' },
  { slug: 'frames', naam: 'Frames en constructies', kort: 'Kokerframes, gelast in de werkplaats.', foto: 'hero-frames', tekst: 'Een rij gelaste kokerframes in de werkplaats in Goes.' },
  { slug: 'rails', naam: 'Rails en ophanging', kort: 'Railsystemen met bochten en ophangbalken.', foto: 'railbocht', tekst: 'Een railbocht met ophangbalk aan het plafond.' },
  { slug: 'laswerk', naam: 'Laswerk op maat', kort: 'Het onderdeel dat nergens te koop is.', foto: 'plaat-bus', tekst: 'Een stalen plaat met een ingelaste bus, nog op de werkbank.' },
];

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
