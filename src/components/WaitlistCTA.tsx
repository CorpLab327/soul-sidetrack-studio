import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import EmailSignup, { StickerAirplane, StickerPassport, StickerTherapyBandaid } from "@/components/EmailSignup";

const WaitlistCTA = () => {
  const { t } = useLang();

  return (
    <section id="waitlist-cta" className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/5 to-transparent" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto relative"
        >
          {/* Therapy bandaid sticker near this psychology section */}
          <motion.div
            animate={{ y: [0, -6, 0], rotate: [-8, 4, -8] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-8 left-1/2 -translate-x-1/2 w-20 sm:w-24 pointer-events-none hidden sm:block"
          >
            <StickerTherapyBandaid />
          </motion.div>

          <EmailSignup
            sourceTag="psychology"
            caption="Ready to find your match? Join the waitlist."
            captionZh="準備好搵到你嘅 Match？加入等候名單。"
            stickerLeft={<StickerAirplane />}
            stickerRight={<StickerPassport />}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default WaitlistCTA;
