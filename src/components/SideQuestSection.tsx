import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { useCms } from "@/hooks/useCms";
import { Zap, Camera, Music } from "lucide-react";
import screenChallenge from "@/assets/screen-challenge.png";

const missions = [
  {
    icon: Zap,
    emoji: "🚪",
    titleEn: "The Blue Door",
    titleZh: "藍色大門",
    descEn: "Find the secret blue door in Sham Shui Po. Snap it. Prove it exists.",
    descZh: "喺深水埗搵到嗰度秘密藍色大門。影低佢。證明佢存在。",
    tagEn: "EXPLORE",
    tagZh: "探索",
    xp: 50,
  },
  {
    icon: Music,
    emoji: "🎵",
    titleEn: "4 AM Symphony",
    titleZh: "凌晨四點交響曲",
    descEn: "Record the sound of the 4 AM flower market. The city has a heartbeat—capture it.",
    descZh: "錄低凌晨四點花墟嘅聲音。城市有心跳——捕捉佢。",
    tagEn: "LISTEN",
    tagZh: "聆聽",
    xp: 75,
  },
  {
    icon: Camera,
    emoji: "📸",
    titleEn: "Neon Ghost",
    titleZh: "霓虹鬼影",
    descEn: "Photograph a neon sign that's been there longer than you've been alive.",
    descZh: "影一個比你年紀仲大嘅霓虹招牌。",
    tagEn: "CAPTURE",
    tagZh: "捕捉",
    xp: 60,
  },
];

const SideQuestSection = () => {
  const { t } = useLang();
  const { c } = useCms();

  return (
    <section id="side-quest" className="py-24 relative overflow-hidden bg-gradient-to-b from-background via-primary/3 to-background">
      <div className="absolute top-10 left-10 w-56 h-56 bg-primary/8 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-secondary/8 rounded-full blur-3xl" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-bold text-primary tracking-widest uppercase">
            🗺️ {c("quest_label", "Go on a Side Quest", "解鎖隱藏任務")}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4">
            {c("quest_title_1", "Side Quests ", "偏門任務")}{" "}
            <span className="gradient-text-orange">{c("quest_title_2", "& Instant Vlogs", "即時 Vlog")}</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed text-lg">
            {c("quest_desc", "Go on a mission, snap the pics, and let us edit the movie. Your memories, auto-magically cinematic. 🎬", "唔好再行遊客區。解鎖偏門任務，玩轉成個城市。大片一掣生成！🎬")}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
          {/* Polaroid-style quest cards */}
          <div className="space-y-5">
            {missions.map((m, i) => (
              <motion.div
                key={m.titleEn}
                initial={{ opacity: 0, x: -30, rotate: -2 }}
                whileInView={{ opacity: 1, x: 0, rotate: i % 2 === 0 ? -1 : 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, type: "spring", stiffness: 120 }}
                whileHover={{ scale: 1.03, rotate: 0, transition: { type: "spring", stiffness: 300 } }}
                whileTap={{ scale: 0.97 }}
                className="bg-card rounded-2xl p-5 border-2 border-border hover:border-primary/30 transition-all cursor-pointer shadow-sm hover:shadow-md group"
              >
                <div className="flex items-start gap-4">
                  <div className="text-3xl">{m.emoji}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold">{t(m.titleEn, m.titleZh)}</h3>
                      <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {t(m.tagEn, m.tagZh)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {t(m.descEn, m.descZh)}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-xs font-bold text-primary">+{m.xp} XP ⚡</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Vlog output teaser */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-5 border-2 border-primary/15"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">🎥</span>
                <div>
                  <p className="font-bold text-sm">
                    {t("Your quest → auto-edited into a vlog", "你嘅任務 → 自動剪成 Vlog")}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t(
                      "You just live in the moment. 15 secs to become a wandering artist.",
                      "你盡情玩，15秒變身流浪藝術家。"
                    )}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Phone mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.2 }}
            className="flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute -inset-6 blur-[60px] rounded-full bg-gradient-to-br from-primary/15 to-secondary/15" />
              <div className="absolute -inset-1.5 rounded-[2.5rem] bg-gradient-to-br from-primary/30 to-secondary/30 blur-sm" />
              <img
                src={screenChallenge}
                alt={t("Sidetrack challenge map", "偏門挑戰地圖")}
                className="relative w-56 sm:w-64 rounded-[2rem] border-2 border-primary/20 shadow-2xl"
              />
              <motion.div
                animate={{ rotate: [0, 10, 0], y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-3 -right-3 text-2xl"
              >
                📍
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SideQuestSection;
