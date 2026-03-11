import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { useCms } from "@/hooks/useCms";
import EmailSignup, { StickerAirplane, StickerPriorityBoarding } from "@/components/EmailSignup";
import gooflyLogo from "@/assets/goofly-logo.jpeg";

const Footer = () => {
  const { t } = useLang();
  const { c } = useCms();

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
            {/* Floating stickers around the box */}
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [-8, 8, -8] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -left-8 w-20 sm:w-24 pointer-events-none hidden sm:block z-10"
            >
              <StickerAirplane />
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
              caption="Don't get left in the tourist traps. Join the Crew."
              captionZh="唔好被困喺遊客區。加入 Crew。"
              buttonText="Sync My Future Vibe ✨"
              buttonTextZh="同步我嘅未來 Vibe ✨"
            />
          </motion.div>
        </div>
      </section>

      {/* Actual footer */}
      <div className="border-t border-border py-12 bg-card">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
          <img src={gooflyLogo} alt="Goofly" className="h-8 rounded-xl" />
          <p className="text-sm text-muted-foreground font-semibold">
            {t("© 2026 Goofly. Travel different. 🌍", "© 2026 Goofly. 旅行，唔同。🌍")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
