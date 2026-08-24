import { Helmet } from "react-helmet-async";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import EarlyAccessSection from "@/components/EarlyAccessSection";
import VibeCheckSection from "@/components/VibeCheckSection";
import BeyondAlgorithmSection from "@/components/BeyondAlgorithmSection";
import ThoughtBubbleSection from "@/components/ThoughtBubbleSection";
import WaitlistCTA from "@/components/WaitlistCTA";
import AppExperienceSection from "@/components/AppExperienceSection";
import HowWeRollSection from "@/components/HowWeRollSection";
import SideQuestSection from "@/components/SideQuestSection";
import AutoVlogSection from "@/components/AutoVlogSection";
import KiweeSection from "@/components/KiweeSection";
import CrewSection from "@/components/CrewSection";
import SidetrackOfTheWeek from "@/components/SidetrackOfTheWeek";
import VisionSection from "@/components/VisionSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <Helmet>
          <title>GooFly | Travel is Therapy. Find Your Sidetrack.</title>
          <meta name="description" content="GooFly matches destinations to your mood with an embedded psychological model and Kiwee, your digital travel companion. Join the Summer 2026 Beta." />
          <link rel="canonical" href="https://goofly.io/" />
          <meta property="og:title" content="GooFly | Travel is Therapy. Find Your Sidetrack." />
          <meta property="og:description" content="GooFly matches destinations to your mood with an embedded psychological model and Kiwee, your digital travel companion. Join the Summer 2026 Beta." />
          <meta property="og:url" content="https://goofly.io/" />
          <meta property="og:image" content="https://goofly.io/og-image.png" />
        </Helmet>
        <Navbar />
        <HeroSection />
        <EarlyAccessSection />
        <VibeCheckSection />
        <BeyondAlgorithmSection />
        <ThoughtBubbleSection />
        <WaitlistCTA />
        <AppExperienceSection />
        <HowWeRollSection />
        <SideQuestSection />
        <AutoVlogSection />
        <KiweeSection />
        <CrewSection />
        <SidetrackOfTheWeek />
        <VisionSection />
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default Index;
