import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { useCms } from "@/hooks/useCms";

/* Inline SVG stickers for travel-themed decoration */
const StickerAirplane = () => (
  <svg viewBox="0 0 120 100" className="w-full h-full">
    <ellipse cx="55" cy="50" rx="40" ry="16" fill="hsl(189 72% 73%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M95 50 Q110 48 105 55 Q98 56 95 54Z" fill="hsl(24 100% 56%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M45 50 L55 20 L65 50Z" fill="hsl(24 100% 56%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M20 50 L10 25 L30 42Z" fill="hsl(189 72% 73%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M18 48 L8 60 L28 54Z" fill="hsl(24 100% 56%)" stroke="hsl(220 20% 15%)" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="50" cy="47" r="3.5" fill="hsl(0 0% 100%)" stroke="hsl(220 20% 15%)" strokeWidth="1.5" />
    <circle cx="60" cy="47" r="3.5" fill="hsl(0 0% 100%)" stroke="hsl(220 20% 15%)" strokeWidth="1.5" />
    <circle cx="70" cy="47" r="3.5" fill="hsl(0 0% 100%)" stroke="hsl(220 20% 15%)" strokeWidth="1.5" />
    <circle cx="8" cy="55" r="5" fill="hsl(0 0% 100%)" opacity="0.6" />
    <circle cx="2" cy="50" r="4" fill="hsl(0 0% 100%)" opacity="0.4" />
  </svg>
);

const StickerPassport = () => (
  <svg viewBox="0 0 80 100" className="w-full h-full">
    <rect x="8" y="8" width="64" height="84" rx="6" fill="hsl(189 72% 73%)" stroke="hsl(220 20% 15%)" strokeWidth="2.5" />
    <rect x="14" y="14" width="52" height="72" rx="4" fill="hsl(189 72% 93%)" stroke="hsl(189 72% 63%)" strokeWidth="1" />
    <circle cx="40" cy="42" r="16" fill="hsl(0 0% 100%)" stroke="hsl(220 20% 15%)" strokeWidth="1.5" />
    <text x="40" y="46" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="9" fill="hsl(24 100% 56%)">PASS</text>
    {/* Heart stamp */}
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

interface EmailSignupProps {
  caption?: string;
  captionZh?: string;
  buttonText?: string;
  buttonTextZh?: string;
  variant?: "default" | "orange-box";
  showStickers?: boolean;
}

const EmailSignup = ({ caption, captionZh, buttonText, buttonTextZh, variant = "default", showStickers = false }: EmailSignupProps) => {
  const { t } = useLang();
  const { c } = useCms();

  const isOrangeBox = variant === "orange-box";

  return (
    <div className={`relative ${isOrangeBox ? "bg-primary rounded-3xl p-8 sm:p-10 shadow-lg glow-orange" : ""}`}>
      {showStickers && (
        <>
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [-5, 5, -5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -left-4 w-16 sm:w-20 pointer-events-none hidden sm:block"
          >
            <StickerAirplane />
          </motion.div>
          <motion.div
            animate={{ y: [0, -6, 0], rotate: [3, -3, 3] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -top-5 -right-3 w-12 sm:w-16 pointer-events-none hidden sm:block"
          >
            <StickerPassport />
          </motion.div>
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-4 right-8 w-20 sm:w-24 pointer-events-none hidden sm:block"
          >
            <StickerPriorityBoarding />
          </motion.div>
        </>
      )}

      {caption && (
        <p className={`text-center font-bold mb-4 text-lg ${isOrangeBox ? "text-primary-foreground" : "text-foreground"}`}>
          {t(caption, captionZh || caption)}
        </p>
      )}

      <div className="flex gap-3 max-w-md mx-auto">
        <input
          type="email"
          placeholder={t("your@email.com", "你嘅電郵")}
          className={`flex-1 px-5 py-3.5 rounded-full text-sm font-medium focus:outline-none focus:ring-2 ${
            isOrangeBox
              ? "bg-primary-foreground text-foreground border-2 border-primary-foreground/50 focus:ring-primary-foreground/50 placeholder:text-muted-foreground"
              : "bg-card border-2 border-border text-foreground focus:ring-primary/50 focus:border-primary/50 placeholder:text-muted-foreground"
          }`}
          maxLength={255}
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          className={`px-6 py-3.5 rounded-full font-bold flex items-center gap-2 btn-bouncy text-sm whitespace-nowrap ${
            isOrangeBox
              ? "bg-foreground text-background"
              : "bg-primary text-primary-foreground glow-orange"
          }`}
        >
          {t(buttonText || "Sync My Future Vibe ✨", buttonTextZh || "同步我嘅未來 Vibe ✨")}
        </motion.button>
      </div>
    </div>
  );
};

export default EmailSignup;
export { StickerAirplane, StickerPassport, StickerPriorityBoarding };
