import LandingNavigation from "@/components/LandingNavigation";
import LandingFooter from "@/components/LandingFooter";
import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";
import { User, ImageIcon, Target, Shield, Handshake, ChevronRight } from "lucide-react";

const About = () => {
  usePageMeta({
    path: "/about",
    title: "About Us - Arrio",
    description: "Learn about Arrio's mission to bring objective clarity to enterprise software visibility and strategy.",
    noindex: true,
  });

  const values = [
    {
      icon: <Target className="w-6 h-6 text-arrio-forest" />,
      title: "Clarity",
      description: "We believe every business deserves a clear, unambiguous view of its software investments and outcomes.",
    },
    {
      icon: <Shield className="w-6 h-6 text-arrio-forest" />,
      title: "Integrity",
      description: "Our analysis is rooted in objective, verifiable data — never subjective opinion or vendor-biased metrics.",
    },
    {
      icon: <Handshake className="w-6 h-6 text-arrio-forest" />,
      title: "Partnership",
      description: "We work closely alongside our clients, embedding ourselves in their context to deliver actionable insight.",
    },
  ];

  const team = [
    { name: "Team Member Name", role: "Role / Title", bio: "A short placeholder bio sentence will go here once the team profile is ready." },
    { name: "Team Member Name", role: "Role / Title", bio: "A short placeholder bio sentence will go here once the team profile is ready." },
    { name: "Team Member Name", role: "Role / Title", bio: "A short placeholder bio sentence will go here once the team profile is ready." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <LandingNavigation />

      {/* 1. Hero */}
      <section className="bg-arrio-base-purple pt-40 pb-24">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-1.5 text-xs tracking-widest font-medium">
              <li>
                <Link to="/" className="text-white/50 hover:text-white transition-colors duration-200">Home</Link>
              </li>
              <li><ChevronRight className="w-3 h-3 text-white/30" /></li>
              <li aria-current="page" className="text-white">About</li>
            </ol>
          </nav>
          <p className="text-sm tracking-widest text-arrio-sage mb-6">ABOUT US</p>
          <div className="w-12 h-0.5 bg-arrio-forest mb-8" />
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-white mb-8 leading-tight max-w-3xl">
            We make software visible.
          </h1>
          <p className="text-white/60 text-lg max-w-xl leading-relaxed">
            Placeholder intro copy. A brief, punchy statement about who Arrio is and what drives us will live here.
          </p>
        </div>
      </section>

      {/* 2. Mission Statement — Two-Column */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
            <div>
              <p className="text-3xl md:text-4xl font-light text-arrio-base-purple leading-snug">
                "Placeholder mission statement. This will be replaced with our core mission in one or two compelling sentences."
              </p>
            </div>
            <div className="space-y-6 pt-2">
              <p className="text-muted-foreground text-lg leading-relaxed">
                Placeholder paragraph one. This section will describe who Arrio is, what we do, and why we exist. The copy here will be short, direct, and focused on the value we deliver.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Placeholder paragraph two. Additional context about Arrio's founding story, approach, or positioning can be placed here. Keep it concise and reader-friendly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Image + Text Block */}
      <section className="py-24 bg-arrio-sage/10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Image placeholder */}
            <div className="aspect-[4/3] rounded-lg bg-arrio-sage/20 flex flex-col items-center justify-center border border-arrio-sage/30">
              <ImageIcon className="w-10 h-10 text-arrio-forest/40 mb-3" />
              <p className="text-sm text-muted-foreground">Team or office photo placeholder</p>
            </div>
            {/* Text */}
            <div>
              <p className="text-sm tracking-widest text-arrio-forest mb-4">OUR STORY</p>
              <h2 className="text-3xl md:text-4xl font-light text-arrio-base-purple mb-6 leading-tight">
                Placeholder section heading
              </h2>
              <div className="border-l-2 border-arrio-forest pl-6 space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Placeholder body copy. This section tells our story — where Arrio came from, what problem we saw that others weren't solving, and how that shaped what we built.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  A second paragraph can expand on the journey or highlight a key turning point. Real copy will be added here soon.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Values / Principles */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 max-w-7xl">
          <p className="text-sm tracking-widest text-arrio-forest mb-4">OUR VALUES</p>
          <h2 className="text-3xl md:text-4xl font-light text-arrio-base-purple mb-14 leading-tight">
            What we stand for
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v) => (
              <div key={v.title} className="border border-border rounded-lg p-8">
                <div className="mb-5">{v.icon}</div>
                <h3 className="text-xl font-medium text-arrio-base-purple mb-3">{v.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Team Section */}
      <section className="py-24 bg-arrio-sage/10">
        <div className="container mx-auto px-6 max-w-7xl">
          <p className="text-sm tracking-widest text-arrio-forest mb-4">THE TEAM</p>
          <h2 className="text-3xl md:text-4xl font-light text-arrio-base-purple mb-14 leading-tight">
            The people behind Arrio
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {team.map((member, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                {/* Avatar placeholder */}
                <div className="w-24 h-24 rounded-full bg-arrio-sage/30 flex items-center justify-center mb-5 border border-arrio-sage/40">
                  <User className="w-10 h-10 text-arrio-forest/50" />
                </div>
                <h3 className="text-lg font-medium text-arrio-base-purple mb-1">{member.name}</h3>
                <p className="text-sm text-arrio-forest mb-3 tracking-wide">{member.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact CTA */}
      <section className="py-20 bg-arrio-base-purple">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-4">Want to know more?</h2>
          <p className="text-white/60 mb-10 text-lg">
            Reach out — we'd love to tell you about what we're building.
          </p>
          <a
            href="mailto:david@arrio.ai"
            className="inline-block bg-arrio-forest text-white px-8 py-3.5 rounded-md text-sm font-medium hover:bg-arrio-forest/90 transition-colors"
          >
            Get in touch
          </a>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
};

export default About;
