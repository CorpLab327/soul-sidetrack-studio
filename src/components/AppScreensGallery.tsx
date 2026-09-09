import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import appHome from "@/assets/app-home.jpeg";
import appQuestion from "@/assets/app-question.jpeg";
import appQuestionDone from "@/assets/app-question-done.jpeg";
import appSuggestions from "@/assets/app-suggestions.jpeg";
import appKiweeProfile from "@/assets/app-kiwee-profile.jpeg";
import appTrip from "@/assets/app-trip.jpeg";
import appCollections from "@/assets/app-collections.jpeg";
import appChallenges from "@/assets/app-challenges.jpeg";
import appProfile from "@/assets/app-profile.jpeg";

export type AppScreen = {
  key: string;
  src: string;
  titleEn: string;
  titleZh: string;
  descEn: string;
  descZh: string;
};

export const appScreens: AppScreen[] = [
  {
    key: "home",
    src: appHome,
    titleEn: "Home",
    titleZh: "主頁",
    descEn: "New trip, challenges, ideas, memories and collections — all one tap away.",
    descZh: "新行程、挑戰、靈感、回憶同收藏，一 tap 就到。",
  },
  {
    key: "question",
    src: appQuestion,
    titleEn: "Vibe Questions",
    titleZh: "Vibe 問答",
    descEn: "Ten quick questions so Kiwee learns what environments actually pull you in.",
    descZh: "十條快問快答，Kiwee 就知你真正被咩環境吸引。",
  },
  {
    key: "question-done",
    src: appQuestionDone,
    titleEn: "All Done",
    titleZh: "完成問卷",
    descEn: "Finish the set and Kiwee starts shaping your sidetrack routes.",
    descZh: "答完，Kiwee 即刻幫你砌 sidetrack 路線。",
  },
  {
    key: "kiwee-profile",
    src: appKiweeProfile,
    titleEn: "Your Sensory Profile",
    titleZh: "你嘅感官檔案",
    descEn: "Touch, smell, hearing, taste and sight — scored into a profile that is only yours.",
    descZh: "觸覺、嗅覺、聽覺、味覺、視覺，砌成只屬於你嘅檔案。",
  },
  {
    key: "suggestions",
    src: appSuggestions,
    titleEn: "Matched Activities",
    titleZh: "配對活動",
    descEn: "Type a few words and get spots that fit your senses, not the tourist queue.",
    descZh: "打幾個字，就得到啱你感官嘅地方，唔係遊客排隊位。",
  },
  {
    key: "trip",
    src: appTrip,
    titleEn: "Trip & Itinerary",
    titleZh: "行程規劃",
    descEn: "Map, itinerary, budget and spending for every trip, with buddies invited in.",
    descZh: "地圖、行程、預算、支出一次搞掂，仲可以邀請旅伴。",
  },
  {
    key: "collections",
    src: appCollections,
    titleEn: "Collections",
    titleZh: "收藏夾",
    descEn: "Save links and posts into folders so nothing you found gets lost.",
    descZh: "將連結同帖文分類收藏，搵過嘅嘢唔會唔見。",
  },
  {
    key: "challenges",
    src: appChallenges,
    titleEn: "Challenges",
    titleZh: "挑戰任務",
    descEn: "Earn Fly Points on missions and swap them for rewards.",
    descZh: "做任務賺 Fly Points，換獎勵。",
  },
  {
    key: "profile",
    src: appProfile,
    titleEn: "Profile & Posts",
    titleZh: "個人檔案",
    descEn: "Your own travel wall — posts, places and the crew that follows along.",
    descZh: "你自己嘅旅遊牆：帖文、地點，同一班同行嘅人。",
  },
];

const PhoneCard = ({ screen, index }: { screen: AppScreen; index: number }) => {
  const { t } = useLang();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
      className={`group flex min-w-[78vw] snap-center flex-col items-center text-center sm:min-w-[280px] lg:min-w-0 ${
        index % 2 === 1 ? "lg:pt-12" : ""
      }`}
    >
      <div
        className="relative mb-6 w-full max-w-[292px] transition-transform duration-300 motion-safe:group-hover:-translate-y-2"
        style={{ aspectRatio: "519 / 944" }}
      >
        {/* outer phone body / frame */}
        <div className="absolute -inset-2 rounded-[2.75rem] bg-foreground shadow-2xl ring-1 ring-foreground/15" />
        {/* inner bezel border — keeps the top frame line visible */}
        <div className="absolute inset-0 rounded-[2.5rem] bg-foreground" />
        {/* screen area with a small inset so the image never touches the frame */}
        <div className="absolute inset-[6px] overflow-hidden rounded-[2.25rem] bg-background">
          <img
            src={screen.src}
            alt={t(screen.titleEn, screen.titleZh)}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
      <h3 className="mb-2 text-lg font-bold font-display text-foreground">
        {t(screen.titleEn, screen.titleZh)}
      </h3>
      <p className="max-w-[270px] text-sm leading-relaxed text-muted-foreground">
        {t(screen.descEn, screen.descZh)}
      </p>
    </motion.div>
  );
};

const AppScreensGallery = ({ limit }: { limit?: number }) => {
  const list = limit ? appScreens.slice(0, limit) : appScreens;
  return (
    <div className="flex snap-x snap-mandatory gap-8 overflow-x-auto px-1 pb-8 sm:px-4 lg:grid lg:grid-cols-3 lg:items-start lg:gap-x-12 lg:gap-y-16 lg:overflow-visible lg:px-0 lg:pb-0">
      {list.map((s, i) => (
        <PhoneCard key={s.key} screen={s} index={i} />
      ))}
    </div>
  );
};

export default AppScreensGallery;
