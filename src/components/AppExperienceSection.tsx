import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { useCms } from "@/hooks/useCms";
import screenSensetest from "@/assets/screen-sensetest.png";
import screenSoulmap from "@/assets/screen-soulmap.png";
import screenChallenge from "@/assets/screen-challenge.png";
import screenMemory from "@/assets/screen-memory.png";

const steps = [
  {
    screen: screenSensetest,
    emoji: "🎯",
    stepLabel: "Step 1",
    stepLabelZh: "第 1 步",
    titleEn: "The Vibe Check",
    titleZh: "Vibe 大檢測",
    descEn: "We map your personality and analyze the music/colors you love to decode your digital DNA.",
    descZh: "我哋捕捉你嘅性格，分析你鍾意嘅音樂同色彩，解碼你嘅數碼 DNA。",
  },
  {
    screen: screenSoulmap,
    emoji: "🧬",
    stepLabel: "Step 2",
    stepLabelZh: "第 2 步",
    titleEn: "The Sidetrack Map",
    titleZh: "秘境地圖",
    descEn: "Your custom mission starts here. No tourist traps—just hidden gems matched to your aesthetic.",
    descZh: "你嘅專屬任務由呢度開始。冇打卡位——只有配對你美學嘅隱藏寶藏。",
  },
  {
    screen: screenChallenge,
    emoji: "🗺️",
    stepLabel: "Step 3",
    stepLabelZh: "第 3 步",
    titleEn: "Sidetrack Missions",
    titleZh: "秘境任務",
    descEn: "Hidden gems and secret spots matched to your personality. No tourist traps.",
    descZh: "配對你性格嘅隱藏寶藏同秘密景點。絕對唔係打卡位。",
  },
  {
    screen: screenMemory,
    emoji: "🎬",
    stepLabel: "Step 4",
    stepLabelZh: "第 4 步",
    titleEn: "Auto Vlog",
    titleZh: "自動 Vlog",
    descEn: "Your memories, auto-edited into a cinematic recap with the perfect soundtrack.",
    descZh: "你嘅回憶，自動剪輯成有完美配樂嘅電影級回顧。",
  },
];

/* Bubbly airplane sticker */
const StickerAirplane = () => (
  <svg viewBox="0 0 120 100" className="w-full h-full">
    <ellipse cx="55" cy="50" rx="40" ry="16" fill="hsl(189 72% 73%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M95 50 Q110 48 105 55 Q98 56 95 54Z" fill="hsl(24 100% 56%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M45 50 L55 20 L65 50Z" fill="hsl(24 100% 56%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M20 50 L10 25 L30 42Z" fill="hsl(189 72% 73%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M18 48 L8 60 L28 54Z" fill="hsl(24 100% 56%)" stroke="hsl(220 20% 15%)" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="50" cy="47" r="3.5" fill="hsl(0 0% 100%)" stroke="hsl(220 20% 15%)" strokeWidth="1.5" />
    <circle cx="60" cy="47" r="3.5" fill="hsl(0 0% 100%)" stroke="hsl(220 20% 15%)" strokeWidth="1.5" />
    <circle cx="70" cy="47" r="3.5" fill="hsl(0 0% 100%)" stroke="hsl(220 20% 15%)" strokeWidth="1.5" />
    <circle cx="8" cy="55" r="5" fill="hsl(0 0% 100%)" opacity="0.6" />
    <circle cx="2" cy="50" r="4" fill="hsl(0 0% 100%)" opacity="0.4" />
  </svg>
);

/* Mission Accomplished stamp sticker */
const StickerMissionAccomplished = () => (
  <svg viewBox="0 0 120 120" className="w-full h-full">
    <circle cx="60" cy="60" r="52" fill="none" stroke="hsl(24 100% 56%)" strokeWidth="4" strokeDasharray="8 4" />
    <circle cx="60" cy="60" r="44" fill="hsl(24 100% 56% / 0.1)" stroke="hsl(24 100% 56%)" strokeWidth="2" />
    <text x="60" y="50" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="11" fill="hsl(24 100% 56%)">MISSION</text>
    <text x="60" y="66" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="9" fill="hsl(24 100% 56%)">ACCOMPLISHED</text>
    <text x="60" y="82" textAnchor="middle" fontSize="16">✅</text>
  </svg>
);

/* Compass sticker */
const StickerCompass = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <circle cx="50" cy="50" r="42" fill="hsl(0 0% 100%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" />
    <circle cx="50" cy="50" r="36" fill="hsl(189 72% 93%)" stroke="hsl(189 72% 73%)" strokeWidth="1.5" />
    <text x="50" y="22" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="10" fill="hsl(24 100% 56%)">N</text>
    <text x="50" y="86" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="600" fontSize="9" fill="hsl(220 10% 45%)">S</text>
    <text x="18" y="54" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="600" fontSize="9" fill="hsl(220 10% 45%)">W</text>
    <text x="82" y="54" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="600" fontSize="9" fill="hsl(220 10% 45%)">E</text>
    <polygon points="50,20 45,50 50,46 55,50" fill="hsl(24 100% 56%)" stroke="hsl(220 20% 15%)" strokeWidth="1" />
    <polygon points="50,80 45,50 50,54 55,50" fill="hsl(189 72% 73%)" stroke="hsl(220 20% 15%)" strokeWidth="1" />
    <circle cx="50" cy="50" r="4" fill="hsl(0 0% 100%)" stroke="hsl(220 20% 15%)" strokeWidth="2" />
  </svg>
);

/* Hand-drawn dashed arrow curving between phones */
const CurvedArrow = ({ flip }: { flip?: boolean }) => (
  <svg
    viewBox="0 0 80 60"
    className={`w-16 lg:w-20 text-primary ${flip ? "scale-x-[-1]" : ""}`}
    fill="none"
  >
    <path
      d="M5 45 C15 10, 55 10, 70 35"
      stroke="hsl(24 100% 56%)"
      strokeWidth="2.5"
      strokeDasharray="6 4"
      strokeLinecap="round"
      fill="none"
    />
    {/* Arrowhead */}
    <path
      d="M65 28 L72 36 L63 38"
      stroke="hsl(24 100% 56%)"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

const AppExperienceSection = () => {
  const { t } = useLang();
  const { c } = useCms();

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-background">
      {/* Large sky-blue blob backgrounds */}
      <div className="absolute top-[10%] left-[5%] w-[400px] h-[350px] bg-secondary/15 rounded-[40%_60%_55%_45%/50%_40%_60%_50%] blur-[60px]" />
      <div className="absolute top-[20%] right-[3%] w-[350px] h-[300px] bg-secondary/12 rounded-[55%_45%_50%_50%/45%_55%_45%_55%] blur-[50px]" />
      <div className="absolute bottom-[5%] left-[15%] w-[450px] h-[380px] bg-secondary/10 rounded-[45%_55%_60%_40%/55%_45%_40%_60%] blur-[70px]" />
      <div className="absolute bottom-[15%] right-[10%] w-[300px] h-[280px] bg-primary/5 rounded-[60%_40%_45%_55%/40%_60%_55%_45%] blur-[50px]" />

      {/* Floating stickers — airplane near step 1, mission stamp near step 4 */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [-8, 5, -8] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[22%] left-[2%] lg:left-[8%] w-20 sm:w-28 pointer-events-none hidden sm:block z-20"
      >
        <StickerAirplane />
      </motion.div>
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [5, -5, 5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute top-[18%] right-[2%] lg:right-[6%] w-18 sm:w-24 pointer-events-none hidden sm:block z-20"
      >
        <StickerMissionAccomplished />
      </motion.div>
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[12%] left-[4%] w-14 sm:w-20 pointer-events-none hidden lg:block z-20"
      >
        <StickerCompass />
      </motion.div>

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-sm font-bold text-secondary tracking-widest uppercase">
            ✨ {c("journey_label", "Your Journey", "你嘅旅程")}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4">
            {c("journey_title_1", "The Future of Travel is ", "旅行嘅未來係")}
            <span className="gradient-text-orange">{c("journey_title_2", "Personal", "個人化")}</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-lg">
            {c("journey_desc", "Four easy steps from stranger to soulmate destination. 🚀", "四步，從陌生人到靈魂目的地。🚀")}
          </p>
        </motion.div>

        {/* Phone strip with arrows */}
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-4 lg:gap-0">
            {steps.map((step, i) => (
              <div key={step.stepLabel} className="flex items-center">
                {/* Phone card */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.15, type: "spring", stiffness: 80 }}
                  className="flex flex-col items-center text-center relative"
                >
                  {/* Bubbly Step label */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`mb-4 px-5 py-2 rounded-full font-display font-bold text-sm shadow-sm ${
                      i % 2 === 0
                        ? "bg-secondary/20 text-secondary border-2 border-secondary/30"
                        : "bg-primary/15 text-primary border-2 border-primary/25"
                    }`}
                  >
                    {t(step.stepLabel, step.stepLabelZh)}
                  </motion.div>

                  {/* Phone mockup with blob background */}
                  <div className="relative w-40 sm:w-44 lg:w-44 mb-5" style={{ aspectRatio: "9 / 19.5" }}>
                    {/* Sky blue blob behind phone */}
                    <div
                      className="absolute -inset-6 blur-[30px] opacity-40"
                      style={{
                        background: i % 2 === 0
                          ? "radial-gradient(ellipse at center, hsl(189 72% 73% / 0.5), transparent 70%)"
                          : "radial-gradient(ellipse at center, hsl(24 100% 56% / 0.15), transparent 70%)",
                        borderRadius: "40% 60% 55% 45% / 50% 40% 60% 50%",
                      }}
                    />
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{
                        duration: 4 + i * 0.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.25,
                      }}
                      className="relative w-full h-full"
                    >
                      {/* Thin bezel iPhone frame */}
                      <div className="absolute -inset-[3px] rounded-[2rem] bg-foreground/90 shadow-xl" />
                      <div className="absolute inset-0 rounded-[1.85rem] overflow-hidden bg-background">
                        {/* Notch */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-foreground/90 rounded-b-2xl z-10" />
                        <img
                          src={step.screen}
                          alt={t(step.titleEn, step.titleZh)}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </motion.div>
                  </div>

                  {/* Caption directly under phone */}
                  <span className="text-2xl mb-1">{step.emoji}</span>
                  <h3 className="text-lg font-bold font-display text-foreground mb-1">
                    {t(step.titleEn, step.titleZh)}
                  </h3>
                  <p className="text-muted-foreground text-xs leading-relaxed max-w-[200px]">
                    {t(step.descEn, step.descZh)}
                  </p>
                </motion.div>

                {/* Curved dashed arrow between phones (not after last) */}
                {i < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.15 }}
                    className="hidden lg:flex items-center mx-1 mt-[-60px]"
                  >
                    <CurvedArrow />
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppExperienceSection;
