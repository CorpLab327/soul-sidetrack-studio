import { Helmet } from "react-helmet-async";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import VisionSection from "@/components/VisionSection";
import ThoughtBubbleSection from "@/components/ThoughtBubbleSection";
import SidetrackOfTheWeek from "@/components/SidetrackOfTheWeek";
import CrewSection from "@/components/CrewSection";
import Footer from "@/components/Footer";

const Story = () => (
  <LanguageProvider>
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Our Story | GooFly — Travel is Therapy</title>
        <meta
          name="description"
          content="Why we built GooFly: travel as therapy, not a checklist. The story behind the sidetrack, Kiwee and the Founding Crew."
        />
        <link rel="canonical" href="https://goofly.io/story" />
        <meta property="og:title" content="Our Story | GooFly — Travel is Therapy" />
        <meta property="og:description" content="Why we built GooFly: travel as therapy, not a checklist." />
        <meta property="og:url" content="https://goofly.io/story" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <Navbar />
      <div className="pt-16">
        <VisionSection />
        <ThoughtBubbleSection />
        <SidetrackOfTheWeek />
        <CrewSection />
      </div>
      <Footer />
    </div>
  </LanguageProvider>
);

export default Story;
