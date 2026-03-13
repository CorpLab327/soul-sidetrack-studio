import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import sidetrackImg from "@/assets/sidetrack-rooftop.jpg";

const SidetrackOfTheWeek = () => {
  const { t } = useLang();

  return (
    <section className="py-16 relative overflow-hidden">
      {/* Soft blob backgrounds */}
      <div className="absolute top-[10%] left-[5%] w-[300px] h-[250px] bg-secondary/10 rounded-[45%_55%_50%_50%/50%_45%_55%_50%] blur-[50px]" />
      <div className="absolute bottom-[5%] right-[8%] w-[250px] h-[220px] bg-primary/5 rounded-[55%_45%_50%_50%/45%_55%_45%_55%] blur-[40px]" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, type: "spring", stiffness: 70 }}
          className="max-w-3xl mx-auto"
        >
          {/* Section label */}
          <div className="text-center mb-8">
            <span className="text-sm font-bold text-secondary tracking-widest uppercase">
              📍 {t("Sidetrack of the Week", "本週秘境")}
            </span>
          </div>

          {/* Glassmorphism card */}
          <div
            className="relative rounded-3xl overflow-hidden border-2 border-secondary/40 shadow-xl"
            style={{
              background: "rgba(255, 255, 255, 0.65)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            {/* Image */}
            <div className="relative h-56 sm:h-72 overflow-hidden">
              <img
                src={sidetrackImg}
                alt={t(
                  "Hidden rooftop garden in Mong Kok",
                  "旺角隱藏天台花園"
                )}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Gradient overlay at bottom of image */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(255,255,255,0.7) 0%, transparent 40%)",
                }}
              />

              {/* Personality tag — positioned on the image */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute top-4 left-4"
              >
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-secondary/90 text-foreground shadow-md border border-secondary/50">
                  🎭 {t("Matched for: Retro-Vibe Personalities", "配對：復古風格性格")}
                </span>
              </motion.div>

              {/* Location pin */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute top-4 right-4"
              >
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-background/80 text-foreground shadow border border-border/50">
                  📍 {t("Mong Kok, HK", "旺角，香港")}
                </span>
              </motion.div>
            </div>

            {/* Caption area */}
            <div className="p-6 sm:p-8">
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-xl sm:text-2xl font-bold text-foreground mb-2 font-display"
              >
                {t(
                  "Skip the crowd. This is the sidetrack you've been looking for.",
                  "避開人潮。呢個就係你一直喺度搵嘅秘境。"
                )}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35 }}
                className="text-sm text-muted-foreground leading-relaxed"
              >
                {t(
                  "A hidden rooftop garden above Mong Kok's neon chaos. Fairy lights, vintage furniture, and a sunset view that makes you forget you're in the city. Only for those who know where to look. 🌿",
                  "旺角霓虹燈混亂之上嘅隱藏天台花園。仙女燈、復古傢俬，加上令你忘記身處城市嘅日落景色。只有識路嘅人先搵到。🌿"
                )}
              </motion.p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SidetrackOfTheWeek;
