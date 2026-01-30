import arrioLogo from "@/assets/arrio-logo-full.svg";

const LandingNavigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto px-6 py-6 flex items-center">
        <img 
          src={arrioLogo} 
          alt="Arrio" 
          className="h-8 md:h-10"
        />
      </div>
    </nav>
  );
};

export default LandingNavigation;
