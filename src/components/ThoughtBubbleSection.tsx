import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { useCms } from "@/hooks/useCms";
import { StickerTherapyBandaid } from "@/components/EmailSignup";
import bubbleExhausted from "@/assets/bubble-exhausted.png";
import bubbleTherapy from "@/assets/bubble-therapy.png";

const ThoughtBubbleSection = () => {
  const { t } = useLang();
  const { c } = useCms();

  return (
    <section id="thought-bubble" className="py-20 sm:py-28 relative overflow-hidden bg-gradient-to-b from-background to-card">
      {/* Therapy Band-aid sticker near "Travel is Therapy" */}
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [-10, 5, -10] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-16 right-[6%] w-20 sm:w-28 pointer-events-none hidden lg:block"
      >
        <StickerTherapyBandaid />
      </motion.div>
      <div className="container max-w-5xl mx-auto space-y-20 sm:space-y-28">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-sm font-bold text-primary tracking-widest uppercase">
            🫣 {c("bubble_label", "The Vibe Check", "氣氛測試")}
          </span>
        </motion.div>

        {/* Bubble 1 — The Question (image left, text right) */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, type: "spring", stiffness: 60 }}
          className="flex flex-col md:flex-row items-center gap-8 md:gap-14"
        >
          <motion.div
            animate={{ rotate: [-2, 2, -2] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="flex-shrink-0 w-56 sm:w-72 md:w-80"
          >
            <img
              src={bubbleExhausted}
              alt={t(
                "Why does your vacation leave you exhausted?",
                "去完旅行仲攰過返工？"
              )}
              className="w-full drop-shadow-lg"
            />
          </motion.div>
          <div className="text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug">
              {c("bubble_q_title_1", "Why does your vacation leave you ", "去完旅行仲")}
              <span className="gradient-text-orange">
                {c("bubble_q_title_2", "exhausted?", "攰過返工？")}
              </span>
            </h2>
            <p className="text-muted-foreground mt-4 text-base sm:text-lg max-w-md">
              {c("bubble_q_desc", "Packed itineraries. Tourist traps. Zero chill. Sound familiar?", "行程塞到爆。打卡位排到傻。零放鬆。聽落好熟？")}
            </p>
          </div>
        </motion.div>

        {/* Bubble 2 — The Solution (text left, image right) */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, type: "spring", stiffness: 60 }}
          className="flex flex-col-reverse md:flex-row items-center gap-8 md:gap-14"
        >
          <div className="text-center md:text-right flex-1">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug">
              {c("bubble_a_title_1", "Travel is More Than a Destination. ", "旅行唔止係景點，")}
              <span className="gradient-text-blue">
                {c("bubble_a_title_2", "It's Therapy.", "仲係一種治癒。")}
              </span>
            </h2>
            <p className="text-muted-foreground mt-4 text-base sm:text-lg max-w-md ml-auto">
              {c("bubble_a_desc", "What if your trip actually recharged you? That's what Goofly does.", "如果旅行真係可以充電呢？呢個就係 Goofly 嘅意義。")}
            </p>
          </div>
          <motion.div
            animate={{ rotate: [2, -2, 2] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="flex-shrink-0 w-56 sm:w-72 md:w-80"
          >
            <img
              src={bubbleTherapy}
              alt={t(
                "Travel is More Than a Destination. It's Therapy.",
                "旅行唔止係景點，仲係一種治癒。"
              )}
              className="w-full drop-shadow-lg"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ThoughtBubbleSection;
