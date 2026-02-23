import dashboardImg from "@/assets/dashboard-preview.jpg";
import heroPersonImg from "@/assets/hero-person.jpg";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarqueeTicker from "@/components/MarqueeTicker";
import DashboardPreview from "@/components/DashboardPreview";
import ProblemSolutionSection from "@/components/ProblemSolutionSection";
import FeaturesSection from "@/components/FeaturesSection";
import MetricsSection from "@/components/MetricsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import AICapabilitiesSection from "@/components/AICapabilitiesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingSection from "@/components/PricingSection";
import RoadmapSection from "@/components/RoadmapSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export { dashboardImg, heroPersonImg };

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Navbar />
      <HeroSection />
      <MarqueeTicker />
      <DashboardPreview />
      <ProblemSolutionSection />
      <FeaturesSection />
      <MetricsSection />
      <HowItWorksSection />
      <AICapabilitiesSection />
      <TestimonialsSection />
      <PricingSection />
      <RoadmapSection />
      <CtaSection />
      <Footer />
    </div>
  );
};

export default Index;
