import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { Sparkles, Brain, Map, Film } from "lucide-react";
import screenSensetest from "@/assets/screen-sensetest.png";
import screenSoulmap from "@/assets/screen-soulmap.png";
import screenChallenge from "@/assets/screen-challenge.png";
import screenMemory from "@/assets/screen-memory.png";

const steps = [
  {
    screen: screenSensetest,
    icon: Sparkles,
    emoji: "🎯",
    stepEn: "01",
    titleEn: "Your Personalised Profile",
    titleZh: "你嘅個人檔案",
    descEn: "Fun interactive sliders that capture your vibe. No right answers—just your energy.",
    descZh: "超好玩嘅互動滑桿捕捉你嘅 Vibe。冇標準答案——只有你嘅能量。",
  },
  {
    screen: screenSoulmap,
    icon: Brain,
    emoji: "🧬",
    stepEn: "02",
    titleEn: "Your Aesthetic Profile",
    titleZh: "你嘅美學檔案",
    descEn: "We decode your color palette, music taste, and aesthetic into a unique travel DNA.",
    descZh: "我哋解碼你嘅色彩偏好、音樂品味同美學，變成獨一無二嘅旅行 DNA。",
  },
  {
    screen: screenChallenge,
    icon: Map,
    emoji: "🗺️",
    stepEn: "03",
    titleEn: "Sidetrack Map",
    titleZh: "秘境地圖",
    descEn: "Hidden gems and secret spots matched to your personality. No tourist traps.",
    descZh: "配對你性格嘅隱藏寶藏同秘密景點。絕對唔係打卡位。",
  },
  {
    screen: screenMemory,
    icon: Film,
    emoji: "🎬",
    stepEn: "04",
    titleEn: "Auto Vlog",
    titleZh: "自動 Vlog",
    descEn: "Your memories, auto-edited into a cinematic recap with the perfect soundtrack.",
    descZh: "你嘅回憶，自動剪輯成有完美配樂嘅電影級回顧。",
  },
];

const AppExperienceSection = () => {
  const { t } = useLang();

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-gradient-to-b from-background via-card to-background">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-sm font-bold text-secondary tracking-widest uppercase">
            ✨ {t("Your Journey", "你嘅旅程")}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4">
            {t("The Future of Travel is ", "旅行嘅未來係")}
            <span className="gradient-text-orange">{t("Personal", "個人化")}</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-lg">
            {t(
              "Four easy steps from stranger to soulmate destination. 🚀",
              "四步，從陌生人到靈魂目的地。🚀"
            )}
          </p>
        </motion.div>

        {/* Process Scroll */}
        <div className="max-w-6xl mx-auto space-y-28">
          {steps.map((step, i) => {
            const isEven = i % 2 === 0;
            return (
              <motion.div
                key={step.stepEn}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, type: "spring", stiffness: 60 }}
                className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-12 lg:gap-20`}
              >
                {/* Phone Mockup */}
                <div className="relative flex-shrink-0 w-48 sm:w-56 lg:w-60">
                  <div className={`absolute -inset-6 blur-[60px] rounded-full ${i % 2 === 0 ? "bg-secondary/12" : "bg-primary/12"}`} />
                  <motion.div
                    animate={{ y: [0, -12, 0] }}
                    transition={{
                      duration: 4 + i * 0.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.3,
                    }}
                    className="relative"
                  >
                    <div className={`absolute -inset-1.5 rounded-[2.5rem] ${i % 2 === 0 ? "bg-gradient-to-br from-secondary/25 to-secondary/10" : "bg-gradient-to-br from-primary/25 to-primary/10"} blur-sm`} />
                    <img
                      src={step.screen}
                      alt={t(step.titleEn, step.titleZh)}
                      className={`relative w-full rounded-[2rem] border-2 ${i % 2 === 0 ? "border-secondary/25" : "border-primary/25"} shadow-xl`}
                    />
                  </motion.div>
                </div>

                {/* Content */}
                <div className={`flex-1 ${isEven ? "lg:text-left" : "lg:text-right"} text-center`}>
                  <div className={`inline-flex items-center gap-3 mb-4 ${isEven ? "" : "lg:flex-row-reverse"}`}>
                    <span className="text-3xl">{step.emoji}</span>
                    <span className={`text-5xl font-bold ${i % 2 === 0 ? "text-secondary" : "text-primary"} opacity-20`}>
                      {step.stepEn}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                    {t(step.titleEn, step.titleZh)}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed max-w-md mx-auto lg:mx-0 text-lg">
                    {t(step.descEn, step.descZh)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bento Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-28 max-w-5xl mx-auto"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px] md:auto-rows-[200px]">
            {/* Large: Soul Map mockup */}
            <div className="col-span-2 row-span-2 relative rounded-3xl border-2 border-secondary/20 bg-gradient-to-br from-card to-secondary/5 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.img
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  src={screenSoulmap}
                  alt="Soul Map"
                  className="w-44 sm:w-52 drop-shadow-2xl"
                />
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-sm font-bold text-secondary">
                  {t("Your aesthetic, decoded. ✨", "解構你嘅專屬美學 ✨")}
                </p>
              </div>
            </div>

            {/* Stat blocks */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="rounded-3xl border-2 border-primary/20 bg-gradient-to-br from-card to-primary/5 p-6 flex flex-col justify-between"
            >
              <span className="text-3xl">🧠</span>
              <div>
                <div className="text-2xl font-bold gradient-text-orange">16</div>
                <div className="text-xs text-muted-foreground font-semibold">{t("Personality Types", "性格類型")}</div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="rounded-3xl border-2 border-secondary/20 bg-gradient-to-br from-card to-secondary/5 p-6 flex flex-col justify-between"
            >
              <span className="text-3xl">📍</span>
              <div>
                <div className="text-2xl font-bold gradient-text-blue">500+</div>
                <div className="text-xs text-muted-foreground font-semibold">{t("Hidden Spots", "隱藏景點")}</div>
              </div>
            </motion.div>

            {/* Challenge screen */}
            <div className="rounded-3xl border-2 border-primary/20 bg-gradient-to-br from-card to-primary/5 overflow-hidden relative">
              <motion.img
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                src={screenChallenge}
                alt="Challenges"
                className="absolute inset-0 w-full h-full object-cover object-top opacity-50 scale-110"
              />
              <div className="absolute bottom-3 left-3">
                <span className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">{t("QUESTS", "任務")} 🗺️</span>
              </div>
            </div>

            {/* Vlog stat */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="rounded-3xl border-2 border-border bg-card p-6 flex flex-col justify-between"
            >
              <span className="text-3xl">🎬</span>
              <div>
                <div className="text-2xl font-bold gradient-text-orange">∞</div>
                <div className="text-xs text-muted-foreground font-semibold">{t("Memories Saved", "已儲存回憶")}</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AppExperienceSection;
