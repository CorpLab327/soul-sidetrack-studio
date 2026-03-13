import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { useCms } from "@/hooks/useCms";
import stickerTherapy from "@/assets/sticker-therapy.png";

const stats = [
  { valueEn: "100+", valueZh: "100+", labelEn: "Founding Crew", labelZh: "創始成員", emoji: "🚀" },
  { valueEn: "100%", valueZh: "100%", labelEn: "Sidetrack Energy", labelZh: "偏門能量", emoji: "⚡" },
  { valueEn: "0", valueZh: "0", labelEn: "Tourist Traps", labelZh: "遊客陷阱", emoji: "🚫" },
];

const CrewSection = () => {
  const { t } = useLang();
  const { c } = useCms();

  return (
    <section id="crew-section" className="py-24 relative bg-gradient-to-b from-background via-secondary/5 to-background overflow-hidden">
      {/* "Therapy" sticker */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [-2, 4, -2] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-12 right-[5%] hidden lg:block"
      >
        <img src={stickerTherapy} alt="" className="w-48 drop-shadow-lg" />
      </motion.div>

      {/* Travel stickers */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-16 left-[6%] text-3xl hidden lg:block"
      >
        ✈️
      </motion.div>
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-32 left-[4%] text-3xl hidden lg:block"
      >
        🧳
      </motion.div>

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-bold text-primary tracking-widest uppercase">
            🔥 {c("crew_label", "Early Access", "搶先體驗")}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4">
            {c("crew_title_1", "Join the ", "成為")}{" "}
            <span className="gradient-text-orange">{c("crew_title_2", "Founding Crew", "首批創始成員")}</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
            {c("crew_desc", "We're launching soon. 100+ explorers have already secured their spot. Don't get left in the tourist traps. 🗺️", "即將啟航。100+ 探索者已經預留咗位置。唔好被困喺遊客區啦。🗺️")}
          </p>
        </motion.div>

        {/* Stat Cards */}
        <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {stats.map((s, i) => (
            <motion.div
              key={s.labelEn}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, type: "spring" }}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 rounded-3xl border-2 border-secondary/25 bg-secondary/10 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-3xl mb-3">{s.emoji}</div>
              <div className="text-3xl sm:text-4xl font-bold gradient-text-orange mb-2">
                {t(s.valueEn, s.valueZh)}
              </div>
              <div className="text-sm text-muted-foreground font-semibold">
                {t(s.labelEn, s.labelZh)}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 max-w-xl mx-auto"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-bold text-foreground">
              {t("🎯 First 500 VIP Spots", "🎯 首 500 個 VIP 名額")}
            </span>
            <span className="text-sm font-bold text-primary">
              112 / 500
            </span>
          </div>
          <div className="h-5 rounded-full bg-secondary/15 border-2 border-secondary/20 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "22.4%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
              className="h-full rounded-full bg-primary glow-orange"
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center font-medium">
            {t("Filling up fast. Secure your spot. 🚀", "名額所剩無幾。快啲霸位！🚀")}
          </p>
        </motion.div>

        {/* Waitlist Activity Feed */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 max-w-xl mx-auto space-y-3"
        >
          {[
            { emoji: "🎨", en: "Someone just synced their social vibe", zh: "有人啱啱同步咗佢嘅社交 Vibe" },
            { emoji: "🗺️", en: "A new explorer joined from Taipei", zh: "一位新探索者從台北加入" },
            { emoji: "⚡", en: "3 people secured VIP spots in the last hour", zh: "過去一小時 3 人搶到 VIP 名額" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-card border-2 border-border"
            >
              <span className="text-xl">{item.emoji}</span>
              <span className="text-sm text-muted-foreground font-medium flex-1">{t(item.en, item.zh)}</span>
              <span className="text-xs font-bold text-primary">
                {t("just now", "啱啱")}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CrewSection;
