import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { useCms } from "@/hooks/useCms";
import { Eye, Ear, Hand, UtensilsCrossed, Wind } from "lucide-react";

const senses = [
  { icon: Eye, en: "Sight", zh: "視覺", emoji: "👁️", descEn: "Neon alleys or golden sunsets?", descZh: "霓虹小巷定金色日落？" },
  { icon: Ear, en: "Sound", zh: "聽覺", emoji: "🎧", descEn: "Lo-fi beats or city buzz?", descZh: "Lo-fi 節拍定城市嘈雜？" },
  { icon: Hand, en: "Touch", zh: "觸覺", emoji: "✋", descEn: "Rough cobblestones or smooth sand?", descZh: "粗糙石路定細滑沙灘？" },
  { icon: UtensilsCrossed, en: "Taste", zh: "味覺", emoji: "🍜", descEn: "Street stall spice or rooftop cocktail?", descZh: "街邊小食定天台 Cocktail？" },
  { icon: Wind, en: "Smell", zh: "嗅覺", emoji: "🌸", descEn: "Fresh rain or midnight jasmine?", descZh: "雨後清新定午夜茉莉？" },
];

const VibeCheckSection = () => {
  const { t } = useLang();
  const { c } = useCms();

  return (
    <section id="vibe" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/8 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />

      {/* Travel stickers */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-[6%] text-3xl hidden lg:block"
      >
        🧭
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-24 left-[8%] text-3xl hidden lg:block"
      >
        🌏
      </motion.div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-bold text-secondary tracking-widest uppercase">
            ✨ {c("vibe_label", "The 5-Sense Vibe Check", "五感 Vibe Check")}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4 text-foreground">
            {c("vibe_title_1", "We Read ", "我哋讀懂")}{" "}
            <span className="gradient-text-blue">{c("vibe_title_2", "the Room.", "成個氛圍。")}</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed text-lg">
            {c("vibe_desc", "A few quick, fun questions to map your soul. How do you see the world? We'll find the spots that match.", "睇埋你儲開嘅歌同色調，秒速解構你嘅專屬美學。幾條趣味問題，畫出你嘅靈魂地圖。")}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 max-w-5xl mx-auto">
          {senses.map((s, i) => (
            <motion.div
              key={s.en}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 150 }}
              whileHover={{ scale: 1.08, rotate: 2, transition: { type: "spring", stiffness: 400 } }}
              whileTap={{ scale: 0.92 }}
              className="bg-card rounded-3xl p-6 border-2 border-border hover:border-secondary/40 transition-colors cursor-pointer text-center group shadow-sm hover:shadow-lg"
            >
              <div className="text-4xl mb-3">{s.emoji}</div>
              <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-secondary/20 transition-colors">
                <s.icon className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-bold text-lg mb-1">{t(s.en, s.zh)}</h3>
              <p className="text-xs text-muted-foreground">{t(s.descEn, s.descZh)}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            className="px-8 py-4 rounded-full bg-secondary text-secondary-foreground font-bold text-lg glow-blue btn-bouncy"
          >
            {t("Take the Vibe Check 🎯", "開始 Vibe Check 🎯")}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default VibeCheckSection;
