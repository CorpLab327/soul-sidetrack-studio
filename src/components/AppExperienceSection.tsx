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
    stepEn: "01",
    titleEn: "Your Personalised Profile",
    titleZh: "你嘅個人檔案",
    descEn: "Fun interactive sliders that capture your vibe. No right answers—just your energy.",
    descZh: "超好玩嘅互動滑桿捕捉你嘅 Vibe。冇標準答案——只有你嘅能量。",
  },
  {
    screen: screenSoulmap,
    emoji: "🧬",
    stepEn: "02",
    titleEn: "Your Aesthetic Profile",
    titleZh: "你嘅美學檔案",
    descEn: "We decode your color palette, music taste, and aesthetic into a unique travel DNA.",
    descZh: "我哋解碼你嘅色彩偏好、音樂品味同美學，變成獨一無二嘅旅行 DNA。",
  },
  {
    screen: screenChallenge,
    emoji: "🗺️",
    stepEn: "03",
    titleEn: "Sidetrack Map",
    titleZh: "秘境地圖",
    descEn: "Hidden gems and secret spots matched to your personality. No tourist traps.",
    descZh: "配對你性格嘅隱藏寶藏同秘密景點。絕對唔係打卡位。",
  },
  {
    screen: screenMemory,
    emoji: "🎬",
    stepEn: "04",
    titleEn: "Auto Vlog",
    titleZh: "自動 Vlog",
    descEn: "Your memories, auto-edited into a cinematic recap with the perfect soundtrack.",
    descZh: "你嘅回憶，自動剪輯成有完美配樂嘅電影級回顧。",
  },
];

/* SVG streetwear stickers */
const StickerAirplane = () => (
  <svg viewBox="0 0 120 100" className="w-full h-full">
    <g>
      {/* Body */}
      <ellipse cx="55" cy="50" rx="40" ry="16" fill="hsl(189 72% 73%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Nose */}
      <path d="M95 50 Q110 48 105 55 Q98 56 95 54Z" fill="hsl(24 100% 56%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Wing */}
      <path d="M45 50 L55 20 L65 50Z" fill="hsl(24 100% 56%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Tail */}
      <path d="M20 50 L10 25 L30 42Z" fill="hsl(189 72% 73%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Tail fin */}
      <path d="M18 48 L8 60 L28 54Z" fill="hsl(24 100% 56%)" stroke="hsl(220 20% 15%)" strokeWidth="2" strokeLinejoin="round" />
      {/* Windows */}
      <circle cx="50" cy="47" r="3.5" fill="hsl(0 0% 100%)" stroke="hsl(220 20% 15%)" strokeWidth="1.5" />
      <circle cx="60" cy="47" r="3.5" fill="hsl(0 0% 100%)" stroke="hsl(220 20% 15%)" strokeWidth="1.5" />
      <circle cx="70" cy="47" r="3.5" fill="hsl(0 0% 100%)" stroke="hsl(220 20% 15%)" strokeWidth="1.5" />
      <circle cx="80" cy="48" r="3" fill="hsl(0 0% 100%)" stroke="hsl(220 20% 15%)" strokeWidth="1.5" />
      {/* Trail clouds */}
      <circle cx="8" cy="55" r="5" fill="hsl(0 0% 100%)" opacity="0.6" />
      <circle cx="2" cy="50" r="4" fill="hsl(0 0% 100%)" opacity="0.4" />
    </g>
  </svg>
);

const StickerLuggageTag = () => (
  <svg viewBox="0 0 80 110" className="w-full h-full">
    {/* Tag body */}
    <rect x="10" y="20" width="60" height="80" rx="10" fill="hsl(24 100% 56%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" />
    {/* Hole */}
    <circle cx="40" cy="14" r="7" fill="hsl(0 0% 100%)" stroke="hsl(220 20% 15%)" strokeWidth="2" />
    <circle cx="40" cy="14" r="3" fill="hsl(30 30% 98%)" />
    {/* String loop */}
    <path d="M40 7 Q40 0 46 2 Q50 4 48 8" fill="none" stroke="hsl(220 20% 15%)" strokeWidth="2" />
    {/* White label area */}
    <rect x="18" y="35" width="44" height="28" rx="4" fill="hsl(0 0% 100%)" />
    {/* GOOFLY text */}
    <text x="40" y="54" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="11" fill="hsl(24 100% 56%)">GOOFLY</text>
    {/* Barcode lines */}
    <g opacity="0.3">
      <rect x="22" y="70" width="2" height="14" fill="hsl(220 20% 15%)" />
      <rect x="26" y="70" width="3" height="14" fill="hsl(220 20% 15%)" />
      <rect x="31" y="70" width="1.5" height="14" fill="hsl(220 20% 15%)" />
      <rect x="34" y="70" width="3" height="14" fill="hsl(220 20% 15%)" />
      <rect x="39" y="70" width="2" height="14" fill="hsl(220 20% 15%)" />
      <rect x="43" y="70" width="1.5" height="14" fill="hsl(220 20% 15%)" />
      <rect x="46" y="70" width="3" height="14" fill="hsl(220 20% 15%)" />
      <rect x="51" y="70" width="2" height="14" fill="hsl(220 20% 15%)" />
      <rect x="55" y="70" width="1.5" height="14" fill="hsl(220 20% 15%)" />
    </g>
  </svg>
);

const StickerCompass = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <circle cx="50" cy="50" r="42" fill="hsl(0 0% 100%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" />
    <circle cx="50" cy="50" r="36" fill="hsl(189 72% 93%)" stroke="hsl(189 72% 73%)" strokeWidth="1.5" />
    {/* Cardinal points */}
    <text x="50" y="22" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="10" fill="hsl(24 100% 56%)">N</text>
    <text x="50" y="86" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="600" fontSize="9" fill="hsl(220 10% 45%)">S</text>
    <text x="18" y="54" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="600" fontSize="9" fill="hsl(220 10% 45%)">W</text>
    <text x="82" y="54" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="600" fontSize="9" fill="hsl(220 10% 45%)">E</text>
    {/* Needle */}
    <polygon points="50,20 45,50 50,46 55,50" fill="hsl(24 100% 56%)" stroke="hsl(220 20% 15%)" strokeWidth="1" />
    <polygon points="50,80 45,50 50,54 55,50" fill="hsl(189 72% 73%)" stroke="hsl(220 20% 15%)" strokeWidth="1" />
    <circle cx="50" cy="50" r="4" fill="hsl(0 0% 100%)" stroke="hsl(220 20% 15%)" strokeWidth="2" />
  </svg>
);

const StickerCloud = () => (
  <svg viewBox="0 0 120 70" className="w-full h-full">
    <g>
      <ellipse cx="60" cy="42" rx="45" ry="22" fill="hsl(0 0% 100%)" stroke="hsl(189 72% 73%)" strokeWidth="2.5" />
      <ellipse cx="40" cy="32" rx="22" ry="18" fill="hsl(0 0% 100%)" stroke="hsl(189 72% 73%)" strokeWidth="2.5" />
      <ellipse cx="70" cy="30" rx="20" ry="17" fill="hsl(0 0% 100%)" stroke="hsl(189 72% 73%)" strokeWidth="2.5" />
      <ellipse cx="55" cy="22" rx="16" ry="14" fill="hsl(0 0% 100%)" stroke="hsl(189 72% 73%)" strokeWidth="2.5" />
      {/* Fill center to hide inner strokes */}
      <ellipse cx="55" cy="38" rx="38" ry="18" fill="hsl(0 0% 100%)" />
      <ellipse cx="55" cy="30" rx="30" ry="16" fill="hsl(0 0% 100%)" />
    </g>
  </svg>
);

const stickers = [
  { Component: StickerAirplane, className: "w-24 sm:w-32 top-8 left-[5%] -rotate-12", delay: 0 },
  { Component: StickerLuggageTag, className: "w-14 sm:w-20 top-16 right-[8%] rotate-[15deg]", delay: 0.5 },
  { Component: StickerCompass, className: "w-16 sm:w-20 bottom-[30%] left-[3%] rotate-[8deg]", delay: 1 },
  { Component: StickerCloud, className: "w-20 sm:w-28 top-[18%] right-[3%] rotate-[-5deg]", delay: 0.3 },
  { Component: StickerCloud, className: "w-16 sm:w-24 bottom-[15%] right-[6%] rotate-[10deg]", delay: 0.8 },
  { Component: StickerAirplane, className: "w-20 sm:w-28 bottom-[10%] left-[8%] rotate-[20deg] scale-x-[-1]", delay: 1.2 },
];

const AppExperienceSection = () => {
  const { t } = useLang();
  const { c } = useCms();

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-gradient-to-b from-background via-card to-background">
      {/* Scattered Streetwear Stickers */}
      {stickers.map((sticker, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
          whileInView={{ opacity: 0.18, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: sticker.delay, type: "spring" }}
          className={`absolute pointer-events-none ${sticker.className}`}
        >
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [0, 3, -3, 0] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
          >
            <sticker.Component />
          </motion.div>
        </motion.div>
      ))}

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

        {/* Horizontal Phone Strip */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          {/* Connecting line behind phones */}
          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-1/2 w-[70%] h-0.5 bg-gradient-to-r from-secondary/20 via-primary/30 to-secondary/20 rounded-full" style={{ zIndex: 0 }} />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 items-start">
            {steps.map((step, i) => (
              <motion.div
                key={step.stepEn}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.15, type: "spring", stiffness: 80 }}
                className="flex flex-col items-center text-center relative z-10"
              >
                {/* Step number badge */}
                <div className={`mb-4 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 ${
                  i % 2 === 0
                    ? "bg-secondary/10 border-secondary/30 text-secondary"
                    : "bg-primary/10 border-primary/30 text-primary"
                }`}>
                  {step.stepEn}
                </div>

                {/* Phone mockup — uniform size with fixed aspect ratio */}
                <div className="relative w-40 sm:w-44 lg:w-48 mb-6" style={{ aspectRatio: "9 / 19.5" }}>
                  <div className={`absolute -inset-4 blur-[40px] rounded-full ${
                    i % 2 === 0 ? "bg-secondary/10" : "bg-primary/10"
                  }`} />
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
                    <div className={`absolute -inset-1 rounded-[2rem] ${
                      i % 2 === 0
                        ? "bg-gradient-to-br from-secondary/20 to-secondary/5"
                        : "bg-gradient-to-br from-primary/20 to-primary/5"
                    } blur-sm`} />
                    <img
                      src={step.screen}
                      alt={t(step.titleEn, step.titleZh)}
                      className={`relative w-full h-full object-cover object-top rounded-[1.75rem] border-2 ${
                        i % 2 === 0 ? "border-secondary/20" : "border-primary/20"
                      } shadow-lg`}
                    />
                  </motion.div>
                </div>

                {/* Label */}
                <span className="text-2xl mb-2">{step.emoji}</span>
                <h3 className="text-lg sm:text-xl font-bold mb-2">
                  {t(step.titleEn, step.titleZh)}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-[220px]">
                  {t(step.descEn, step.descZh)}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AppExperienceSection;
