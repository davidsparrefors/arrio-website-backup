import { useState } from "react";
import { Button } from "@/components/ui/button";
import WaitlistModal from "./WaitlistModal";

const LandingCTA = () => {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  return (
    <section className="py-24 md:py-32 bg-gradient-to-br from-arrio-blue via-arrio-purple to-arrio-base-purple relative overflow-hidden">
      {/* Sage green accent elements */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-arrio-sage/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-arrio-sage/10 rounded-full blur-3xl translate-x-1/4 translate-y-1/4" />
      <div className="absolute top-1/2 right-0 w-24 h-24 bg-arrio-sage/5 rounded-full blur-2xl translate-x-1/2" />
      
      <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
        <p className="text-sm tracking-widest text-arrio-sage mb-4">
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
          className="bg-arrio-sage hover:bg-arrio-sage/90 text-arrio-base-purple px-10 py-6 text-lg font-medium"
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
