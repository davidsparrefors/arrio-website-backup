import { useState } from "react";
import { Button } from "@/components/ui/button";
import WaitlistModal from "./WaitlistModal";
import ContactModal from "./ContactModal";

// Temporary placeholder - user will upload the actual image
const heroImagePlaceholder = "/placeholder.svg";

const LandingHero = () => {
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImagePlaceholder})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-white text-architectural mb-6 reveal">
          Transparent Velocity in the AI Era
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl text-white/80 font-light tracking-wide max-w-3xl mx-auto mb-12 reveal-delayed">
          Navigating the Organisational Transformation to AI-Native with Objective Clarity of Software Development
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 reveal-delayed">
          <Button
            size="lg"
            onClick={() => setWaitlistOpen(true)}
            className="min-w-[200px] bg-white text-black hover:bg-white/90 font-medium"
          >
            Join the Waitlist
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => setContactOpen(true)}
            className="min-w-[200px] border-white text-white hover:bg-white/10 font-medium"
          >
            Contact Us
          </Button>
        </div>
      </div>
      
      {/* Modals */}
      <WaitlistModal open={waitlistOpen} onOpenChange={setWaitlistOpen} />
      <ContactModal open={contactOpen} onOpenChange={setContactOpen} />
    </section>
  );
};

export default LandingHero;
