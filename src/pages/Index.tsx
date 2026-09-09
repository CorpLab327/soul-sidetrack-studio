import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LanguageProvider, useLang } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import EarlyAccessSection from "@/components/EarlyAccessSection";
import AppScreensGallery from "@/components/AppScreensGallery";
import WaitlistCTA from "@/components/WaitlistCTA";
import Footer from "@/components/Footer";

const explore = [
  {
    to: "/features",
    emoji: "📱",
    titleEn: "Inside the App",
    titleZh: "App 內裡",
    descEn: "Sensory profile, matched activities, itinerary, collections and challenges.",
    descZh: "感官檔案、配對活動、行程、收藏同挑戰任務。",
  },
  {
    to: "/story",
    emoji: "🧡",
    titleEn: "Our Story",
    titleZh: "創始初衷",
    descEn: "Why we believe travel is therapy, not a checklist.",
    descZh: "點解我哋相信旅行係治療，唔係打卡清單。",
  },
  {
    to: "/blog",
    emoji: "✍️",
    titleEn: "Sidetrack Journal",
    titleZh: "偏門日誌",
    descEn: "Hidden spots and slow travel stories from the crew.",
    descZh: "隱世地方同慢遊故事。",
  },
];

const IndexContent = () => {
  const { t } = useLang();
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <EarlyAccessSection />

      {/* App preview */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <span className="text-sm font-bold text-secondary tracking-widest uppercase">
              📱 {t("A Peek Inside", "偷睇一眼")}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold mt-4">
              {t("This is what ", "GooFly ")}
              <span className="gradient-text-orange">{t("GooFly feels like.", "係咁樣嘅感覺。")}</span>
            </h2>
          </div>
          <AppScreensGallery limit={4} />
          <div className="text-center mt-12">
            <Link
              to="/features"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-bold btn-bouncy glow-orange"
            >
              {t("See all app screens →", "睇全部畫面 →")}
            </Link>
          </div>
        </div>
      </section>

      {/* Explore cards */}
      <section className="py-16 bg-gradient-to-b from-background to-secondary/10">
        <div className="container grid gap-6 sm:grid-cols-3 max-w-5xl mx-auto">
          {explore.map((e, i) => (
            <motion.div
              key={e.to}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                to={e.to}
                className="block h-full bg-card border-2 border-border rounded-3xl p-6 hover:border-secondary transition-colors"
              >
                <span className="text-3xl">{e.emoji}</span>
                <h3 className="text-lg font-bold font-display mt-3">{t(e.titleEn, e.titleZh)}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {t(e.descEn, e.descZh)}
                </p>
                <span className="inline-block mt-4 text-sm font-bold text-primary">
                  {t("Explore →", "去睇睇 →")}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <WaitlistCTA />
      <Footer />
    </div>
  );
};

const Index = () => (
  <LanguageProvider>
    <Helmet>
      <title>GooFly | Travel is Therapy. Find Your Sidetrack.</title>
      <meta name="description" content="GooFly matches destinations to your mood with an embedded psychological model and Kiwee, your digital travel companion. Join the Summer 2026 Beta." />
      <link rel="canonical" href="https://goofly.io/" />
      <meta property="og:title" content="GooFly | Travel is Therapy. Find Your Sidetrack." />
      <meta property="og:description" content="GooFly matches destinations to your mood with an embedded psychological model and Kiwee, your digital travel companion. Join the Summer 2026 Beta." />
      <meta property="og:url" content="https://goofly.io/" />
      <meta property="og:image" content="https://goofly.io/og-image.png" />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
    <IndexContent />
  </LanguageProvider>
);

export default Index;
