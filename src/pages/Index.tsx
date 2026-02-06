import LandingNavigation from "@/components/LandingNavigation";
import { useCanonical } from "@/hooks/useCanonical";
import LandingHero from "@/components/LandingHero";
import LandingOverview from "@/components/LandingOverview";
import LandingCTA from "@/components/LandingCTA";
import LandingFooter from "@/components/LandingFooter";

const Index = () => {
  useCanonical("/");
  return (
    <div className="min-h-screen">
      <LandingNavigation />
      <LandingHero />
      <LandingOverview />
      <LandingCTA />
      <LandingFooter />
    </div>
  );
};

export default Index;
