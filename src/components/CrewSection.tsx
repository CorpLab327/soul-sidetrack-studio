import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { Users, MapPin, Compass } from "lucide-react";

const stats = [
  { valueEn: "2,400+", valueZh: "2,400+", labelEn: "Explorers", labelZh: "探索者", emoji: "🌍" },
  { valueEn: "180+", valueZh: "180+", labelEn: "Sidetracks Found", labelZh: "已發現秘境", emoji: "📍" },
  { valueEn: "12", valueZh: "12", labelEn: "Cities Active", labelZh: "活躍城市", emoji: "🏙️" },
];

const CrewSection = () => {
  const { t } = useLang();

  return (
    <section className="py-24 relative bg-gradient-to-b from-background via-secondary/5 to-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-bold text-primary tracking-widest uppercase">
            🤝 {t("Join the Squad", "加入我哋")}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4">
            {t("The ", "")}
            <span className="gradient-text-orange">{t("Crew", "The Crew")}</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-lg">
            {t(
              "Real explorers finding real hidden gems, right now. 🔥",
              "真正嘅探索者，而家正喺度發掘真正嘅隱藏寶藏。🔥"
            )}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {stats.map((s, i) => (
            <motion.div
              key={s.labelEn}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, type: "spring" }}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 rounded-3xl border-2 border-border bg-card shadow-sm hover:shadow-md transition-shadow"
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

        {/* Live Activity Feed */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 max-w-xl mx-auto space-y-3"
        >
          {[
            { icon: MapPin, emoji: "🌿", en: "Sarah just discovered a hidden rooftop garden in Mong Kok", zh: "Sarah 啱啱喺旺角發現咗一個隱藏天台花園" },
            { icon: Compass, emoji: "🌃", en: "Marcus completed the 'Neon Ghost' challenge in TST", zh: "Marcus 喺尖沙咀完成咗「霓虹鬼影」挑戰" },
            { icon: Users, emoji: "🗼", en: "3 new explorers joined from Tokyo", zh: "3 位新探索者從東京加入" },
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
