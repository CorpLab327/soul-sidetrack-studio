import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { useCms } from "@/hooks/useCms";
import { Film, Music, Camera, Sparkles } from "lucide-react";
import phoneMockup from "@/assets/phone-mockup.png";

const AutoVlogSection = () => {
  const { t } = useLang();
  const { c } = useCms();

  return (
    <section id="auto-vlog" className="py-24 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-20 right-0 w-80 h-80 bg-secondary/8 rounded-full blur-3xl" />

      {/* Floating music notes */}
      <motion.div
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-32 left-[8%] text-3xl hidden lg:block"
      >
        🎶
      </motion.div>
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-32 right-[12%] text-3xl hidden lg:block"
      >
        📹
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute top-48 right-[25%] text-2xl hidden lg:block"
      >
        🎬
      </motion.div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          {/* Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 60 }}
            className="flex justify-center order-2 lg:order-1"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute -inset-6 blur-[60px] rounded-full bg-gradient-to-br from-secondary/15 to-primary/10" />
              <div className="absolute -inset-1.5 rounded-[2.5rem] bg-gradient-to-br from-secondary/30 to-primary/20 blur-sm" />
              <img
                src={phoneMockup}
                alt={t("Auto vlog editor preview", "自動 Vlog 編輯器預覽")}
                className="relative w-60 sm:w-72 drop-shadow-2xl"
              />
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center shadow-lg cursor-pointer glow-orange"
                >
                  <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[16px] border-l-primary-foreground border-b-[10px] border-b-transparent ml-1" />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, type: "spring" }}
            className="order-1 lg:order-2"
          >
            <span className="text-sm font-bold text-primary tracking-widest uppercase">
              🎥 {c("vlog_label", "Auto-Magic Vlogs", "影片自動生成")}
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-6">
              {c("vlog_title_1", "You live it.", "你負責玩。")}{" "}
              <span className="gradient-text-orange">{c("vlog_title_2", "We edit it.", "我哋剪。")}</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
              {c("vlog_desc", "You just live in the moment and take pics. We'll stitch them together into a cinematic recap with the perfect soundtrack. ✨", "你負責玩同打卡，高飛幫你自動剪接加埋配樂，超有 Feel 嘅 Vlog 一 Click 搞掂！✨")}
            </p>

            <div className="space-y-4">
              {[
                { icon: Camera, emoji: "📸", en: "Snap photos & clips as you go", zh: "邊玩邊影相拍片" },
                { icon: Sparkles, emoji: "✨", en: "AI auto-edits into a cinematic vlog", zh: "AI 自動剪成電影級 Vlog" },
                { icon: Music, emoji: "🎵", en: "Perfect vibe-matched soundtrack", zh: "完美配對你 Vibe 嘅配樂" },
              ].map((f) => (
                <motion.div
                  key={f.en}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-card transition-colors"
                >
                  <span className="text-2xl">{f.emoji}</span>
                  <span className="font-medium">{t(f.en, f.zh)}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AutoVlogSection;
