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
