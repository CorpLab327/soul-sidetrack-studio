import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { Sparkles, Brain, Map, Film, ChevronRight } from "lucide-react";
import screenSensetest from "@/assets/screen-sensetest.png";
import screenSoulmap from "@/assets/screen-soulmap.png";
import screenChallenge from "@/assets/screen-challenge.png";
import screenMemory from "@/assets/screen-memory.png";

const steps = [
  {
    screen: screenSensetest,
    icon: Sparkles,
    stepEn: "01",
    titleEn: "The 5-Sense Test",
    titleZh: "五感測試",
    descEn: "Interactive sliders that capture how you see, hear, touch, taste, and smell the world. No right answers—just your vibe.",
    descZh: "互動滑桿捕捉你點樣睇、聽、摸、嚐同聞呢個世界。冇標準答案——只有你嘅 Vibe。",
    glowClass: "glow-blue",
    accentColor: "text-secondary",
    borderColor: "border-secondary/30",
  },
  {
    screen: screenSoulmap,
    icon: Brain,
    stepEn: "02",
    titleEn: "Your Soul Map",
    titleZh: "你嘅靈魂地圖",
    descEn: "AI decodes your aesthetic profile with NLP keywords, color palettes, and music DNA. This is your digital fingerprint.",
    descZh: "AI 用 NLP 關鍵字、色彩組合同音樂 DNA 解碼你嘅美學檔案。呢個就係你嘅數碼指紋。",
    glowClass: "glow-orange",
    accentColor: "text-primary",
    borderColor: "border-primary/30",
  },
  {
    screen: screenChallenge,
    icon: Map,
    stepEn: "03",
    titleEn: "Sidetrack Challenges",
    titleZh: "偏門挑戰",
    descEn: "Your personalized quest log. Hidden gems, secret spots, and missions designed just for your personality type.",
    descZh: "你嘅專屬任務日誌。隱藏寶藏、秘密景點同為你性格度身訂造嘅任務。",
    glowClass: "glow-blue",
    accentColor: "text-secondary",
    borderColor: "border-secondary/30",
  },
  {
    screen: screenMemory,
    icon: Film,
    stepEn: "04",
    titleEn: "Auto Vlog Editor",
    titleZh: "自動 Vlog 剪輯",
    descEn: "Your raw footage, transformed. AI synthesizes your memories into a cinematic vlog with a vibe-matched soundtrack.",
    descZh: "你嘅原始素材，華麗變身。AI 將你嘅回憶合成一條配上 Vibe 原聲帶嘅電影級 Vlog。",
    glowClass: "glow-orange",
    accentColor: "text-primary",
    borderColor: "border-primary/30",
  },
];

const AppExperienceSection = () => {
  const { t } = useLang();

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="font-mono text-sm text-secondary tracking-widest uppercase">
            {t("// Your Journey", "// 你嘅旅程")}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4">
            {t("The Future of Travel is ", "旅行嘅未來係")}
            <span className="gradient-text-orange">{t("Personal", "個人化")}</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            {t(
              "Four steps from stranger to soulmate destination.",
              "四步，從陌生人到靈魂目的地。"
            )}
          </p>
        </motion.div>

        {/* Process Scroll - Alternating Layout */}
        <div className="max-w-6xl mx-auto space-y-32">
          {steps.map((step, i) => {
            const isEven = i % 2 === 0;
            return (
              <motion.div
                key={step.stepEn}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, type: "spring" as const, stiffness: 60 }}
                className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-12 lg:gap-20`}
              >
                {/* Phone Mockup */}
                <div className="relative flex-shrink-0">
                  {/* Glow effect */}
                  <div className={`absolute inset-0 blur-[60px] rounded-full ${i % 2 === 0 ? "bg-secondary/15" : "bg-primary/15"}`} />
                  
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
                    {/* Phone frame glow ring */}
                    <div className={`absolute -inset-2 rounded-[2.5rem] ${i % 2 === 0 ? "bg-gradient-to-br from-secondary/20 to-secondary/5" : "bg-gradient-to-br from-primary/20 to-primary/5"} blur-sm`} />
                    <img
                      src={step.screen}
                      alt={t(step.titleEn, step.titleZh)}
                      className={`relative w-56 sm:w-64 rounded-[2rem] border-2 ${step.borderColor} shadow-2xl`}
                    />
                  </motion.div>
                </div>

                {/* Content */}
                <div className={`flex-1 ${isEven ? "lg:text-left" : "lg:text-right"} text-center`}>
                  <div className={`inline-flex items-center gap-3 mb-4 ${isEven ? "" : "lg:flex-row-reverse"}`}>
                    <span className={`text-5xl font-bold ${step.accentColor} opacity-20 font-mono`}>
                      {step.stepEn}
                    </span>
                    <div className={`w-10 h-10 rounded-xl ${i % 2 === 0 ? "bg-secondary/10" : "bg-primary/10"} flex items-center justify-center`}>
                      <step.icon className={`w-5 h-5 ${step.accentColor}`} />
                    </div>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                    {t(step.titleEn, step.titleZh)}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed max-w-md mx-auto lg:mx-0">
                    {t(step.descEn, step.descZh)}
                  </p>

                  {i < steps.length - 1 && (
                    <div className={`hidden lg:flex mt-8 ${isEven ? "" : "justify-end"}`}>
                      <motion.div
                        animate={{ x: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className={`flex items-center gap-2 ${step.accentColor} opacity-40`}
                      >
                        <span className="text-xs font-mono">{t("NEXT", "下一步")}</span>
                        <ChevronRight className="w-4 h-4" />
                      </motion.div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bento Grid Feature Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-32 max-w-5xl mx-auto"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px] md:auto-rows-[200px]">
            {/* Large: Soul Map mockup */}
            <div className="col-span-2 row-span-2 relative rounded-2xl border border-secondary/20 bg-gradient-to-br from-card to-secondary/5 overflow-hidden group">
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
                <p className="text-xs font-mono text-secondary">
                  {t("Your aesthetic, decoded.", "解構你嘅專屬美學")}
                </p>
              </div>
            </div>

            {/* Stat block */}
            <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-card to-primary/5 p-6 flex flex-col justify-between">
              <Brain className="w-6 h-6 text-primary" />
              <div>
                <div className="text-2xl font-bold gradient-text-orange">16</div>
                <div className="text-xs text-muted-foreground font-mono">{t("Personality Types", "性格類型")}</div>
              </div>
            </div>

            {/* Stat block */}
            <div className="rounded-2xl border border-secondary/20 bg-gradient-to-br from-card to-secondary/5 p-6 flex flex-col justify-between">
              <Map className="w-6 h-6 text-secondary" />
              <div>
                <div className="text-2xl font-bold gradient-text-blue">500+</div>
                <div className="text-xs text-muted-foreground font-mono">{t("Hidden Spots", "隱藏景點")}</div>
              </div>
            </div>

            {/* Challenge screen */}
            <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-card to-primary/5 overflow-hidden relative">
              <motion.img
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                src={screenChallenge}
                alt="Challenges"
                className="absolute inset-0 w-full h-full object-cover object-top opacity-60 scale-110"
              />
              <div className="absolute bottom-3 left-3">
                <span className="text-xs font-mono text-primary font-bold">{t("QUESTS", "任務")}</span>
              </div>
            </div>

            {/* Vlog stat */}
            <div className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-between">
              <Film className="w-6 h-6 text-primary" />
              <div>
                <div className="text-2xl font-bold gradient-text-orange">∞</div>
                <div className="text-xs text-muted-foreground font-mono">{t("Memories Saved", "已儲存回憶")}</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AppExperienceSection;
