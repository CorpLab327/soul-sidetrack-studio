export interface DestinationOption {
  label: string;
  tags: string[];
}

export interface DestinationQuestion {
  question: string;
  options: DestinationOption[];
}

export interface Destination {
  name: string;
  country: string;
  emoji: string;
  blurb: string;
  tags: string[];
}

export const DESTINATION_QUESTIONS: DestinationQuestion[] = [
  {
    question: "It's your first morning in a new city. What's the move?",
    options: [
      { label: "Wander the oldest alleyways I can find", tags: ["retro", "quiet"] },
      { label: "Follow whatever smells delicious", tags: ["food", "night"] },
      { label: "Hike straight to the highest viewpoint", tags: ["nature", "adventure"] },
    ],
  },
  {
    question: "Pick your perfect travel photo:",
    options: [
      { label: "Neon signs and midnight markets", tags: ["night", "city"] },
      { label: "Misty cliffs and an empty coastline", tags: ["nature", "beach"] },
      { label: "Street art in a hidden courtyard", tags: ["art", "retro"] },
    ],
  },
  {
    question: "Your ideal travel pace:",
    options: [
      { label: "Slow mornings and long café sits", tags: ["coffee", "quiet"] },
      { label: "Non-stop — every hour is an adventure", tags: ["adventure", "city"] },
      { label: "Zero itinerary. The sidewalk decides.", tags: ["food", "retro"] },
    ],
  },
  {
    question: "What sounds like the best evening?",
    options: [
      { label: "A night-market food crawl", tags: ["night", "food"] },
      { label: "Live music in a tiny local bar", tags: ["art", "night"] },
      { label: "Stargazing far from the city lights", tags: ["nature", "quiet"] },
    ],
  },
  {
    question: "Choose a souvenir:",
    options: [
      { label: "A vintage film camera from a flea market", tags: ["retro", "art"] },
      { label: "A bag of local coffee beans", tags: ["coffee", "city"] },
      { label: "A handmade craft from a village market", tags: ["art", "quiet"] },
    ],
  },
];

export const DESTINATIONS: Destination[] = [
  {
    name: "LX Factory, Lisbon",
    country: "Portugal",
    emoji: "🏭",
    blurb:
      "A reborn industrial complex of artist studios, rooftop bars, and one of the world's most beautiful bookshops. Retro bones, creative soul.",
    tags: ["retro", "art", "city"],
  },
  {
    name: "Kyoto's Backstreet Alleys",
    country: "Japan",
    emoji: "⛩️",
    blurb:
      "Skip the temple crowds and wander the lantern-lit lanes of Gion and Pontocho, where tiny izakayas hide behind wooden sliding doors.",
    tags: ["quiet", "retro", "food"],
  },
  {
    name: "Tbilisi Old Town",
    country: "Georgia",
    emoji: "🍷",
    blurb:
      "Crooked balconies, sulfur baths, and 8,000 years of winemaking. Tbilisi rewards the curious with chaos, charm, and endless khachapuri.",
    tags: ["food", "adventure", "retro"],
  },
  {
    name: "Jeju Coastal Trails",
    country: "South Korea",
    emoji: "🌊",
    blurb:
      "Volcanic cliffs, tangerine farms, and the famous haenyeo divers. The Olle trails are made for slow walkers and big thinkers.",
    tags: ["nature", "quiet", "beach"],
  },
  {
    name: "Roma Norte, Mexico City",
    country: "Mexico",
    emoji: "🌮",
    blurb:
      "Tree-lined avenues of art-deco mansions, indie galleries, and taco stands that ruin all other tacos for you. Forever.",
    tags: ["food", "art", "night"],
  },
  {
    name: "Taipei Night Markets",
    country: "Taiwan",
    emoji: "🥟",
    blurb:
      "A neon-lit maze of scallion pancakes, bubble tea, and claw machines. Come hungry, leave happy, repeat nightly.",
    tags: ["night", "food", "city"],
  },
  {
    name: "Faroe Islands",
    country: "Denmark",
    emoji: "🐑",
    blurb:
      "Eighteen islands of grass-roofed cottages and cliffs that drop into the North Atlantic. More sheep than people, more views than words.",
    tags: ["nature", "adventure", "quiet"],
  },
  {
    name: "Melbourne Laneways",
    country: "Australia",
    emoji: "☕",
    blurb:
      "A coffee-obsessed grid of hidden arcades, ever-changing street art, and bars you can only find if someone tells you. Now you know.",
    tags: ["art", "coffee", "city"],
  },
];

export function computeDestination(answers: string[]): Destination {
  const tally: Record<string, number> = {};
  answers.forEach((tags) => {
    tags.split(",").forEach((tag) => {
      tally[tag] = (tally[tag] ?? 0) + 1;
    });
  });

  let best = DESTINATIONS[0];
  let bestScore = -1;
  for (const dest of DESTINATIONS) {
    const score = dest.tags.reduce((sum, tag) => sum + (tally[tag] ?? 0), 0);
    if (score > bestScore) {
      best = dest;
      bestScore = score;
    }
  }
  return best;
}

export const VIBE_LABELS: Record<string, string> = {
  retro: "Retro Soul",
  nature: "Nature Seeker",
  food: "Foodie Explorer",
  art: "Art Hunter",
  beach: "Coastal Dreamer",
  night: "Night Owl",
  quiet: "Slow Traveller",
  adventure: "Thrill Chaser",
  city: "City Wanderer",
  coffee: "Café Lover",
};
