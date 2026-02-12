import { Button } from "@/components/ui/button";

const LandingCTA = () => {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden" style={{ background: 'radial-gradient(circle at 0% 0%, #39977f 0%, #045695 35%, #1d1640 65%)' }}>
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white mb-6 leading-tight">
          See It In Action
        </h2>
        <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
          Request a proof-of-value analysis of your software development organisation and discover
          what objective clarity looks like for you.
        </p>
        <Button
          asChild
          size="lg"
          className="bg-arrio-forest hover:bg-arrio-forest/90 text-white px-10 py-6 text-lg"
        >
          <a href="mailto:david@arrio.ai?subject=Arrio%20Inquiry">Contact Us</a>
        </Button>
      </div>
    </section>
  );
};

export default LandingCTA;
