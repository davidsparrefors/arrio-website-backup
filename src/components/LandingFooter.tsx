import { Link } from "react-router-dom";
import arrioLogo from "@/assets/arrio-logo-full.svg";

const LandingFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 bg-arrio-base-purple" aria-label="Site footer">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand Column */}
          <div>
            <img 
              src={arrioLogo} 
              alt="Arrio" 
              className="h-8 mb-4"
            />
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Transforming software development from an opaque cost center 
              into a predictable, high-leverage engine for business value.
            </p>
            <p className="text-white/60 text-sm">
              © {currentYear} Arrio. All rights reserved.
            </p>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white font-medium mb-4">Contact</h4>
            <a 
              href="mailto:david@arrio.ai" 
              className="text-arrio-sage hover:text-white transition-colors text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-arrio-sage rounded"
            >
              david@arrio.ai
            </a>
          </div>

          {/* Connect Column */}
          <div>
            <h4 className="text-white font-medium mb-4">Connect</h4>
            <a 
              href="https://www.linkedin.com/in/david-sparrefors/"
              target="_blank" 
              rel="noopener noreferrer"
              className="text-arrio-sage hover:text-white transition-colors text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-arrio-sage rounded"
            >
              LinkedIn <span className="sr-only">(opens in new tab)</span>
            </a>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="text-white font-medium mb-4">Legal</h4>
            <div className="flex flex-col gap-2">
              <Link to="/privacy" className="text-arrio-sage hover:text-white transition-colors text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-arrio-sage rounded">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-arrio-sage hover:text-white transition-colors text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-arrio-sage rounded">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
