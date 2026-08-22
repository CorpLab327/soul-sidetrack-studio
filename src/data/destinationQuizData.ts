export interface DestinationOption {
  label: string;
  labelZh: string;
  tags: string[];
}

export interface DestinationQuestion {
  question: string;
  questionZh: string;
  options: DestinationOption[];
}

export interface Destination {
  name: string;
  nameZh: string;
  country: string;
  countryZh: string;
  emoji: string;
  blurb: string;
  blurbZh: string;
  tags: string[];
}

export const DESTINATION_QUESTIONS: DestinationQuestion[] = [
  {
    question: "It's your first morning in a new city. What's the move?",
    questionZh: "啱啱到埗一個新城市，朝早第一件事做咩？",
    options: [
      {
        label: "Wander the oldest alleyways I can find",
        labelZh: "穿梭啲最古老嘅橫街窄巷，慢慢行慢慢睇",
        tags: ["retro", "quiet"],
      },
      {
        label: "Hunt down the breakfast spot the locals queue for",
        labelZh: "搵間街坊排晒隊嘅早餐店，歎個地道朝食",
        tags: ["food", "city"],
      },
      {
        label: "Hike straight to the highest viewpoint",
        labelZh: "直接行上最高嘅觀景點睇風景",
        tags: ["nature", "adventure"],
      },
    ],
  },
  {
    question: "Pick your perfect travel photo:",
    questionZh: "旅行相你最想影邊一款？",
    options: [
      {
        label: "Neon signs and midnight markets",
        labelZh: "霓虹燈牌同午夜市集",
        tags: ["night", "city"],
      },
      {
        label: "Misty cliffs and an empty coastline",
        labelZh: "霧氣繚繞嘅懸崖同無人海岸",
        tags: ["nature", "beach"],
      },
      {
        label: "Street art in a hidden courtyard",
        labelZh: "隱世後巷嘅街頭壁畫",
        tags: ["art", "retro"],
      },
    ],
  },
  {
    question: "Your ideal travel pace:",
    questionZh: "你理想嘅旅行節奏係點？",
    options: [
      {
        label: "Slow mornings and long café sits",
        labelZh: "慢慢嚟，朝早坐低嘆返個長咖啡",
        tags: ["coffee", "quiet"],
      },
      {
        label: "Non-stop — every hour is an adventure",
        labelZh: "唔停得！每個鐘都要去探險",
        tags: ["adventure", "city"],
      },
      {
        label: "Zero itinerary. The sidewalk decides.",
        labelZh: "冇行程，行到邊就玩到邊",
        tags: ["food", "retro"],
      },
    ],
  },
  {
    question: "What sounds like the best evening?",
    questionZh: "夜晚點過最爽？",
    options: [
      {
        label: "A night-market food crawl",
        labelZh: "夜市掃街，食勻全場",
        tags: ["night", "food"],
      },
      {
        label: "Live music in a tiny local bar",
        labelZh: "匿喺地道小酒吧聽 live music",
        tags: ["art", "night"],
      },
      {
        label: "Stargazing far from the city lights",
        labelZh: "遠離城市燈光，靜靜哋睇星星",
        tags: ["nature", "quiet"],
      },
    ],
  },
  {
    question: "Choose a souvenir:",
    questionZh: "手信你會揀邊樣？",
    options: [
      {
        label: "A vintage film camera from a flea market",
        labelZh: "喺跳蚤市場淘返部復古菲林相機",
        tags: ["retro", "art"],
      },
      {
        label: "A bag of local coffee beans",
        labelZh: "買包當地咖啡豆返屋企慢慢嘆",
        tags: ["coffee", "city"],
      },
      {
        label: "A handmade craft from a village market",
        labelZh: "喺村市集入手一件手工藝品",
        tags: ["art", "quiet"],
      },
    ],
  },
];

export const DESTINATIONS: Destination[] = [
  {
    name: "LX Factory, Lisbon",
    nameZh: "里斯本 LX 工廠",
    country: "Portugal",
    countryZh: "葡萄牙",
    emoji: "🏭",
    blurb:
      "A reborn industrial complex of artist studios, rooftop bars, and one of the world's most beautiful bookshops. Retro bones, creative soul.",
    blurbZh:
      "舊工廠活化而成嘅文創基地：藝術家工作室、天台酒吧，仲有全球最美書店之一。懷舊外表，創作靈魂。",
    tags: ["retro", "art", "city"],
  },
  {
    name: "Kyoto's Backstreet Alleys",
    nameZh: "京都後街小巷",
    country: "Japan",
    countryZh: "日本",
    emoji: "⛩️",
    blurb:
      "Skip the temple crowds and wander the lantern-lit lanes of Gion and Pontocho, where tiny izakayas hide behind wooden sliding doors.",
    blurbZh:
      "唔好再逼寺廟人潮，去祇園同先斗町嘅燈籠小巷慢慢行，木趟門後面收埋咗好多家庭式居酒屋。",
    tags: ["quiet", "retro", "food"],
  },
  {
    name: "Tbilisi Old Town",
    nameZh: "第比利斯舊城",
    country: "Georgia",
    countryZh: "格魯吉亞",
    emoji: "🍷",
    blurb:
      "Crooked balconies, sulfur baths, and 8,000 years of winemaking. Tbilisi rewards the curious with chaos, charm, and endless khachapuri.",
    blurbZh:
      "歪歪斜斜嘅露台、硫磺溫泉，加埋八千年釀酒歷史。第比利斯專為好奇寶寶而設：亂得嚟有味道，仲有食唔完嘅芝士麵包。",
    tags: ["food", "adventure", "retro"],
  },
  {
    name: "Jeju Coastal Trails",
    nameZh: "濟州海岸步道",
    country: "South Korea",
    countryZh: "南韓",
    emoji: "🌊",
    blurb:
      "Volcanic cliffs, tangerine farms, and the famous haenyeo divers. The Olle trails are made for slow walkers and big thinkers.",
    blurbZh:
      "火山崖、橘子園，仲有出名嘅海女。偶來小路最啱鍾意慢慢行、慢慢諗嘅你。",
    tags: ["nature", "quiet", "beach"],
  },
  {
    name: "Roma Norte, Mexico City",
    nameZh: "墨西哥城羅馬北區",
    country: "Mexico",
    countryZh: "墨西哥",
    emoji: "🌮",
    blurb:
      "Tree-lined avenues of art-deco mansions, indie galleries, and taco stands that ruin all other tacos for you. Forever.",
    blurbZh:
      "林蔭大道兩旁係裝飾藝術大宅、獨立畫廊，仲有好食到你以後都食唔返普通 taco 嘅街邊檔。",
    tags: ["food", "art", "night"],
  },
  {
    name: "Taipei Night Markets",
    nameZh: "台北夜市",
    country: "Taiwan",
    countryZh: "台灣",
    emoji: "🥟",
    blurb:
      "A neon-lit maze of scallion pancakes, bubble tea, and claw machines. Come hungry, leave happy, repeat nightly.",
    blurbZh:
      "霓虹燈下嘅美食迷宮：蔥抓餅、珍珠奶茶、夾公仔機。空肚入去，捧住個肚出返嚟，晚晚如是。",
    tags: ["night", "food", "city"],
  },
  {
    name: "Faroe Islands",
    nameZh: "法羅群島",
    country: "Denmark",
    countryZh: "丹麥",
    emoji: "🐑",
    blurb:
      "Eighteen islands of grass-roofed cottages and cliffs that drop into the North Atlantic. More sheep than people, more views than words.",
    blurbZh:
      "十八個島、草皮屋頂小屋，懸崖直插北大西洋。羊多過人，靚景多過你可以形容。",
    tags: ["nature", "adventure", "quiet"],
  },
  {
    name: "Melbourne Laneways",
    nameZh: "墨爾本小巷",
    country: "Australia",
    countryZh: "澳洲",
    emoji: "☕",
    blurb:
      "A coffee-obsessed grid of hidden arcades, ever-changing street art, and bars you can only find if someone tells you. Now you know.",
    blurbZh:
      "咖啡癮城市入面嘅隱藏拱廊、日日新嘅街頭藝術，仲有啲冇人帶路就永遠搵唔到嘅酒吧。而家你知道啦。",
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

export const VIBE_LABELS_ZH: Record<string, string> = {
  retro: "懷舊靈魂",
  nature: "自然探索者",
  food: "掃街食貨",
  art: "藝術獵人",
  beach: "海岸發夢家",
  night: "夜貓子",
  quiet: "慢活旅人",
  adventure: "冒險狂人",
  city: "城市漫遊者",
  coffee: "咖啡控",
};
