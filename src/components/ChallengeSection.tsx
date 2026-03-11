import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { Zap, Camera, Music } from "lucide-react";

const missions = [
  {
    icon: Zap,
    titleEn: "The Blue Door",
    titleZh: "藍色大門",
    descEn: "Find the secret blue door in Sham Shui Po. Snap it. Prove it exists.",
    descZh: "喺深水埗搵到嗰度秘密藍色大門。影低佢。證明佢存在。",
    tagEn: "EXPLORE",
    tagZh: "探索",
  },
  {
    icon: Music,
    titleEn: "4 AM Symphony",
    titleZh: "凌晨四點交響曲",
    descEn: "Record the sound of the 4 AM flower market. The city has a heartbeat—capture it.",
    descZh: "錄低凌晨四點花墟嘅聲音。城市有心跳——捕捉佢。",
    tagEn: "LISTEN",
    tagZh: "聆聽",
  },
  {
    icon: Camera,
    titleEn: "Neon Ghost",
    titleZh: "霓虹鬼影",
    descEn: "Photograph a neon sign that's been there longer than you've been alive.",
    descZh: "影一個比你年紀仲大嘅霓虹招牌。",
    tagEn: "CAPTURE",
    tagZh: "捕捉",
  },
];

const ChallengeSection = () => {
  const { t } = useLang();

  return (
    <section id="challenge" className="py-24 relative">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-primary tracking-widest uppercase">
            {t("// Not a Map. A Mission.", "// 唔係地圖。係任務。")}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4">
            {t("The Sidetrack Challenge", "Sidetrack 挑戰")}
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed">
            {t(
              "Stop being a spectator. Goofly sets 'Sidetrack Challenges' that push you to explore hidden corners and collect real memories.",
              "唔好淨係企喺度睇。高飛會為你設計「偏門挑戰」，帶你深入城市角落，實地發掘屬於你嘅驚喜。"
            )}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {missions.map((m, i) => (
            <motion.div
              key={m.titleEn}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5, type: "spring", stiffness: 120 }}
              whileHover={{ scale: 1.04, rotate: 0.5, transition: { type: "spring", stiffness: 300 } }}
              className="mission-card group cursor-default"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <m.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-xs font-mono font-bold text-primary tracking-widest">
                  {t(m.tagEn, m.tagZh)}
                </span>
              </div>
              <h3 className="text-lg font-bold mb-2">{t(m.titleEn, m.titleZh)}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t(m.descEn, m.descZh)}
              </p>
              <div className="mt-4 pt-4 border-t border-border">
                <span className="text-xs font-mono text-primary/60">
                  {t("+ 50 XP • Sidetrack Quest", "+ 50 XP • Sidetrack 任務")}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChallengeSection;
