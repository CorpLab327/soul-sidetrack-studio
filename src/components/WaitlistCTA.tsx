import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import EmailSignup, { StickerAirplane, StickerPassport } from "@/components/EmailSignup";

const WaitlistCTA = () => {
  const { t } = useLang();

  return (
    <section className="py-16 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/5 to-transparent" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto relative"
        >
          {/* Floating stickers */}
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [-8, 4, -8] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -left-6 w-16 sm:w-20 pointer-events-none hidden sm:block"
          >
            <StickerAirplane />
          </motion.div>
          <motion.div
            animate={{ y: [0, -6, 0], rotate: [5, -5, 5] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
            className="absolute -top-8 -right-4 w-12 sm:w-14 pointer-events-none hidden sm:block"
          >
            <StickerPassport />
          </motion.div>

          <EmailSignup
            caption="Ready to find your match? Join the waitlist."
            captionZh="準備好搵到你嘅 Match？加入等候名單。"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default WaitlistCTA;
