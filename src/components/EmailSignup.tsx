import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";
import kiweeImg from "@/assets/kiwee-hummingbird.png";
import stickerAirplaneImg from "@/assets/sticker-airplane.png";

const StickerAirplane = () => (
  <img src={stickerAirplaneImg} alt="Airplane" className="w-full h-full object-contain" />
);

const StickerPassport = () => (
  <svg viewBox="0 0 80 100" className="w-full h-full">
    <rect x="8" y="8" width="64" height="84" rx="6" fill="hsl(189 72% 73%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" />
    <rect x="14" y="14" width="52" height="72" rx="4" fill="hsl(189 72% 93%)" stroke="hsl(189 72% 63%)" strokeWidth="1" />
    <circle cx="40" cy="42" r="16" fill="hsl(0 0% 100%)" stroke="hsl(220 20% 15%)" strokeWidth="1.5" />
    <text x="40" y="46" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="9" fill="hsl(24 100% 56%)">PASS</text>
    <g transform="translate(52, 22) rotate(15)">
      <path d="M0 5 Q0 0 5 0 Q10 0 10 5 Q10 10 5 14 Q0 10 0 5Z" fill="hsl(24 100% 56%)" opacity="0.8" />
    </g>
    <rect x="22" y="68" width="36" height="3" rx="1.5" fill="hsl(220 20% 15%)" opacity="0.15" />
    <rect x="26" y="74" width="28" height="2.5" rx="1.25" fill="hsl(220 20% 15%)" opacity="0.1" />
  </svg>
);

const StickerPriorityBoarding = () => (
  <svg viewBox="0 0 140 50" className="w-full h-full">
    <rect x="2" y="2" width="136" height="46" rx="12" fill="hsl(24 100% 56%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" />
    <rect x="8" y="8" width="124" height="34" rx="8" fill="hsl(24 100% 62%)" />
    <text x="70" y="22" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="9" fill="hsl(0 0% 100%)">✈ PRIORITY</text>
    <text x="70" y="36" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="10" fill="hsl(0 0% 100%)">BOARDING</text>
  </svg>
);

const StickerLuggage = () => (
  <svg viewBox="0 0 80 100" className="w-full h-full">
    <rect x="30" y="4" width="20" height="12" rx="5" fill="none" stroke="hsl(220 20% 15%)" strokeWidth="2.5" />
    <rect x="12" y="16" width="56" height="68" rx="8" fill="hsl(24 100% 56%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" />
    <rect x="12" y="38" width="56" height="4" fill="hsl(24 100% 48%)" />
    <rect x="12" y="56" width="56" height="4" fill="hsl(24 100% 48%)" />
    <rect x="24" y="44" width="32" height="10" rx="3" fill="hsl(0 0% 100%)" />
    <text x="40" y="52" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="6" fill="hsl(24 100% 56%)">GOOFLY</text>
    <circle cx="24" cy="88" r="4" fill="hsl(220 20% 25%)" />
    <circle cx="56" cy="88" r="4" fill="hsl(220 20% 25%)" />
    <g transform="translate(50, 22) rotate(12)">
      <path d="M0 4 Q0 0 4 0 Q8 0 8 4 Q8 8 4 12 Q0 8 0 4Z" fill="hsl(189 72% 73%)" />
    </g>
  </svg>
);

const StickerTherapyBandaid = () => (
  <svg viewBox="0 0 100 40" className="w-full h-full">
    <rect x="4" y="6" width="92" height="28" rx="14" fill="hsl(30 60% 80%)" stroke="hsl(220 20% 15%)" strokeWidth="2" />
    <rect x="34" y="10" width="32" height="20" rx="4" fill="hsl(30 40% 90%)" />
    <circle cx="42" cy="18" r="1.5" fill="hsl(30 30% 70%)" />
    <circle cx="50" cy="22" r="1.5" fill="hsl(30 30% 70%)" />
    <circle cx="58" cy="18" r="1.5" fill="hsl(30 30% 70%)" />
    <g transform="translate(46, 14)">
      <path d="M0 3 Q0 0 3 0 Q6 0 6 3 Q6 6 3 8 Q0 6 0 3Z" fill="hsl(0 70% 55%)" />
    </g>
    <circle cx="16" cy="20" r="2" fill="hsl(30 40% 70%)" />
    <circle cx="24" cy="20" r="2" fill="hsl(30 40% 70%)" />
    <circle cx="76" cy="20" r="2" fill="hsl(30 40% 70%)" />
    <circle cx="84" cy="20" r="2" fill="hsl(30 40% 70%)" />
  </svg>
);

const emailSchema = z.string().trim().email().max(255);

interface EmailSignupProps {
  caption?: string;
  captionZh?: string;
  buttonText?: string;
  buttonTextZh?: string;
  variant?: "default" | "orange-box";
  sourceTag: "hero" | "early_access" | "psychology" | "footer";
  stickerLeft?: React.ReactNode;
  stickerRight?: React.ReactNode;
  stickerBottom?: React.ReactNode;
}

const EmailSignup = ({
  caption,
  captionZh,
  buttonText,
  buttonTextZh,
  variant = "default",
  sourceTag,
  stickerLeft,
  stickerRight,
  stickerBottom,
}: EmailSignupProps) => {
  const { t } = useLang();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [explorerNumber, setExplorerNumber] = useState<number | null>(null);

  const isOrangeBox = variant === "orange-box";

  const fetchExplorerNumber = async () => {
    try {
      const { data, error } = await supabase.rpc("get_waitlist_count");
      if (!error && data !== null) {
        setExplorerNumber(Number(data) + 1200);
      }
    } catch {
      // fallback — no number shown
    }
  };

  const handleSubmit = async () => {
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      toast.error(t("Please enter a valid email", "請輸入有效電郵"));
      return;
    }

    setSubmitting(true);
    const TEST_EMAIL = "maximillionho1@gmail.com";
    const isTestEmail = parsed.data.toLowerCase() === TEST_EMAIL;

    // For test email, skip DB uniqueness check — just send emails
    if (!isTestEmail) {
      const { error } = await supabase
        .from("waitlist_signups")
        .insert({ email: parsed.data, source_tag: sourceTag });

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

    // Send welcome email
    try {
      const { data: fnData, error: fnError } = await supabase.functions.invoke("send-welcome-email", {
        body: { email: parsed.data },
      });
      if (fnError) {
        console.error("Welcome email edge function error:", fnError);
      } else {
        console.log("Welcome email sent:", fnData);
      }
    } catch (err) {
      console.error("Welcome email failed:", err);
    }

    await fetchExplorerNumber();
    setSuccess(true);
    setEmail("");
    setSubmitting(false);
  };

  const shareText = explorerNumber
    ? `I just joined the Goofly Founding Crew. Explorer #${explorerNumber} reporting for duty! 🚀 @goofly.io`
    : `I just joined the Goofly Founding Crew! 🚀 @goofly.io`;

  const threadsText = explorerNumber
    ? `I just joined the @goofly.io Founding Crew. Explorer #${explorerNumber} reporting for duty! Summer 2026 is about to get sidetracked. 🚀✨ goofly.io`
    : `I just joined the @goofly.io Founding Crew! Summer 2026 is about to get sidetracked. 🚀✨ goofly.io`;
  const threadsUrl = `https://www.threads.net/intent/post?text=${encodeURIComponent(threadsText)}`;

  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;


  return (
    <div className={`relative ${isOrangeBox ? "bg-primary rounded-3xl px-5 py-8 sm:p-10 shadow-lg glow-orange" : ""}`}>
      {stickerLeft && (
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [-5, 5, -5] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-6 -left-4 w-16 sm:w-20 pointer-events-none hidden sm:block"
        >
          {stickerLeft}
        </motion.div>
      )}
      {stickerRight && (
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [3, -3, 3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute -top-5 -right-3 w-12 sm:w-16 pointer-events-none hidden sm:block"
        >
          {stickerRight}
        </motion.div>
      )}
      {stickerBottom && (
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-4 right-8 w-20 sm:w-24 pointer-events-none hidden sm:block"
        >
          {stickerBottom}
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        {success ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-4"
          >
            {/* Kiwee waving goodbye */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex justify-center mb-4"
            >
              <div className="relative">
                <motion.img
                  src={kiweeImg}
                  alt="Kiwee the Tech-Hummingbird"
                  className="w-24 h-24 object-contain"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  animate={{ rotate: [0, 20, 0, 20, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.5 }}
                  className="absolute -top-2 -right-2 text-2xl"
                >
                  👋
                </motion.div>
              </div>
            </motion.div>

            {/* Dynamic explorer number */}
            {explorerNumber !== null ? (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className={`text-2xl sm:text-3xl font-bold mb-1 ${isOrangeBox ? "text-primary-foreground" : "text-foreground"}`}
              >
                {t(`Welcome, Explorer #${explorerNumber}! 🚀`, `歡迎，Explorer #${explorerNumber}！🚀`)}
              </motion.p>
            ) : (
              <p className={`text-xl font-bold mb-2 ${isOrangeBox ? "text-primary-foreground" : "text-foreground"}`}>
                {t("You're in the Crew! 🚀", "你已經入咗 Crew！🚀")}
              </p>
            )}

            <p className={`text-sm max-w-sm mx-auto leading-relaxed font-medium mb-5 ${isOrangeBox ? "text-primary-foreground/85" : "text-muted-foreground"}`}>
              {t(
                "Check your inbox! We've sent a confirmation to the coordinates you provided. Kiwee is already busy analyzing the best sidetracks for you. Stay quirky! ✨",
                "檢查你嘅收件箱！我哋已經將確認信寄到你提供嘅座標。Kiwee 已經忙緊幫你分析最正嘅偏門路線。保持古靈精怪！✨"
              )}
            </p>

            {/* Share Your Crew ID */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 flex-wrap">
              <motion.a
                href={threadsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm btn-bouncy ${
                  isOrangeBox
                    ? "bg-foreground text-background glow-orange"
                    : "bg-foreground text-background glow-orange"
                }`}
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
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm btn-bouncy ${
                  isOrangeBox
                    ? "bg-foreground text-background"
                    : "bg-primary text-primary-foreground glow-orange"
                }`}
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
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm border-2 ${
                  isOrangeBox
                    ? "border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                    : "border-border text-foreground hover:bg-muted"
                }`}
              >
                {t("Copy 📋", "複製 📋")}
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="form" exit={{ opacity: 0, scale: 0.95 }}>
            {caption && (
              <p className={`text-center font-bold mb-4 text-lg ${isOrangeBox ? "text-primary-foreground" : "text-foreground"}`}>
                {t(caption, captionZh || caption)}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                placeholder={t("your@email.com", "你嘅電郵")}
                className={`w-full sm:flex-1 px-5 py-3.5 rounded-full text-sm font-medium focus:outline-none focus:ring-2 ${
                  isOrangeBox
                    ? "bg-primary-foreground text-foreground border-2 border-primary-foreground/50 focus:ring-primary-foreground/50 placeholder:text-muted-foreground"
                    : "bg-card border-2 border-border text-foreground focus:ring-primary/50 focus:border-primary/50 placeholder:text-muted-foreground"
                }`}
                maxLength={255}
                disabled={submitting}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleSubmit}
                disabled={submitting}
                className={`w-full sm:w-auto px-6 py-3.5 rounded-full font-bold flex items-center justify-center gap-2 btn-bouncy text-sm whitespace-nowrap disabled:opacity-60 ${
                  isOrangeBox
                    ? "bg-foreground text-background"
                    : "bg-primary text-primary-foreground glow-orange"
                }`}
              >
                {t(buttonText || "Sync My Future Vibe ✨", buttonTextZh || "同步我嘅未來 Vibe ✨")}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EmailSignup;
export { StickerAirplane, StickerPassport, StickerPriorityBoarding, StickerLuggage, StickerTherapyBandaid };
