import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import kiweeImg from "@/assets/kiwee.png";

const KiweeSection = () => {
  const { t } = useLang();

  return (
    <section className="py-24 relative">
      <div className="container">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
          {/* Kiwee Character */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100 }}
            className="relative flex-shrink-0"
          >
            <div className="absolute inset-0 blur-3xl bg-primary/10 rounded-full" />
            <img src={kiweeImg} alt="Kiwee AI guide" className="relative w-48 sm:w-56" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="font-mono text-sm text-primary tracking-widest uppercase">
              {t("// Your AI Guide", "// 你嘅 AI 導遊")}
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-6">
              {t("Meet Kiwee", "認識 Kiwee")}
            </h2>

            {/* Speech Bubble */}
            <div className="relative bg-card border border-border rounded-2xl p-6 mb-6">
              <div className="absolute -left-3 top-8 w-6 h-6 bg-card border-l border-b border-border rotate-45 hidden md:block" />
              <p className="text-lg italic text-muted-foreground">
                {t(
                  '"I know you like neon lights and lo-fi beats—let me find where they live. 🎧✨"',
                  '"我知你鍾意霓虹燈同 lo-fi beats——等我搵佢哋住邊度。🎧✨"'
                )}
              </p>
              <p className="text-xs font-mono text-primary mt-3">— Kiwee, AI Analysis Engine</p>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              {t(
                "Kiwee is your personal AI guide who performs deep personality analysis and curates every sidetrack adventure just for you.",
                "Kiwee 係你嘅私人 AI 導遊，負責深度性格分析，為你度身訂造每一個 Sidetrack 冒險。"
              )}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default KiweeSection;
