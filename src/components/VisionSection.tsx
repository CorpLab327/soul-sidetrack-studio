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

          {/* Opening hook — serif, oversized */}
          <motion.blockquote
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-xl sm:text-2xl md:text-3xl leading-relaxed sm:leading-relaxed font-medium italic text-foreground mb-10"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            "{t(
              "We didn't build GooFly to help you find another famous landmark. We built it because we were tired of coming home from 'vacation' feeling more exhausted than when we left.",
              "我哋建立 GooFly，唔係為咗幫你搵另一個著名景點。我哋建立佢，係因為我哋厭倦咗每次「放假」返嚟仲攰過出發嗰陣。"
            )}"
          </motion.blockquote>

          {/* Body paragraphs */}
          <div className="text-left max-w-2xl mx-auto space-y-6 mb-12">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-muted-foreground text-base sm:text-lg leading-relaxed"
            >
              {t(
                "For a long time, travel has been a checklist: See this, eat that, post the same photo as everyone else. But we believe travel is therapy. It's about the narrow alleyway you found by mistake, the song that perfectly matched the sunset, and the feeling of being truly 'in your element.'",
                "好耐以嚟，旅行都係一張清單：去呢度、食嗰個、影同其他人一模一樣嘅相。但我哋相信旅行係一種療癒。佢係關於你無意中發現嘅窄巷、一首完美配合日落嘅歌、同埋嗰種真正「自在」嘅感覺。"
              )}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.6 }}
              className="text-muted-foreground text-base sm:text-lg leading-relaxed"
            >
              {t(
                "GooFly is our love letter to the Sidetrackers — the ones who value vibes over views and authenticity over itineraries. Kiwee, our tech-hummingbird, is more than a digital companion; it's designed to zip past the noise and find the places that speak to your soul.",
                "GooFly 係我哋寫俾 Sidetrackers 嘅情書 — 嗰啲重視感覺多過景色、重視真實多過行程嘅人。Kiwee，我哋嘅科技蜂鳥，唔止係一個數碼夥伴；佢嘅設計就係要飛越噪音，搵到同你靈魂對話嘅地方。"
              )}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.8 }}
              className="text-muted-foreground text-base sm:text-lg leading-relaxed"
            >
              {t(
                "We're just a group of dreamers building the future of exploration. Join us, and let's find your sidetrack.",
                "我哋只係一班夢想家，一齊建造探索嘅未來。加入我哋，一齊搵到屬於你嘅偏門。"
              )}
            </motion.p>
          </div>

          {/* Signature + Kiwee */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1 }}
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
              — {t("The GooFly Founding Team", "GooFly 創始團隊")} 🧡
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
