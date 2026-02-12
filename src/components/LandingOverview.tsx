const LandingOverview = () => {
  const valueProps = [
    {
      title: "For C-Level Executives",
      description: "Data-driven insights into real-world productivity, eliminating the 'black box' of engineering costs and transforming software development into a predictable, high-leverage engine for business value."
    },
    {
      title: "For Procurement Teams",
      description: "Transparency to audit outsourced partners and ensure third-party spend translates into high-value results rather than just billable hours."
    },
    {
      title: "For M&A & Technical Due Diligence",
      description: "Audit-grade diligence to unmask hidden technical debt and ensure software assets represent genuine value rather than subjective management claims."
    },
    {
      title: "For AI-Native Transformation",
      description: "Navigate the transition to AI-native development and effectively decouple headcount from revenue growth with verifiable productivity baselines."
    }
  ];

  return (
    <section id="overview" className="py-24 md:py-32 bg-arrio-sage/10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Left Column */}
          <div>
            <p className="text-sm tracking-widest text-arrio-base-purple mb-4">
              WHAT WE DO
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-arrio-base-purple mb-8 leading-tight">
              Objective Clarity for Enterprise Software & Strategy
            </h2>
            <p className="text-arrio-base-purple/80 text-lg leading-relaxed">
              Arrio shifts from subjective "coder-first" activity tracking to a standardised, 
              "code-first" analysis of actual output. By measuring the output and quality of 
              the code itself - rather than vanity metrics like ticket volume or hours logged - 
              we deliver actionable insights into the real-world productivity of both internal 
              teams and external vendors.
            </p>
          </div>

          {/* Right Column - Value Props */}
          <div className="space-y-8">
            {valueProps.map((prop, index) => (
              <div 
                key={index} 
                className="border-l-2 border-arrio-forest pl-6 py-2"
              >
                <h3 className="text-xl font-medium text-arrio-base-purple mb-3">
                  {prop.title}
                </h3>
                <p className="text-arrio-base-purple/80 leading-relaxed">
                  {prop.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingOverview;
