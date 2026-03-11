import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { useCms } from "@/hooks/useCms";
import EmailSignup, { StickerAirplane, StickerPassport, StickerPriorityBoarding } from "@/components/EmailSignup";

const EarlyAccessSection = () => {
  const { t } = useLang();
  const { c } = useCms();

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-10 right-[10%] w-64 h-64 bg-primary/8 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-[5%] w-80 h-80 bg-secondary/6 rounded-full blur-3xl" />

      {/* Floating travel emojis */}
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
          className="text-center mb-12"
        >
          <span className="text-sm font-bold text-primary tracking-widest uppercase">
            🚀 {c("sync_label", "Get Early Access", "搶先體驗")}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4">
            {t("Your Vibe is ", "你嘅 Vibe 係")}{" "}
            <span className="gradient-text-orange">{t("Waiting.", "等緊你。")}</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed text-lg">
            {t(
              "Be the first to unlock personalised travel that actually gets you. Drop your email and we'll save your spot. ✨",
              "成為第一批體驗真正懂你嘅個人化旅行。留低電郵，我哋幫你留位。✨"
            )}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-lg mx-auto"
        >
          <EmailSignup showStickers />
          <p className="text-xs text-muted-foreground mt-4 text-center font-medium">
            {t("🎉 Join 2,400+ explorers already on the waitlist!", "🎉 已有 2,400+ 探索者加入等候名單！")}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default EarlyAccessSection;
