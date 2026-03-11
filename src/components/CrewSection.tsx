import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { Users, MapPin, Compass } from "lucide-react";

const stats = [
  { valueEn: "2,400+", valueZh: "2,400+", labelEn: "Crew Members", labelZh: "Crew 成員" },
  { valueEn: "180+", valueZh: "180+", labelEn: "Sidetracks Found", labelZh: "已發現 Sidetrack" },
  { valueEn: "12", valueZh: "12", labelEn: "Cities Active", labelZh: "活躍城市" },
];

const CrewSection = () => {
  const { t } = useLang();

  return (
    <section className="py-24 relative">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-primary tracking-widest uppercase">
            {t("// You're Not Alone", "// 你唔係一個人")}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4">
            {t("The Crew", "The Crew")}
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            {t(
              "The Crew is exploring the world's sidetracks right now.",
              "The Crew 而家正喺世界各地探索 Sidetrack。"
            )}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {stats.map((s, i) => (
            <motion.div
              key={s.labelEn}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, type: "spring" }}
              className="text-center p-6 rounded-2xl border border-border bg-card/50"
            >
              <div className="text-3xl sm:text-4xl font-bold gradient-text-orange mb-2">
                {t(s.valueEn, s.valueZh)}
              </div>
              <div className="text-sm text-muted-foreground font-mono">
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
            { icon: MapPin, en: "Sarah just discovered a hidden rooftop garden in Mong Kok", zh: "Sarah 啱啱喺旺角發現咗一個隱藏天台花園" },
            { icon: Compass, en: "Marcus completed the 'Neon Ghost' challenge in Tsim Sha Tsui", zh: "Marcus 喺尖沙咀完成咗「霓虹鬼影」挑戰" },
            { icon: Users, en: "3 new Crew members joined from Tokyo", zh: "3 位新 Crew 成員從東京加入" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-muted/50 border border-border/50"
            >
              <item.icon className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-sm text-muted-foreground">{t(item.en, item.zh)}</span>
              <span className="ml-auto text-xs font-mono text-muted-foreground/50">
                {t("just now", "啱啱")}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CrewSection;
