import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { LanguageProvider, useLang } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import AppScreensGallery from "@/components/AppScreensGallery";
import VibeCheckSection from "@/components/VibeCheckSection";
import BeyondAlgorithmSection from "@/components/BeyondAlgorithmSection";
import AppExperienceSection from "@/components/AppExperienceSection";
import HowWeRollSection from "@/components/HowWeRollSection";
import SideQuestSection from "@/components/SideQuestSection";
import AutoVlogSection from "@/components/AutoVlogSection";
import KiweeSection from "@/components/KiweeSection";
import Footer from "@/components/Footer";

const FeaturesContent = () => {
  const { t } = useLang();
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-32 pb-16 bg-gradient-to-b from-secondary/15 to-background">
        <div className="container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-sm font-bold text-secondary tracking-widest uppercase">
              📱 {t("Inside the App", "App 內裡")}
            </span>
            <h1 className="text-4xl sm:text-6xl font-bold mt-4">
              {t("Every screen of ", "GooFly 每一頁，")}
              <span className="gradient-text-orange">{t("your sidetrack.", "都係你嘅偏門路線。")}</span>
            </h1>
            <p className="text-muted-foreground mt-5 max-w-2xl mx-auto text-lg">
              {t(
                "From the sensory questions to matched activities, trip planning, collections and challenges — here is the whole GooFly experience.",
                "由感官問答、配對活動，到行程規劃、收藏同挑戰任務，GooFly 全部體驗都喺呢度。"
              )}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <AppScreensGallery />
        </div>
      </section>

      <VibeCheckSection />
      <BeyondAlgorithmSection />
      <AppExperienceSection />
      <HowWeRollSection />
      <SideQuestSection />
      <AutoVlogSection />
      <KiweeSection />
      <Footer />
    </div>
  );
};

const Features = () => (
  <LanguageProvider>
    <Helmet>
      <title>GooFly Features | Inside the Travel App for Sidetrackers</title>
      <meta
        name="description"
        content="See every GooFly screen: sensory profile, matched activities, itinerary and budget planning, collections, challenges and Kiwee your travel companion."
      />
      <link rel="canonical" href="https://goofly.io/features" />
      <meta property="og:title" content="GooFly Features | Inside the Travel App for Sidetrackers" />
      <meta property="og:description" content="Sensory profile, matched activities, itinerary planning, collections and challenges — the whole GooFly experience." />
      <meta property="og:url" content="https://goofly.io/features" />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
    <FeaturesContent />
  </LanguageProvider>
);

export default Features;
