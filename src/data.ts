// Sample moments and activities, taken from the app's prototype and reference data.
const photo = (id: string, w = 640) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export interface Card {
  title: string;
  image: string;
  when: string;
  place: string;
  spots: string;
  theme: string;
  host: string;
  online?: boolean;
}

export const FEED: Card[] = [
  {
    title: "Ranked détente, vocal ouvert",
    image: photo("1542751371-adc38448a05e"),
    when: "Ce soir · 21h30",
    place: "Discord",
    spots: "1 place libre",
    theme: "Gaming",
    host: "Maxime",
    online: true,
  },
  {
    title: "Ramen, puis on improvise",
    image: photo("1569718212165-3a8278d5f624"),
    when: "Ven. · 19h30",
    place: "Paris 2e",
    spots: "3 places libres",
    theme: "Food",
    host: "Mina",
  },
  {
    title: "Rando et coucher de soleil",
    image: photo("1511632765486-a01980e01a18"),
    when: "Sam. · 16h00",
    place: "Fontainebleau",
    spots: "4 places libres",
    theme: "Sport",
    host: "Thomas",
  },
  {
    title: "Concert, on se retrouve devant",
    image: photo("1516450360452-9312f5e86fc7"),
    when: "Sam. · 20h00",
    place: "Paris 19e",
    spots: "2 places libres",
    theme: "Sortir",
    host: "Chloé",
  },
  {
    title: "Peinture pour débutants",
    image: photo("1513364776144-60967b0f800f"),
    when: "Dim. · 15h00",
    place: "Montreuil",
    spots: "5 places libres",
    theme: "Créatif",
    host: "Kenza",
  },
];

export const FLASH: Card[] = [
  {
    title: "Bubble tea en terrasse",
    image: photo("1558857563-b371033873b8"),
    when: "Dans 20 min",
    place: "Paris 4e",
    spots: "2 places libres",
    theme: "Food",
    host: "Mina",
  },
  {
    title: "Footing 6 km sur les quais",
    image: photo("1476480862126-209bfaa8edc8"),
    when: "Dans 1 h",
    place: "Paris 6e",
    spots: "3 places libres",
    theme: "Sport",
    host: "Thomas",
  },
  {
    title: "Une place de ciné en rab",
    image: photo("1489599849927-2ee91cede3ba"),
    when: "Dans 1 h 30",
    place: "Paris 12e",
    spots: "1 place libre",
    theme: "Culture",
    host: "Romain",
  },
  {
    title: "Karaoké, chanter faux accepté",
    image: photo("1511671782779-c97d3d27a1d4"),
    when: "Dans 2 h",
    place: "Paris 11e",
    spots: "4 places libres",
    theme: "Fête",
    host: "Chloé",
  },
];

export const THEMES: Record<string, string[]> = {
  Sport: ["Escalade", "Running", "Randonnée", "Padel", "Yoga", "Surf", "Roller"],
  Food: ["Brunch", "Street food et ramen", "Café de spécialité", "Cuisine ensemble", "Bubble tea"],
  Sortir: ["Apéro en terrasse", "Karaoké", "Escape game", "Comedy club", "Billard et fléchettes"],
  Gaming: ["Valorant", "Minecraft", "League of Legends", "Rocket League", "Among Us"],
  Créatif: ["Poterie", "Dessin", "Photographie", "Couture", "Écriture", "Théâtre"],
  Bosser: ["Révisions", "Coworking", "Pratiquer une langue", "Programmation", "Lecture"],
  Culture: ["Cinéma", "Exposition", "Friperie", "Brocante", "Observation des étoiles"],
  Chill: ["Balade", "Pique-nique", "Jeux de société", "Discussion café"],
  Fête: ["Concert", "Soirée DJ set", "Bar", "Festival"],
};
