import { Link } from "react-router-dom";
import arrioLogo from "@/assets/arrio-logo-full.svg";

const LandingNavigation = () => {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded-md focus:outline-none"
      >
        Skip to main content
      </a>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent" aria-label="Main navigation">
        <div className="container mx-auto px-6 py-6 flex items-center">
          <Link to="/" aria-label="Arrio — go to homepage">
            <img
              src={arrioLogo}
              alt="Arrio"
              className="h-8 md:h-10"
            />
          </Link>
        </div>
      </nav>
    </>
  );
};

export default LandingNavigation;
