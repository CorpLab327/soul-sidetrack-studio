import kiweeISTJ from "@/assets/quiz-types/kiwee-istj.png";
import kiweeISFJ from "@/assets/quiz-types/kiwee-isfj.png";
import kiweeINTJ from "@/assets/quiz-types/kiwee-intj.png";
import kiweeINFJ from "@/assets/quiz-types/kiwee-infj.png";
import kiweeESTJ from "@/assets/quiz-types/kiwee-estj.png";
import kiweeESFJ from "@/assets/quiz-types/kiwee-esfj.png";
import kiweeENTJ from "@/assets/quiz-types/kiwee-entj.png";
import kiweeENFJ from "@/assets/quiz-types/kiwee-enfj.png";
import kiweeISTP from "@/assets/quiz-types/kiwee-istp.png";
import kiweeISFP from "@/assets/quiz-types/kiwee-isfp.png";
import kiweeINTP from "@/assets/quiz-types/kiwee-intp.png";
import kiweeINFP from "@/assets/quiz-types/kiwee-infp.png";
import kiweeESTP from "@/assets/quiz-types/kiwee-estp.png";
import kiweeESFP from "@/assets/quiz-types/kiwee-esfp.png";
import kiweeENTP from "@/assets/quiz-types/kiwee-entp.png";
import kiweeENFP from "@/assets/quiz-types/kiwee-enfp.png";

export type QuizLang = "zh" | "en";

/** Kiwee character illustration for each of the 16 travel personality types */
export const TYPE_IMAGES: Record<string, string> = {
  ISTJ: kiweeISTJ,
  ISFJ: kiweeISFJ,
  INTJ: kiweeINTJ,
  INFJ: kiweeINFJ,
  ESTJ: kiweeESTJ,
  ESFJ: kiweeESFJ,
  ENTJ: kiweeENTJ,
  ENFJ: kiweeENFJ,
  ISTP: kiweeISTP,
  ISFP: kiweeISFP,
  INTP: kiweeINTP,
  INFP: kiweeINFP,
  ESTP: kiweeESTP,
  ESFP: kiweeESFP,
  ENTP: kiweeENTP,
  ENFP: kiweeENFP,
};

export interface QuizOption {
  letter: string;
  zh: string;
  en: string;
}

export interface QuizQuestion {
  id: number;
  dimension: "EI" | "SN" | "TF" | "JP";
  weight: number;
  zh: string;
  en: string;
  a: QuizOption;
  b: QuizOption;
}

export const QUESTIONS: QuizQuestion[] = [
  {
    id: 1, dimension: "EI", weight: 1,
    zh: "啱啱落機、放低行李，你第一件事會做咩？",
    en: "You've just arrived and dropped your bags. What's the first thing you do?",
    a: { letter: "E", zh: "放低行李就衝出去搵嘢食，感受下街頭氣氛", en: "Drop my bags and head straight out for food — the city’s calling" },
    b: { letter: "I", zh: "留喺房間慢慢執嘢，靜靜哋充下電", en: "Stay in the room, unpack quietly, and recharge" },
  },
  {
    id: 2, dimension: "SN", weight: 1,
    zh: "去咗個陌生城市，你會被邊種景點吸引？",
    en: "Choosing what to see in a new city, you're drawn to…",
    a: { letter: "S", zh: "人人口耳相傳嘅人氣美食街", en: "The famous food street everyone’s talking about" },
    b: { letter: "N", zh: "有古靈精怪傳說嘅老廟", en: "The old temple with a weird, wonderful legend" },
  },
  {
    id: 3, dimension: "TF", weight: 2,
    zh: "旅伴突然話想改行程，你第一個反應係？",
    en: "Your travel companion suddenly wants to change the plan. Your first reaction?",
    a: { letter: "T", zh: "即刻計下對預算同時間有咩影響", en: "Work out how it hits the budget and schedule" },
    b: { letter: "F", zh: "先問吓大家feel唔feel ok", en: "Check how everyone feels about it first" },
  },
  {
    id: 4, dimension: "JP", weight: 2,
    zh: "出發前兩個禮拜，你嘅行程表係點？",
    en: "Two weeks before departure, your itinerary is…",
    a: { letter: "J", zh: "每日都排好晒，訂位都搞掂晒", en: "Locked in day by day, bookings all done" },
    b: { letter: "P", zh: "只有個大方向，細節到時先諗", en: "A rough vibe — details can wait until I land" },
  },
  {
    id: 5, dimension: "EI", weight: 1,
    zh: "玩足成日，你會想點樣收尾？",
    en: "After a full day out, how do you want to wind it down?",
    a: { letter: "E", zh: "繼續熱鬧 — 約埋旅伴去掃街、行夜市，感受下夜晚氣氛", en: "Keep the buzz going — hit the streets or night market with your crew" },
    b: { letter: "I", zh: "回復平靜 — 搵個靜靜哋嘅地方，慢慢消化今日", en: "Wind it down — find a quiet corner to process the day" },
  },
  {
    id: 6, dimension: "SN", weight: 1,
    zh: "喺博物館入面，你會花最多時間喺邊度？",
    en: "In a museum, you spend the most time on…",
    a: { letter: "S", zh: "逐件展品細睇細節", en: "The details of each object" },
    b: { letter: "N", zh: "諗展品背後嘅故事同意思", en: "The story and meaning behind them" },
  },
  {
    id: 7, dimension: "TF", weight: 1,
    zh: "班機delay咗五個鐘，你會點算？",
    en: "Your flight is delayed five hours. You…",
    a: { letter: "T", zh: "即刻比較方案，改訂最好嘅安排", en: "Immediately compare options and rebook the best one" },
    b: { letter: "F", zh: "安撫旅伴，諗辦法令等待變有趣", en: "Comfort your crew and make the wait fun" },
  },
  {
    id: 8, dimension: "JP", weight: 1,
    zh: "行過一條冇plan過嘅小巷，你會？",
    en: "You pass a street you didn't plan to visit. You…",
    a: { letter: "J", zh: "記低下次再嚟，先跟返原定行程", en: "Save it for next time and stick to the plan" },
    b: { letter: "P", zh: "直接轉入去睇下有咩", en: "Turn in and see where it goes" },
  },
  {
    id: 9, dimension: "EI", weight: 1,
    zh: "你最理想嘅旅伴人數係？",
    en: "Your ideal travel group size is…",
    a: { letter: "E", zh: "熱鬧一大班，越多越開心", en: "A lively group — the more the merrier" },
    b: { letter: "I", zh: "自己一個，或者一個最熟嘅friend", en: "Solo, or one close friend" },
  },
  {
    id: 10, dimension: "SN", weight: 1,
    zh: "你通常會帶咩紀念品返屋企？",
    en: "The souvenir you bring home is usually…",
    a: { letter: "S", zh: "實用、真係會用到嘅嘢", en: "Something practical I'll actually use" },
    b: { letter: "N", zh: "會令你記返起某個感覺或時刻嘅嘢", en: "Something that brings back a feeling or moment" },
  },
];

export interface PersonalityType {
  zh_name: string;
  en_name: string;
  zh_desc: string;
  en_desc: string;
  zh_traits: string[];
  en_traits: string[];
  match: string;
  easy: string;
}

export const TYPES: Record<string, PersonalityType> = {
  ISTJ: {
    zh_name: "可靠隊長", en_name: "The Reliable Captain",
    zh_desc: "你係團隊入面最放心嘅人。交通、住宿、時間表交到你手上就唔使擔心。你按部就班，唔太鍾意冒險，但正因為咁，同你去旅行永遠唔會出亂子。",
    en_desc: "You're the one everyone trusts. Transport, accommodation, timings — hand them to you and nobody worries. You go step by step and avoid unnecessary risk, which is exactly why travelling with you always runs smoothly.",
    zh_traits: ["可靠", "有條理", "重承諾"], en_traits: ["Reliable", "Organised", "Dependable"],
    match: "ESFJ", easy: "ISFJ",
  },
  ISFJ: {
    zh_name: "貼心照料者", en_name: "The Thoughtful Caretaker",
    zh_desc: "你行前準備周全，連旅伴會唔會凍、會唔會餓都諗埋。你唔會搶著做決定，但每次都係令大家最舒服嘅嗰個。",
    en_desc: "You prepare thoroughly and think about whether your companions will be cold or hungry before they do. You rarely push for control, yet you're always the reason everyone feels looked after.",
    zh_traits: ["細心", "體貼", "準備充足"], en_traits: ["Attentive", "Caring", "Well-prepared"],
    match: "ESTJ", easy: "ISTJ",
  },
  INTJ: {
    zh_name: "獨立獨行俠", en_name: "The Independent Strategist",
    zh_desc: "你享受一個人行動。歷史遺跡、博物館、有深度嘅地方最啱你。你追求效率同學習，唔鍾意浪費時間喺無意義嘅打卡上。",
    en_desc: "You enjoy moving alone. Historic sites, museums and places with depth suit you best. You want efficiency and learning, and have little patience for pointless photo stops.",
    zh_traits: ["獨立", "有深度", "重效率"], en_traits: ["Independent", "Deep", "Efficient"],
    match: "ENFJ", easy: "INFJ",
  },
  INFJ: {
    zh_name: "靈性深度遊", en_name: "The Soulful Seeker",
    zh_desc: "你旅行係為咗尋找意義。你適應突發狀況嘅能力好強，最鍾意能夠帶嚟心靈啟發嘅文化交流同安靜時刻。",
    en_desc: "You travel to find meaning. You adapt well when things go sideways, and you're drawn to cultural encounters and quiet moments that leave you changed.",
    zh_traits: ["有洞察力", "適應力強", "重意義"], en_traits: ["Insightful", "Adaptable", "Meaning-driven"],
    match: "ENTJ", easy: "INTJ",
  },
  ESTJ: {
    zh_name: "超強組織者", en_name: "The Master Organizer",
    zh_desc: "你嘅攻略詳細到令人佩服，時間、路線、預算全部計得一清二楚。你追求效率同秩序，跟你去旅行就好似跟住專業領隊。",
    en_desc: "Your travel plan is impressively detailed — timings, routes and budget all worked out. You want order and efficiency, and travelling with you feels like travelling with a professional guide.",
    zh_traits: ["組織力強", "果斷", "重效率"], en_traits: ["Organised", "Decisive", "Efficient"],
    match: "ISFJ", easy: "ESFJ",
  },
  ESFJ: {
    zh_name: "和諧維護者", en_name: "The Harmony Keeper",
    zh_desc: "你最著緊大家開唔開心。你偏好熟悉、安全嘅景點，成日照顧其他人到忘記自己嘅需要。有你喺度，團隊氣氛永遠都好。",
    en_desc: "What matters most to you is that everyone's happy. You prefer familiar, safe destinations and often look after others so well that you forget your own needs. The mood is always good when you're around.",
    zh_traits: ["熱心", "重氣氛", "包容"], en_traits: ["Warm", "Harmonising", "Generous"],
    match: "ISTJ", easy: "ESTJ",
  },
  ENTJ: {
    zh_name: "霸氣領航者", en_name: "The Bold Commander",
    zh_desc: "你嘅行程緊湊而高效，每一日都要有得著。你天生就係決策者，旅程對你嚟講係一件要完成得漂亮嘅事。",
    en_desc: "Your itinerary is tight and high-yield — every day has to deliver. You're a natural decision-maker, and a trip is something you intend to execute well.",
    zh_traits: ["有魄力", "高效", "領導型"], en_traits: ["Driven", "Efficient", "Commanding"],
    match: "INFJ", easy: "ENFJ",
  },
  ENFJ: {
    zh_name: "領隊擔當", en_name: "The Natural Guide",
    zh_desc: "你熱情、照顧人，又鍾意籌劃同帶動大家。你唔單止安排行程，仲會令每個旅伴都覺得自己好重要。",
    en_desc: "You're warm, attentive, and you love bringing people together. You don't just plan the trip — you make every person on it feel like they matter.",
    zh_traits: ["熱情", "有感染力", "善帶動"], en_traits: ["Warm", "Inspiring", "Rallying"],
    match: "INTJ", easy: "ENTJ",
  },
  ISTP: {
    zh_name: "隨機應變者", en_name: "The Adaptable Explorer",
    zh_desc: "你適應力極強，鍾意即興冒險同戶外活動。計劃對你嚟講係參考，唔係規則，去到先算係你嘅風格。",
    en_desc: "You adapt to anything and love improvised adventure and the outdoors. A plan is a reference, not a rule — figuring it out on arrival is your style.",
    zh_traits: ["靈活", "冷靜", "動手能力強"], en_traits: ["Flexible", "Calm", "Hands-on"],
    match: "ESFP", easy: "ISFP",
  },
  ISFP: {
    zh_name: "巷弄漫遊者", en_name: "The Alleyway Wanderer",
    zh_desc: "你熱愛藝術同安靜嘅風景，鍾意慢慢行、靜靜感受一個地方嘅氣氛。你唔追景點，你追感覺。",
    en_desc: "You love art and quiet scenery, and prefer to wander slowly and absorb the atmosphere of a place. You don't chase sights — you chase feelings.",
    zh_traits: ["感受力強", "藝術感", "隨性"], en_traits: ["Sensitive", "Artistic", "Easy-going"],
    match: "ESTP", easy: "ISTP",
  },
  INTP: {
    zh_name: "深度思考者", en_name: "The Deep Thinker",
    zh_desc: "你偏好獨旅，對一般觀光景點興趣唔大，反而鍾意冷門、奇怪、有得諗嘅地方。你旅行係為咗滿足好奇心。",
    en_desc: "You prefer solo travel and have little interest in standard tourist sights. You're drawn to obscure, strange, thought-provoking places. You travel to feed your curiosity.",
    zh_traits: ["好奇", "獨立", "愛鑽研"], en_traits: ["Curious", "Independent", "Analytical"],
    match: "ENFP", easy: "INFP",
  },
  INFP: {
    zh_name: "自然療癒派", en_name: "The Nature Healer",
    zh_desc: "你鍾意大自然同人少嘅地方，旅行對你嚟講係一種療癒。你可能會忽略交通細節，但你永遠記得沿途嘅感覺。",
    en_desc: "You love nature and places without crowds — travel is a form of healing for you. You may overlook the logistics, but you'll always remember how the journey felt.",
    zh_traits: ["溫柔", "重感受", "愛自然"], en_traits: ["Gentle", "Feeling-led", "Nature-loving"],
    match: "ENTP", easy: "INTP",
  },
  ESTP: {
    zh_name: "極限運動家", en_name: "The Thrill Seeker",
    zh_desc: "你熱愛刺激活動，跳傘、潛水、攀岩全部想試。你隨機應變、適應新環境好快，最怕就係悶。",
    en_desc: "You love a rush — skydiving, diving, climbing, you'll try all of it. You adapt to new environments fast and think on your feet. Boredom is your only real enemy.",
    zh_traits: ["大膽", "行動派", "適應快"], en_traits: ["Bold", "Action-driven", "Quick to adapt"],
    match: "ISFP", easy: "ESFP",
  },
  ESFP: {
    zh_name: "派對製造機", en_name: "The Party Starter",
    zh_desc: "你隨性出發，去到邊都好快識到新朋友。你享受當下，鍾意熱鬧，成個旅程嘅氣氛通常都係你帶起。",
    en_desc: "You set off on impulse and make new friends wherever you land. You live in the moment, love a crowd, and you're usually the reason the whole trip felt fun.",
    zh_traits: ["外向", "熱情", "活在當下"], en_traits: ["Outgoing", "Fun", "Present"],
    match: "ISTP", easy: "ESTP",
  },
  ENTP: {
    zh_name: "衝動冒險家", en_name: "The Spontaneous Adventurer",
    zh_desc: "你鍾意挑戰同新鮮事，計劃隨性，間中會忽略細節。但正因為咁，你嘅旅程總係有意想不到嘅故事。",
    en_desc: "You love a challenge and anything new. You plan loosely and sometimes miss the details — which is exactly why your trips always come back with the best stories.",
    zh_traits: ["點子多", "愛挑戰", "隨性"], en_traits: ["Inventive", "Challenge-seeking", "Spontaneous"],
    match: "INFP", easy: "ENFP",
  },
  ENFP: {
    zh_name: "歡樂氣氛組", en_name: "The Joy Bringer",
    zh_desc: "冇計劃你都可以玩到好開心。你重視同當地人、當地文化嘅互動，走到邊都可以搵到樂趣同故事。",
    en_desc: "You can have a brilliant time with no plan at all. You care about connecting with local people and local culture, and you find joy and stories wherever you go.",
    zh_traits: ["樂天", "好奇", "愛交流"], en_traits: ["Upbeat", "Curious", "Connecting"],
    match: "INTP", easy: "ENTP",
  },
};

export const BEST_MATCH_REASON = {
  zh: "你哋鍾意去嘅地方同旅行節奏一樣，但佢會補足你嘅能量",
  en: "You want the same kind of places at the same pace — and they balance your energy.",
};

export const EASY_MATCH_REASON = {
  zh: "同你嘅旅行風格幾乎一模一樣，相處最無壓力",
  en: "Almost identical travel style to yours — the most effortless company.",
};

/** answers[i] is the chosen letter ("E"/"I"/...) for QUESTIONS[i] */
export function computeType(answers: (string | null)[]): string {
  const scores: Record<string, number> = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  QUESTIONS.forEach((q, i) => {
    const letter = answers[i];
    if (letter) scores[letter] += q.weight;
  });
  const pick = (a: string, b: string) => (scores[a] >= scores[b] ? a : b);
  return pick("E", "I") + pick("S", "N") + pick("T", "F") + pick("J", "P");
}
