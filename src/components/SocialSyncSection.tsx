import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { useCms } from "@/hooks/useCms";
import { Instagram, Music2, Palette, Link2, Zap } from "lucide-react";

const SocialSyncSection = () => {
  const { t } = useLang();
  const { c } = useCms();

  return (
    <section id="sync" className="py-24 relative overflow-hidden">
      <div className="absolute top-10 right-[10%] w-64 h-64 bg-primary/8 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-[5%] w-80 h-80 bg-secondary/6 rounded-full blur-3xl" />

      {/* Travel floating stickers */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-16 left-[5%] text-3xl hidden lg:block"
      >
        🛫
      </motion.div>
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-20 right-[8%] text-3xl hidden lg:block"
      >
        🏝️
      </motion.div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-bold text-primary tracking-widest uppercase">
            🔗 {c("sync_label", "Sync Your Vibe", "同步你嘅 Vibe")}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4">
            {c("sync_title_1", "Zero Effort, ", "零操作，")}{" "}
            <span className="gradient-text-orange">{c("sync_title_2", "Total Analysis.", "完全解讀。")}</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed text-lg">
            {c("sync_desc", "Just drop your link. We'll decode the music, colors, and vibes you love. No boring forms, just facts.", "條 link 揼落嚟，我哋就知你玩開咩。No forms, just vibes.")}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Social Link Input Mock */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100 }}
            className="bg-card rounded-3xl border-2 border-border p-8 sm:p-10 shadow-sm mb-12"
          >
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
              <div className="flex-1 w-full flex items-center gap-3 px-5 py-4 rounded-2xl bg-background border-2 border-border">
                <Link2 className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                <span className="text-muted-foreground text-sm font-medium">
                  {t("instagram.com/yourhandle", "instagram.com/你嘅帳號")}
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                className="px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold flex items-center gap-2 glow-orange btn-bouncy whitespace-nowrap"
              >
                <Zap className="w-4 h-4" />
                {t("Decode My Vibe", "解碼我嘅 Vibe")}
              </motion.button>
            </div>

            {/* Platform pills */}
            <div className="flex flex-wrap items-center gap-3 justify-center">
              {[
                { icon: Instagram, label: "Instagram", color: "text-primary" },
                { icon: Music2, label: "TikTok", color: "text-secondary" },
                { icon: Palette, label: "Pinterest", color: "text-primary" },
              ].map((p) => (
                <motion.div
                  key={p.label}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-border bg-background cursor-pointer hover:border-primary/30 transition-colors"
                >
                  <p.icon className={`w-4 h-4 ${p.color}`} />
                  <span className="text-sm font-semibold">{p.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* What we decode */}
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                emoji: "🎨",
                titleEn: "Color Palette",
                titleZh: "色彩偏好",
                descEn: "Your saved aesthetic, decoded into a travel color profile.",
                descZh: "你儲低嘅美學，解碼成旅行色彩檔案。",
              },
              {
                emoji: "🎵",
                titleEn: "Music DNA",
                titleZh: "音樂基因",
                descEn: "Your playlists reveal more than you think. We listen.",
                descZh: "你嘅歌單透露嘅嘢比你想像中多。我哋聽到。",
              },
              {
                emoji: "📸",
                titleEn: "Visual Taste",
                titleZh: "視覺品味",
                descEn: "The photos you save paint your perfect destination.",
                descZh: "你儲嘅相片已經畫好你嘅完美目的地。",
              },
            ].map((item, i) => (
              <motion.div
                key={item.titleEn}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring", stiffness: 150 }}
                whileHover={{ scale: 1.05, rotate: 1 }}
                whileTap={{ scale: 0.95 }}
                className="bg-card rounded-3xl p-6 border-2 border-border text-center shadow-sm hover:shadow-md hover:border-primary/20 transition-all cursor-pointer"
              >
                <div className="text-4xl mb-4">{item.emoji}</div>
                <h3 className="font-bold text-lg mb-2">{t(item.titleEn, item.titleZh)}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(item.descEn, item.descZh)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialSyncSection;
