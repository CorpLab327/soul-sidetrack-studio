import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import kiweeHeart from "@/assets/kiwee-heart.png";

const VisionSection = () => {
  const { t } = useLang();

  return (
    <section
      id="vision-section"
      className="py-24 sm:py-32 relative overflow-hidden"
      style={{ background: "hsl(189 72% 73% / 0.15)" }}
    >
      {/* Soft blob accents */}
      <div className="absolute top-0 left-[10%] w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-[10%] w-56 h-56 bg-secondary/8 rounded-full blur-3xl" />

      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Section label */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-sm font-bold text-secondary tracking-widest uppercase mb-8"
          >
            ✨ {t("The Vision", "創始初衷")}
          </motion.p>

          {/* Main quote — serif, oversized */}
          <motion.blockquote
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl leading-relaxed sm:leading-relaxed font-medium italic text-foreground mb-12"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            "{t(
              "We didn't build Goofly to help you find another famous landmark.",
              "我哋建立 Goofly，唔係為咗幫你搵另一個著名景點。"
            )}"
          </motion.blockquote>

          {/* Sub-quote */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-10"
          >
            {t(
              "We built it to help you find yourself — one sidetrack at a time.",
              "我哋建立佢，係為咗幫你搵到自己 — 一條偏門接一條偏門。"
            )}
          </motion.p>

          {/* Signature + Kiwee */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col items-center gap-4"
          >
            <motion.img
              src={kiweeHeart}
              alt="Kiwee the Tech-Hummingbird"
              className="w-16 sm:w-20"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <p className="text-sm font-bold text-secondary tracking-wide">
              — {t("The Goofly Founding Team", "Goofly 創始團隊")} 💛
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
