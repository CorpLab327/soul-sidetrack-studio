import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { useCms } from "@/hooks/useCms";
import kiweeImg from "@/assets/kiwee-hummingbird.png";

const KiweeSection = () => {
  const { t } = useLang();
  const { c } = useCms();

  return (
    <section id="kiwee-section" className="py-24 relative overflow-hidden">
      <div className="absolute top-10 left-[15%] w-56 h-56 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
          {/* Kiwee Character in blue circle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100 }}
            className="relative flex-shrink-0"
          >
            <div className="w-52 h-52 sm:w-60 sm:h-60 rounded-full bg-secondary/20 flex items-center justify-center relative">
              <div className="absolute inset-0 rounded-full bg-secondary/10 animate-pulse" />
              {/* Hovering hummingbird with wing flutter */}
              <motion.img
                src={kiweeImg}
                alt="Kiwee the Tech-Hummingbird"
                className="relative w-40 sm:w-48"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              {/* Digital trail glow */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background: "radial-gradient(circle, hsl(189 72% 73% / 0.15) 0%, transparent 70%)",
                }}
                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <motion.div
              animate={{ rotate: [0, 20, 0, 20, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              className="absolute -top-2 -right-2 text-3xl"
            >
              👋
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="text-sm font-bold text-secondary tracking-widest uppercase">
              🤖 {c("kiwee_label", "Your Travel Buddy", "你嘅旅伴")}
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-6">
              {c("kiwee_title_1", "Meet ", "認識 ")}
              <span className="gradient-text-blue">{c("kiwee_title_2", "Kiwee", "Kiwee")}</span>
            </h2>

            {/* Speech Bubble */}
            <div className="relative bg-card border-2 border-secondary/20 rounded-3xl p-6 mb-6 shadow-sm">
              <div className="absolute -left-3 top-8 w-6 h-6 bg-card border-l-2 border-b-2 border-secondary/20 rotate-45 hidden md:block" />
              <p className="text-lg font-bold text-foreground">
                {c("kiwee_quote", '"Follow me for the sidetracks—surprises guaranteed! 😏"', '"跟我行偏門，包你有驚喜！😏"')}
              </p>
              <p className="text-xs font-bold text-secondary mt-3">— Kiwee the Tech-Hummingbird ❤️</p>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {c("kiwee_desc", "Kiwee is your cheeky tech-hummingbird who gets your vibe and curates every sidetrack adventure just for you. Think of it as a friend who always knows the coolest spots — and zips there at lightspeed. ⚡", "Kiwee 係你嘅搞鬼科技蜂鳥，佢完全 Get 到你嘅 Vibe，為你度身訂造每一個偏門冒險。就好似一個永遠知道最型地方嘅朋友 — 仲以光速飛到。⚡")}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default KiweeSection;
