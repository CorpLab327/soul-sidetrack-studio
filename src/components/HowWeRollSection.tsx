import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";

const StickerPaperPlane = () => (
  <motion.svg
    width="60" height="60" viewBox="0 0 60 60" fill="none"
    animate={{ y: [0, -6, 0], rotate: [0, 5, 0] }}
    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    className="absolute -top-4 -right-4 z-10"
  >
    <path d="M8 48L52 30L8 12L16 28L52 30L16 32L8 48Z" fill="hsl(var(--primary))" opacity="0.85" />
    <path d="M16 28L16 32L52 30L16 28Z" fill="hsl(var(--primary-foreground))" opacity="0.3" />
  </motion.svg>
);

const StickerCamera = () => (
  <motion.svg
    width="56" height="56" viewBox="0 0 56 56" fill="none"
    animate={{ y: [0, 5, 0], rotate: [0, -4, 0] }}
    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
    className="absolute -bottom-3 -left-3 z-10"
  >
    <rect x="6" y="16" width="44" height="30" rx="6" fill="hsl(var(--secondary))" />
    <rect x="18" y="8" width="20" height="10" rx="3" fill="hsl(var(--secondary))" opacity="0.7" />
    <circle cx="28" cy="31" r="10" fill="hsl(var(--primary-foreground))" />
    <circle cx="28" cy="31" r="6" fill="hsl(var(--primary))" opacity="0.6" />
    <circle cx="44" cy="22" r="3" fill="hsl(var(--primary-foreground))" opacity="0.5" />
  </motion.svg>
);

const StickerStar = () => (
  <motion.svg
    width="44" height="44" viewBox="0 0 44 44" fill="none"
    animate={{ rotate: [0, 15, 0], scale: [1, 1.08, 1] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
    className="absolute top-2 -left-5 z-10"
  >
    <path d="M22 2L27 16L42 18L31 28L34 42L22 35L10 42L13 28L2 18L17 16L22 2Z" fill="hsl(var(--orange))" opacity="0.75" />
  </motion.svg>
);

const steps = [
  {
    num: "01",
    titleEn: "Decode Your Vibe",
    titleZh: "解碼你嘅 Vibe",
    descEn: "Take our fun sensory quiz — we'll figure out the colors, sounds, and flavors that make you tick.",
    descZh: "做我哋嘅趣味感官測驗——我哋會搵出令你心動嘅色彩、聲音同味道。",
    sticker: StickerStar,
  },
  {
    num: "02",
    titleEn: "Build Your Map",
    titleZh: "建立你嘅地圖",
    descEn: "We craft a one-of-a-kind mission map loaded with hidden gems that match your energy.",
    descZh: "我哋會打造一張獨一無二嘅任務地圖，載滿配合你能量嘅隱藏寶藏。",
    sticker: StickerPaperPlane,
  },
  {
    num: "03",
    titleEn: "Go Live It",
    titleZh: "出發體驗",
    descEn: "Hit the streets, complete side-quests, and let the app auto-edit your memories into a cinematic vlog.",
    descZh: "踏上街頭，完成支線任務，等 App 自動將你嘅回憶剪輯成電影級 Vlog。",
    sticker: StickerCamera,
  },
];

const HowWeRollSection = () => {
  const { lang } = useLang();

  return (
    <section className="py-20 md:py-28 px-4 bg-muted/40 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-secondary/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-display font-bold text-center text-foreground mb-4"
        >
          {lang === "en" ? "How We Roll 🛼" : "我哋點玩 🛼"}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center text-muted-foreground text-lg mb-14 max-w-xl mx-auto"
        >
          {lang === "en"
            ? "Three steps. Zero boring parts."
            : "三步搞掂。零悶場。"}
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {steps.map((step, i) => {
            const Sticker = step.sticker;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative bg-card rounded-3xl p-8 shadow-md border border-border/50 hover:shadow-lg transition-shadow"
              >
                <Sticker />

                {/* Big number */}
                <span className="block font-display font-bold text-6xl md:text-7xl text-primary/90 leading-none mb-4 select-none">
                  {step.num}
                </span>

                <h3 className="font-display font-bold text-xl md:text-2xl text-foreground mb-3">
                  {lang === "en" ? step.titleEn : step.titleZh}
                </h3>

                <p className="text-muted-foreground text-base leading-relaxed mb-6">
                  {lang === "en" ? step.descEn : step.descZh}
                </p>

                <motion.button
                  whileHover={{ scale: 1.06, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm shadow-md hover:shadow-lg transition-shadow"
                >
                  {lang === "en" ? "Learn More" : "了解更多"}
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowWeRollSection;
