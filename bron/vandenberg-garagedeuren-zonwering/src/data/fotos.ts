import type { ImageMetadata } from 'astro';
const alle = import.meta.glob<{ default: ImageMetadata }>('../assets/*.jpg', { eager: true });
export const foto = (naam: string): ImageMetadata => {
  const f = alle[`../assets/${naam}.jpg`];
  if (!f) throw new Error(`Foto ontbreekt: ${naam}`);
  return f.default;
};
// Alt-teksten beschrijven wat er echt op de foto staat (hun eigen werk, van hun site en Google-profiel).
export const alt: Record<string, string> = {
  hero: 'Antraciet rolluiken voor de ramen en de dakkapel van een bakstenen woning, tegen een blauwe lucht',
  'rolluik-dakkapel': 'Antraciet rolluik op een dakkapel boven twee rolluiken in de gevel',
  'deur-mvdb': 'Antraciet sectionaaldeur met het oranje MVDB-label rechtsonder',
  'deur-mvdb-detail': 'Detail van een antraciet garagedeur met het oranje MVDB-label',
  'deur-blauw': 'Blauwe garagedeur in een rij garageboxen van gele baksteen',
  'deur-wit': 'Witte sectionaaldeur met horizontale panelen',
  'deur-antraciet': 'Antraciet garagedeur met een rij ramen in de bovenste panelen',
  'overhead-blauw': 'Blauwe industriële overheaddeur met ramen in een witte gevel',
  'overhead-hal': 'Grote overheaddeur met ramen, van binnen in een bedrijfshal gezien',
  'overhead-wit': 'Witte overheaddeur in een groen bedrijfspand',
  laadkuilen: 'Rij blauwe laaddeuren aan een bedrijfspand',
  'rolluik-wit': 'Witte rolluiken op meerdere ramen van een woning',
  'rolluik-geel': 'Antraciet rolluik voor een raam in een gele bakstenen gevel',
  'rolluik-rij': 'Witte rolluiken op de ramen van een rijtjeshuis',
  'rolluik-rood': 'Antraciet rolluik op een raam in een rode bakstenen gevel',
  zonnescherm: 'Uitgerold zonnescherm met beige doek boven een balkon, van onderen gezien',
  ritsscreen: 'Ritsscreens voor de ramen van een appartementengebouw',
  uitvalscherm: 'Gestreept uitvalscherm boven een balkon',
  markies: 'Antraciet markiezen boven de ramen op de hoek van een bakstenen woning',
  'markies-2': 'Antraciet markies boven een raam, gezien vanaf de stoep',
  'markies-3': 'Twee antraciet markiezen op een hoekwoning',
  werkplaats: 'Garagebedrijf met een glazen sectionaaldeur, van binnen gezien',
  'werkplaats-2': 'Witte sectionaaldeur met elektrische aandrijving, van binnen in een garage gezien',
};
