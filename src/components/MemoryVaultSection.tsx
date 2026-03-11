import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { Film, Cloud, Music } from "lucide-react";
import phoneMockup from "@/assets/phone-mockup.png";

const MemoryVaultSection = () => {
  const { t } = useLang();

  return (
    <section id="vault" className="py-24 relative overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, type: "spring" }}
          >
            <span className="font-mono text-sm text-secondary tracking-widest uppercase">
              {t("// Automatic Vlogs", "// 自動 Vlog")}
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-6">
              {t("Live it. Record it.", "活過。記錄。")}{" "}
              <span className="gradient-text-blue">{t("Done.", "搞掂。")}</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              {t(
                "All your photos and videos are stored safely and automatically synthesized into a high-quality vlog with music that matches your vibe. No editing skills needed.",
                "你所有相同影片都會安全儲存，然後自動合成一條高質 Vlog，配上符合你 Vibe 嘅音樂。唔使識剪片。"
              )}
            </p>

            <div className="space-y-4">
              {[
                { icon: Cloud, en: "Auto cloud sync & safe storage", zh: "自動雲端同步 & 安全儲存" },
                { icon: Film, en: "AI-powered vlog generation", zh: "AI 驅動 Vlog 生成" },
                { icon: Music, en: "Vibe-matched soundtrack", zh: "Vibe 配對原聲帶" },
              ].map((f) => (
                <div key={f.en} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <f.icon className="w-4 h-4 text-secondary" />
                  </div>
                  <span className="text-sm">{t(f.en, f.zh)}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, type: "spring", delay: 0.2 }}
            className="flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute inset-0 blur-3xl bg-secondary/10 rounded-full" />
              <img
                src={phoneMockup}
                alt={t("Goofly Memory Vault app interface", "Goofly 記憶庫應用介面")}
                className="relative w-64 sm:w-80 drop-shadow-2xl"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MemoryVaultSection;
