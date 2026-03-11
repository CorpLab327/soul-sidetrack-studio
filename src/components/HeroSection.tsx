import { useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { ArrowRight, Sparkles } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import screenSoulmap from "@/assets/screen-soulmap.png";

const HeroSection = () => {
  const { t } = useLang();
  const [email, setEmail] = useState("");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      <div className="container relative z-10 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left: Text + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
            className="flex-1 text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-8"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-mono text-primary">
                {t("Your Vibe, Decoded.", "你嘅 Vibe，已解碼。")}
              </span>
            </motion.div>

            <h1 className="text-5xl sm:text-7xl font-bold leading-tight mb-6">
              <span className="gradient-text-orange">Goofly:</span>{" "}
              <span className="text-foreground">
                {t("Travel Designed by Your Soul.", "由你靈魂設計嘅旅行。")}
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-4 max-w-xl mx-auto lg:mx-0">
              {t(
                "Not just travel—it's a soul decode.",
                "唔止係旅行，係一場關於你嘅靈魂解析。"
              )}
            </p>

            {/* Vibe-Sync Registration */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-10 max-w-md mx-auto lg:mx-0"
            >
              <p className="text-sm font-mono text-secondary mb-3">
                {t("⚡ Vibe-Sync Registration", "⚡ Vibe-Sync 登記")}
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("your@email.com", "你嘅電郵")}
                  className="flex-1 px-4 py-3 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 font-mono text-sm"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center gap-2 glow-orange"
                >
                  {t("Join the Crew", "加入 Crew")}
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
              <p className="text-xs text-muted-foreground mt-2 font-mono">
                {t("Get your Soul Map 🗺️", "拎你嘅靈魂地圖 🗺️")}
              </p>
            </motion.div>
          </motion.div>

          {/* Right: Floating Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 60, rotateY: -15 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ delay: 0.4, duration: 1, type: "spring", stiffness: 50 }}
            className="hidden lg:block flex-shrink-0 relative"
          >
            <div className="absolute -inset-8 blur-[80px] rounded-full bg-gradient-to-br from-primary/15 to-secondary/15" />
            <motion.div
              animate={{ y: [0, -15, 0], rotate: [0, 1, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
              style={{ transform: "perspective(800px) rotateY(-8deg) rotateX(3deg)" }}
            >
              <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-br from-primary/30 to-secondary/30 blur-sm" />
              <img
                src={screenSoulmap}
                alt={t("Your Soul Map preview", "你嘅靈魂地圖預覽")}
                className="relative w-60 rounded-[2rem] border-2 border-primary/20 shadow-2xl"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
