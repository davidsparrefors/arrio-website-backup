import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const CONSENT_KEY = "cookie-consent";

function loadGA4() {
  if (document.getElementById("ga4-script")) return;
  const script = document.createElement("script");
  script.id = "ga4-script";
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=G-95BPQ89DMG";
  document.head.appendChild(script);

  const inline = document.createElement("script");
  inline.id = "ga4-inline";
  inline.textContent = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-95BPQ89DMG');
  `;
  document.head.appendChild(inline);
}

function loadClarity() {
  if (document.getElementById("clarity-script")) return;
  const script = document.createElement("script");
  script.id = "clarity-script";
  script.textContent = `
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "vb316fs09u");
  `;
  document.head.appendChild(script);
}

export function initConsentedTracking() {
  const consent = localStorage.getItem(CONSENT_KEY);
  if (consent === "accepted") {
    loadGA4();
    loadClarity();
  }
}

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    if (visible && bannerRef.current) {
      bannerRef.current.focus();
    }
  }, [visible]);

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, "accepted");
    setVisible(false);
    loadGA4();
    loadClarity();
  };

  const handleDecline = () => {
    localStorage.setItem(CONSENT_KEY, "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6"
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
    >
      <div className="container mx-auto max-w-3xl">
        <div
          ref={bannerRef}
          tabIndex={-1}
          className="bg-arrio-base-purple rounded-lg p-5 md:p-6 shadow-architectural flex flex-col md:flex-row items-start md:items-center gap-4 outline-none"
        >
          <p className="text-white/90 text-sm flex-1">
            We use cookies for analytics to improve your experience.{" "}
            <Link to="/privacy" className="text-arrio-sage hover:text-white underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-arrio-sage rounded">
              Learn more
            </Link>
          </p>
          <div className="flex gap-3 shrink-0">
            <button
              onClick={handleDecline}
              className="px-4 py-2 text-sm text-white/70 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-arrio-sage rounded"
            >
              Decline
            </button>
            <button
              onClick={handleAccept}
              className="px-5 py-2 text-sm bg-arrio-sage text-arrio-base-purple font-medium rounded-md hover:bg-arrio-forest hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-arrio-sage"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
