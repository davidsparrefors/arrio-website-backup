// Simplified navigation with just the Arrio logo
// Logo will be added once the user uploads the image

const LandingNavigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto px-6 py-6 flex items-center">
        {/* Logo placeholder - will be replaced with actual logo */}
        <div className="text-white text-2xl font-light tracking-widest">
          ARRIO
        </div>
      </div>
    </nav>
  );
};

export default LandingNavigation;
