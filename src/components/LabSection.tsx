import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { Brain, Fingerprint, MapPin } from "lucide-react";

const tiers = [
  {
    icon: Brain,
    titleEn: "Psychological Analysis",
    titleZh: "心理分析",
    descEn: "The 5-Sense Test & Personality Mapping (MBTI/DISC). We decode how you experience the world.",
    descZh: "五感測試 & 性格測繪（MBTI/DISC）。我哋解碼你點樣感受世界。",
  },
  {
    icon: Fingerprint,
    titleEn: "Digital DNA",
    titleZh: "數碼 DNA",
    descEn: "Analyzing your saved posts, color palettes, and music tastes via NLP. Your digital footprint is your travel blueprint.",
    descZh: "通過 NLP 分析你嘅收藏帖文、色彩偏好同音樂品味。你嘅數碼足跡就係你嘅旅行藍圖。",
  },
  {
    icon: MapPin,
    titleEn: "Sidetrack Matching",
    titleZh: "Sidetrack 配對",
    descEn: "Finding hidden spots that match your internal aesthetic. Not tourist traps—soul destinations.",
    descZh: "搵出符合你內在審美嘅隱藏景點。唔係打卡位——係靈魂目的地。",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, type: "spring" as const, stiffness: 100 },
  }),
};

const LabSection = () => {
  const { t } = useLang();

  return (
    <section id="lab" className="relative py-24 tech-grid noise-overlay">
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-secondary tracking-widest uppercase">
            {t("// The Analysis Engine", "// 分析引擎")}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4 gradient-text-blue">
            {t("The Goofly Lab", "Goofly 實驗室")}
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed">
            {t(
              "We don't just look at where you want to go. We look at the music you save, the colors you love, and the '5-Sense' profile only you have. We decode your aesthetic to find your next escape.",
              "我哋唔只睇你想去邊。透過分析你儲低嘅相、鍾意嘅音樂同埋色調，加上五感測試，我哋會解構出你專屬嘅美學，幫你搵到最 Match 嘅秘景。"
            )}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.titleEn}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{ scale: 1.03, transition: { type: "spring", stiffness: 300 } }}
              className="tech-card group cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4 group-hover:glow-blue transition-shadow">
                <tier.icon className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-2">{t(tier.titleEn, tier.titleZh)}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t(tier.descEn, tier.descZh)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LabSection;
