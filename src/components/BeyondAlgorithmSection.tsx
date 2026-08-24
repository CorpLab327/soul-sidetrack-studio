import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { useCms } from "@/hooks/useCms";

const BeyondAlgorithmSection = () => {
  const { t } = useLang();
  const { c } = useCms();

  return (
    <section id="beyond-algorithm" className="py-20 sm:py-24 relative overflow-hidden bg-gradient-to-b from-background via-background to-secondary/5">
      <div className="absolute top-1/3 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 max-w-3xl mx-auto"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight leading-[1.05]">
            {c("beyond_title_1", "Beyond the Algorithm: ", "超越演算法：")}
            <span className="gradient-text-orange">{c("beyond_title_2", "AI with a Soul.", "有靈魂嘅 AI。")}</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-zinc-500 leading-relaxed">
            {c(
              "beyond_sub",
              "Generic AI acts like a tourist brochure. GooFly operates on human empathy.",
              "普通 AI 好似旅遊小冊子。GooFly 運行於人類共情之上。"
            )}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {/* Cold Logic */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl p-8 sm:p-10 border border-zinc-300 bg-zinc-50/80 backdrop-blur-sm flex flex-col"
          >
            <div className="text-xs font-semibold tracking-widest uppercase text-zinc-400 mb-4">
              {t("Option A", "選項 A")}
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-zinc-700 mb-6 tracking-tight">
              {t("🤖 Cold Logic", "🤖 冰冷邏輯")}
              <span className="block text-sm font-medium text-zinc-400 mt-1 tracking-wide">
                {t("(Standard LLMs)", "(通用 LLM)")}
              </span>
            </h3>

            <div className="flex-1 rounded-2xl bg-zinc-100 border border-zinc-200 p-5 mb-6">
              <p className="font-mono text-sm sm:text-[0.95rem] italic text-zinc-600 leading-relaxed">
                {t(
                  "\u201CUser wants a trip to Tokyo. Locating the top 10 highest-rated sushi bars on TripAdvisor. Generating a dense, optimized 14-hour itinerary to maximize checklist efficiency.\u201D",
                  "\u201C用戶想去東京。定位 TripAdvisor 評分最高嘅 10 間壽司店。生成密集、優化嘅 14 小時行程，最大化清單效率。\u201D"
                )}
              </p>
            </div>

            <div className="rounded-xl bg-zinc-800/90 text-zinc-100 px-5 py-4">
              <p className="text-sm sm:text-base font-medium leading-snug">
                {t(
                  "❌ The Result: An overpacked, predictable holiday that leaves you more exhausted than when you left.",
                  "❌ 結果：一個過度緊湊、可預測嘅假期，返嚟仲攰過出發前。"
                )}
              </p>
            </div>
          </motion.div>

          {/* Human Sensibility */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative rounded-3xl p-8 sm:p-10 border-2 border-primary/30 bg-gradient-to-br from-primary/10 via-background to-secondary/15 shadow-2xl glow-orange flex flex-col"
          >
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 pointer-events-none opacity-60" />

            <div className="relative text-xs font-semibold tracking-widest uppercase text-primary mb-4">
              {t("The GooFly Way", "GooFly 之道")}
            </div>
            <h3 className="relative text-2xl sm:text-3xl font-bold text-foreground mb-6 tracking-tight">
              {t("✨ Human Sensibility", "✨ 人性感知")}
              <span className="block text-sm font-medium text-primary/80 mt-1 tracking-wide">
                {t("(GooFly Engine)", "(GooFly 引擎)")}
              </span>
            </h3>

            <div className="relative flex-1 rounded-2xl bg-background/70 backdrop-blur border border-primary/15 p-5 mb-6">
              <p className="text-sm sm:text-[0.95rem] italic text-foreground/85 leading-relaxed font-body">
                {t(
                  "\u201CUser is saving neon aesthetics, listening to late-night lo-fi beats, and showing signs of creative burnout. Mapping a secret, underground vinyl lounge in Shibuya to match their exact emotional decompression vibe.\u201D",
                  "\u201C用戶收藏霓虹美學、聽深夜 lo-fi beats、顯示創意 burnout 跡象。定位澀谷一間秘密地下黑膠 lounge，完美配合佢嘅情緒解壓 vibe。\u201D"
                )}
              </p>
            </div>

            <div className="relative rounded-xl bg-gradient-to-r from-primary to-orange-400 text-primary-foreground px-5 py-4 shadow-lg">
              <p className="text-sm sm:text-base font-semibold leading-snug">
                {t(
                  "🔮 The Result: A true, restorative sidetrack that feels entirely like you.",
                  "🔮 結果：一段真正修復身心、完全似你嘅 sidetrack。"
                )}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Micro-note badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 flex justify-center px-4"
        >
          <div className="inline-flex items-start sm:items-center gap-3 max-w-3xl rounded-full border border-border/60 bg-background/60 backdrop-blur-md px-5 py-3 shadow-sm">
            <span className="text-base leading-none mt-0.5 sm:mt-0">🧠</span>
            <p className="text-xs sm:text-sm text-muted-foreground tracking-wider leading-relaxed">
              <span className="font-semibold text-foreground">
                {t("Proprietary Moat Architecture:", "自主護城河架構：")}
              </span>{" "}
              {t(
                "GooFly does not use third-party API wrappers. Our independent, embedded model integrates advanced semantic NLP with behavioral psychology to map destinations to human mood.",
                "GooFly 唔用第三方 API 包裝。我哋自主嵌入式模型整合語意 NLP 同行為心理學，將目的地映射到人類情緒。"
              )}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BeyondAlgorithmSection;
