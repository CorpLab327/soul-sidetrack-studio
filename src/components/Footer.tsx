import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Instagram, ChevronDown, ChevronUp } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { useCms } from "@/hooks/useCms";
import EmailSignup, { StickerLuggage, StickerPriorityBoarding } from "@/components/EmailSignup";
import gooflyLogo from "@/assets/goofly-logo.jpeg";
import kiweeSticker from "@/assets/kiwee-hummingbird-sticker.png";

const Footer = () => {
  const { t } = useLang();
  const { c } = useCms();
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="relative overflow-hidden">
      {/* Final Call CTA */}
      <section className="py-16 relative">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto relative"
          >
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-12 -left-8 w-16 sm:w-20 pointer-events-none hidden sm:block z-10"
            >
              <StickerLuggage />
            </motion.div>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
              className="absolute -top-6 -right-6 w-24 sm:w-28 pointer-events-none hidden sm:block z-10"
            >
              <StickerPriorityBoarding />
            </motion.div>

            <EmailSignup
              variant="orange-box"
              sourceTag="footer"
              caption="Don't get left in the tourist traps. Join the Crew."
              captionZh="唔好被困喺遊客區。加入 Crew。"
              buttonText="Sync My Future Vibe ✨"
              buttonTextZh="同步我嘅未來 Vibe ✨"
            />
          </motion.div>
        </div>
      </section>

      {/* Legal footer in Sky Blue */}
      <div className="py-10 bg-secondary">
        <div className="container">
          {/* Top row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-6">
            <div className="flex items-center gap-4">
              <img src={gooflyLogo} alt="GooFly" className="h-8 rounded-xl" />
              <a
                href="https://www.instagram.com/goofly.io?igsh=MTcxNHBnN2o3a3M2Zg=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm font-bold text-secondary-foreground hover:text-primary transition-colors"
              >
                <Instagram className="w-4 h-4" />
                {t("Follow Us", "追蹤我哋")}
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 text-xs text-secondary-foreground/80 font-semibold">
              <span>© 2026 GooFly.io. {t("All rights reserved.", "版權所有。")}</span>
              <span className="hidden sm:inline">·</span>
              <button
                onClick={() => setPrivacyOpen(!privacyOpen)}
                className="hover:text-primary transition-colors underline underline-offset-2 flex items-center gap-1"
              >
                {t("Privacy Policy", "私隱政策")}
                {privacyOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>
            </div>

            {/* Suenos Group Limited disclaimer */}
            <div className="text-center sm:text-right text-[10px] text-secondary-foreground/60 font-semibold mt-2 sm:mt-0">
              {t(
                "GooFly is a brand of Suenos Group Limited. @suenos group limited all rights reserved.",
                "GooFly 係 Suenos Group Limited 旗下品牌。@suenos group limited 版權所有。"
              )}
            </div>
          </div>

          {/* Privacy Policy expandable */}
          <AnimatePresence>
            {privacyOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-secondary-foreground/5 rounded-2xl p-6 sm:p-8 border border-secondary-foreground/10">
                  <h3 className="text-sm font-bold text-secondary-foreground mb-3">
                    {t("🔒 Privacy Policy — The GooFly Promise", "🔒 私隱政策 — GooFly 承諾")}
                  </h3>
                  <p className="text-xs text-secondary-foreground/80 leading-relaxed font-medium">
                    {t(
                      "Your data is your business. We collect your email solely to update you on our launch and beta testing. We will never sell your 'vibe' to third parties. We use industry-standard encryption to keep your digital DNA safe.",
                      "你嘅數據係你自己嘅事。我哋收集你嘅電郵僅用於通知你我哋嘅發佈同測試消息。我哋絕不會將你嘅「Vibe」賣俾第三方。我哋使用業界標準加密技術保護你嘅數碼 DNA 安全。"
                    )}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Kiwee Verified Explorer sticker */}
          <div className="flex justify-center mt-6 mb-2">
            <motion.img
              src={kiweeSticker}
              alt="Kiwee the Tech-Hummingbird — Verified Explorer"
              className="w-16 sm:w-20 drop-shadow-md"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          {/* Tagline */}
          <p className="text-center text-xs text-secondary-foreground/60 font-semibold mt-2">
            {t("Travel is Therapy. Find your sidetrack. 🌍", "旅行係治療。搵到你嘅偏門路線。🌍")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
