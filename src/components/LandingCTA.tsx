import { useState } from "react";
import { Button } from "@/components/ui/button";
import WaitlistModal from "./WaitlistModal";

const LandingCTA = () => {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  return (
    <section className="py-24 md:py-32 bg-gradient-to-br from-arrio-base-purple via-arrio-purple to-[#001d83] relative overflow-hidden">
      {/* Subtle overlay gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-arrio-base-purple/40 via-transparent to-arrio-forest/10 pointer-events-none" />
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <p className="text-sm tracking-widest text-arrio-sage/80 mb-4">
          EARLY ACCESS
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white mb-6 leading-tight">
          See It In Action
        </h2>
        <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
          Request a free proof-of-concept analysis of your codebase and discover 
          what objective clarity looks like for your organization.
        </p>
        <Button
          onClick={() => setWaitlistOpen(true)}
          size="lg"
          className="bg-arrio-forest hover:bg-arrio-forest/90 text-white px-10 py-6 text-lg"
        >
          Join the Waitlist
        </Button>
        <p className="text-arrio-sage/60 text-sm mt-6">
          Limited spots available for early partners
        </p>
      </div>

      <WaitlistModal open={waitlistOpen} onOpenChange={setWaitlistOpen} />
    </section>
  );
};

export default LandingCTA;
