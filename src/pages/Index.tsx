import { LanguageProvider } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import LabSection from "@/components/LabSection";
import ChallengeSection from "@/components/ChallengeSection";
import MemoryVaultSection from "@/components/MemoryVaultSection";
import KiweeSection from "@/components/KiweeSection";
import CrewSection from "@/components/CrewSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background noise-overlay">
        <Navbar />
        <HeroSection />
        <LabSection />
        <ChallengeSection />
        <MemoryVaultSection />
        <KiweeSection />
        <CrewSection />
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default Index;
