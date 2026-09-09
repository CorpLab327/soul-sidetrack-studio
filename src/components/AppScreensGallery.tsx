import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import appHome from "@/assets/app-home.jpeg.asset.json";
import appQuestion from "@/assets/app-question.jpeg.asset.json";
import appQuestionDone from "@/assets/app-question-done.jpeg.asset.json";
import appSuggestions from "@/assets/app-suggestions.jpeg.asset.json";
import appKiweeProfile from "@/assets/app-kiwee-profile.jpeg.asset.json";
import appTrip from "@/assets/app-trip.jpeg.asset.json";
import appCollections from "@/assets/app-collections.jpeg.asset.json";
import appChallenges from "@/assets/app-challenges.jpeg.asset.json";
import appProfile from "@/assets/app-profile.jpeg.asset.json";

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
    src: appHome.url,
    titleEn: "Home",
    titleZh: "主頁",
    descEn: "New trip, challenges, ideas, memories and collections — all one tap away.",
    descZh: "新行程、挑戰、靈感、回憶同收藏，一 tap 就到。",
  },
  {
    key: "question",
    src: appQuestion.url,
    titleEn: "Vibe Questions",
    titleZh: "Vibe 問答",
    descEn: "Ten quick questions so Kiwee learns what environments actually pull you in.",
    descZh: "十條快問快答，Kiwee 就知你真正被咩環境吸引。",
  },
  {
    key: "question-done",
    src: appQuestionDone.url,
    titleEn: "All Done",
    titleZh: "完成問卷",
    descEn: "Finish the set and Kiwee starts shaping your sidetrack routes.",
    descZh: "答完，Kiwee 即刻幫你砌 sidetrack 路線。",
  },
  {
    key: "kiwee-profile",
    src: appKiweeProfile.url,
    titleEn: "Your Sensory Profile",
    titleZh: "你嘅感官檔案",
    descEn: "Touch, smell, hearing, taste and sight — scored into a profile that is only yours.",
    descZh: "觸覺、嗅覺、聽覺、味覺、視覺，砌成只屬於你嘅檔案。",
  },
  {
    key: "suggestions",
    src: appSuggestions.url,
    titleEn: "Matched Activities",
    titleZh: "配對活動",
    descEn: "Type a few words and get spots that fit your senses, not the tourist queue.",
    descZh: "打幾個字，就得到啱你感官嘅地方，唔係遊客排隊位。",
  },
  {
    key: "trip",
    src: appTrip.url,
    titleEn: "Trip & Itinerary",
    titleZh: "行程規劃",
    descEn: "Map, itinerary, budget and spending for every trip, with buddies invited in.",
    descZh: "地圖、行程、預算、支出一次搞掂，仲可以邀請旅伴。",
  },
  {
    key: "collections",
    src: appCollections.url,
    titleEn: "Collections",
    titleZh: "收藏夾",
    descEn: "Save links and posts into folders so nothing you found gets lost.",
    descZh: "將連結同帖文分類收藏，搵過嘅嘢唔會唔見。",
  },
  {
    key: "challenges",
    src: appChallenges.url,
    titleEn: "Challenges",
    titleZh: "挑戰任務",
    descEn: "Earn Fly Points on missions and swap them for rewards.",
    descZh: "做任務賺 Fly Points，換獎勵。",
  },
  {
    key: "profile",
    src: appProfile.url,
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
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="flex flex-col items-center text-center"
    >
      <div className="relative w-40 sm:w-44 mb-4" style={{ aspectRatio: "9 / 19.5" }}>
        <div className="absolute -inset-[3px] rounded-[2rem] bg-foreground/90 shadow-xl" />
        <div className="absolute inset-0 rounded-[1.85rem] overflow-hidden bg-background">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-foreground/90 rounded-b-2xl z-10" />
          <img
            src={screen.src}
            alt={t(screen.titleEn, screen.titleZh)}
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>
      <h3 className="text-base font-bold font-display text-foreground mb-1">
        {t(screen.titleEn, screen.titleZh)}
      </h3>
      <p className="text-muted-foreground text-xs leading-relaxed max-w-[200px]">
        {t(screen.descEn, screen.descZh)}
      </p>
    </motion.div>
  );
};

const AppScreensGallery = ({ limit }: { limit?: number }) => {
  const list = limit ? appScreens.slice(0, limit) : appScreens;
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
      {list.map((s, i) => (
        <PhoneCard key={s.key} screen={s} index={i} />
      ))}
    </div>
  );
};

export default AppScreensGallery;
