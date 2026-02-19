import LandingNavigation from "@/components/LandingNavigation";
import { usePageMeta } from "@/hooks/usePageMeta";
import LandingHero from "@/components/LandingHero";
import LandingOverview from "@/components/LandingOverview";
import LandingCTA from "@/components/LandingCTA";
import LandingFooter from "@/components/LandingFooter";

const Index = () => {
  usePageMeta({
    path: "/",
    title: "Arrio: Software Visibility in the AI Era",
    description: "Navigating the Organisational Transformation to AI-Native with Objective Clarity of Software Development. Join the waitlist for early access.",
  });
  return (
    <div className="min-h-screen">
      <LandingNavigation />
      <main id="main-content">
        <LandingHero />
        <LandingOverview />
        <LandingCTA />
      </main>
      <LandingFooter />
    </div>
  );
};

export default Index;
