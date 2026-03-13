import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { useCms } from "@/hooks/useCms";
import { Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";
import { StickerAirplane } from "@/components/EmailSignup";
import screenSoulmap from "@/assets/screen-soulmap.png";
import stickerExhausted from "@/assets/sticker-exhausted.png";

const heroEmailSchema = z.string().trim().email().max(255);

const HeroSection = () => {
  const { t } = useLang();
  const { c } = useCms();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [heroSuccess, setHeroSuccess] = useState(false);
  const [explorerNumber, setExplorerNumber] = useState<number | null>(null);

  const fetchExplorerNumber = async () => {
    try {
      const { data, error } = await supabase.rpc("get_waitlist_count");
      if (!error && data !== null) {
        setExplorerNumber(Number(data) + 1200);
      }
    } catch {
      // fallback
    }
  };

  const handleHeroSubmit = async () => {
    const parsed = heroEmailSchema.safeParse(email);
    if (!parsed.success) {
      toast.error(t("Please enter a valid email", "請輸入有效電郵"));
      return;
    }
    setSubmitting(true);
    const TEST_EMAIL = "maximillionho1@gmail.com";
    const isTestEmail = parsed.data.toLowerCase() === TEST_EMAIL;

    if (!isTestEmail) {
      const { error } = await supabase
        .from("waitlist_signups")
        .insert({ email: parsed.data, source_tag: "hero" as const });
      if (error) {
        if (error.code === "23505") {
          toast.success(t("You're already on the list! 🎉", "你已經喺名單上啦！🎉"));
        } else {
          toast.error(t("Something went wrong. Try again.", "出咗啲問題。再試多次。"));
        }
        setSubmitting(false);
        return;
      }
    }

    // Send welcome email for all submissions (including test)
    try {
      await supabase.functions.invoke("send-welcome-email", {
        body: { email: parsed.data },
      });
    } catch (err) {
      console.error("Welcome email failed:", err);
    }

    await fetchExplorerNumber();
    setHeroSuccess(true);
    setEmail("");
    setSubmitting(false);
  };

  const shareText = explorerNumber
    ? `I just joined the Goofly Founding Crew. Explorer #${explorerNumber} reporting for duty! 🚀 @goofly.io`
    : `I just joined the Goofly Founding Crew! 🚀 @goofly.io`;
  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;

  const threadsText = explorerNumber
    ? `I just joined the @goofly.io Founding Crew. Explorer #${explorerNumber} reporting for duty! Summer 2026 is about to get sidetracked. 🚀✨ goofly.io`
    : `I just joined the @goofly.io Founding Crew! Summer 2026 is about to get sidetracked. 🚀✨ goofly.io`;
  const threadsUrl = `https://www.threads.net/intent/post?text=${encodeURIComponent(threadsText)}`;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-gradient-to-b from-secondary/10 via-background to-background">
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      {/* Floating travel stickers */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-32 right-[15%] text-4xl hidden lg:block"
      >
        ✈️
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute top-48 left-[10%] text-4xl hidden lg:block"
      >
        🧳
      </motion.div>
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-40 left-[20%] text-4xl hidden lg:block"
      >
        🌴
      </motion.div>
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="absolute bottom-52 right-[8%] text-3xl hidden lg:block"
      >
        🗺️
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute top-60 right-[35%] text-3xl hidden lg:block"
      >
        🎒
      </motion.div>

      {/* "Exhausted" sticker - top left area */}
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [-3, 3, -3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-28 left-[3%] hidden xl:block"
      >
        <img src={stickerExhausted} alt="" className="w-44 opacity-80 drop-shadow-lg" />
      </motion.div>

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
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border-2 border-primary/20 mb-8"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary">
                {c("hero_badge", "Your Vibe, Your Rules ✨", "你嘅 Vibe，你話事 ✨")}
              </span>
            </motion.div>

            <h1 className="text-5xl sm:text-7xl font-bold leading-tight mb-4">
              <span className="text-foreground">
                {c("hero_title_1", "Goofly: ", "高飛：")}
              </span>
              <span className="gradient-text-orange">
                {c("hero_title_2", "Own the Sidetrack.", "主宰你嘅非主流地圖。")}
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-4 max-w-xl mx-auto lg:mx-0">
              {c("hero_subtitle", "The only app that actually gets your aesthetic. 🗺️", "唯一一個真正 Get 到你美學嘅 App。🗺️")}
            </p>

            {/* Minimalist Email CTA with airplane sticker */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="max-w-md mx-auto lg:mx-0 relative"
            >
              <AnimatePresence mode="wait">
                {heroSuccess ? (
                  <motion.div
                    key="hero-success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center lg:text-left py-2"
                  >
                    {explorerNumber !== null ? (
                      <p className="text-2xl sm:text-3xl font-bold text-foreground mb-1">
                        {t(`Welcome, Explorer #${explorerNumber}! 🚀`, `歡迎，Explorer #${explorerNumber}！🚀`)}
                      </p>
                    ) : (
                      <p className="text-xl font-bold text-foreground mb-1">
                        {t("You're in the Crew! 🚀", "你已經入咗 Crew！🚀")}
                      </p>
                    )}
                    <p className="text-sm text-muted-foreground mb-4">
                      {t("Check your inbox for a welcome email from Kiwee! ✨", "檢查收件箱，Kiwee 嘅歡迎信已寄出！✨")}
                    </p>
                     <div className="flex flex-col sm:flex-row gap-2 flex-wrap">
                       <motion.a
                         href={threadsUrl}
                         target="_blank"
                         rel="noopener noreferrer"
                         whileHover={{ scale: 1.05 }}
                         whileTap={{ scale: 0.95 }}
                         className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-background font-bold text-sm btn-bouncy glow-orange"
                       >
                         <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                           <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.59 12c.025 3.086.718 5.496 2.057 7.164 1.432 1.781 3.632 2.695 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.96-.065-1.182.408-2.256 1.33-3.022.88-.732 2.073-1.146 3.449-1.199.98-.037 1.9.052 2.753.262.008-.776-.07-1.472-.248-2.048l2.012-.52c.262 1.008.376 2.18.31 3.525l.013.014c1.063.598 1.88 1.46 2.368 2.58.818 1.874.885 4.584-1.232 6.656-1.782 1.745-4.004 2.502-7.204 2.527h-.008Zm-.004-6.507c-.103 0-.206.003-.31.01-1.366.075-2.198.783-2.163 1.447.02.373.268.755.706.99.493.263 1.18.403 1.893.369 1.108-.06 1.878-.456 2.422-1.244.366-.529.627-1.222.766-2.063-.7-.21-1.47-.33-2.3-.33-.34 0-.68.022-1.014.063v-.003.002-.241Z"/>
                         </svg>
                         {t("Share to Threads", "分享到 Threads")}
                       </motion.a>
                       <motion.a
                         href={tweetUrl}
                         target="_blank"
                         rel="noopener noreferrer"
                         whileHover={{ scale: 1.05 }}
                         whileTap={{ scale: 0.95 }}
                         className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-bold text-sm btn-bouncy glow-orange"
                       >
                         {t("Share Your Crew ID 🐦", "分享你嘅 Crew ID 🐦")}
                       </motion.a>
                       <motion.button
                         whileHover={{ scale: 1.05 }}
                         whileTap={{ scale: 0.95 }}
                         onClick={() => {
                           navigator.clipboard.writeText(shareText);
                           toast.success(t("Copied to clipboard!", "已複製！"));
                         }}
                         className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm border-2 border-border text-foreground hover:bg-muted"
                       >
                         {t("Copy 📋", "複製 📋")}
                       </motion.button>
                     </div>
                  </motion.div>
                ) : (
                  <motion.div key="hero-form" exit={{ opacity: 0, scale: 0.95 }}>
                    {/* Airplane sticker "flying" toward button */}
                    <motion.div
                      animate={{ x: [0, 6, 0], y: [0, -4, 0], rotate: [-5, 5, -5] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute -top-8 -left-2 w-14 sm:w-16 pointer-events-none hidden sm:block"
                    >
                      <StickerAirplane />
                    </motion.div>

                    <div className="flex gap-3">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleHeroSubmit()}
                        placeholder={t("your@email.com", "你嘅電郵")}
                        className="flex-1 px-5 py-3.5 rounded-full bg-card border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 text-sm font-medium"
                        maxLength={255}
                        disabled={submitting}
                      />
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleHeroSubmit}
                        disabled={submitting}
                        className="px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-bold flex items-center gap-2 glow-orange btn-bouncy text-sm disabled:opacity-60"
                      >
                        {t("Join ✨", "加入 ✨")}
                      </motion.button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-3 font-medium">
                      {t("🎉 Join 100+ explorers already on the waitlist!", "🎉 已有 100+ 探索者加入等候名單！")}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>

          {/* Right: Floating Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 1, type: "spring", stiffness: 50 }}
            className="hidden lg:block flex-shrink-0 relative"
          >
            <div className="absolute -inset-8 blur-[80px] rounded-full bg-gradient-to-br from-primary/15 to-secondary/20" />
            <motion.div
              animate={{ y: [0, -15, 0], rotate: [0, 1.5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
              style={{ transform: "perspective(800px) rotateY(-5deg) rotateX(2deg)" }}
            >
              <div className="absolute -inset-1.5 rounded-[2.5rem] bg-gradient-to-br from-primary/40 to-secondary/40 blur-sm" />
              <img
                src={screenSoulmap}
                alt={t("Goofly app preview", "Goofly 應用預覽")}
                className="relative w-64 rounded-[2rem] border-3 border-primary/25 shadow-2xl"
              />
              <motion.div
                animate={{ rotate: [0, 15, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 text-3xl"
              >
                🔥
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Wavy bottom */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0,40 C360,80 720,0 1080,40 C1260,55 1380,40 1440,40 L1440,80 L0,80 Z" fill="hsl(0 0% 100%)" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
