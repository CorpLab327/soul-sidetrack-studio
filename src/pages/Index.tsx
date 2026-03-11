import { LanguageProvider } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import VibeCheckSection from "@/components/VibeCheckSection";
import AppExperienceSection from "@/components/AppExperienceSection";
import SideQuestSection from "@/components/SideQuestSection";
import AutoVlogSection from "@/components/AutoVlogSection";
import KiweeSection from "@/components/KiweeSection";
import CrewSection from "@/components/CrewSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <HeroSection />
        <VibeCheckSection />
        <AppExperienceSection />
        <SideQuestSection />
        <AutoVlogSection />
        <KiweeSection />
        <CrewSection />
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default Index;
