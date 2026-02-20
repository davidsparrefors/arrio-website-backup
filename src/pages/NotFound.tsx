import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { usePageMeta } from "@/hooks/usePageMeta";
import LandingNavigation from "@/components/LandingNavigation";
import LandingFooter from "@/components/LandingFooter";

const NotFound = () => {
  const location = useLocation();

  usePageMeta({
    path: location.pathname,
    title: "Page Not Found - Arrio",
    description: "The page you're looking for could not be found. Return to the Arrio homepage.",
    noindex: true,
  });

  useEffect(() => {
    if (import.meta.env.DEV) {
      console.error("404 Error: User attempted to access non-existent route:", location.pathname);
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <LandingNavigation />
      <main
        id="main-content"
        className="flex-1 flex items-center justify-center px-6 py-32"
      >
        <div className="text-center max-w-md">
          <p className="text-sm font-medium uppercase tracking-widest text-arrio-forest mb-4">
            404 — Page Not Found
          </p>
          <h1 className="text-5xl font-bold text-foreground mb-4">
            Lost in the code?
          </h1>
          <p className="text-muted-foreground leading-relaxed mb-8">
            The page you're looking for doesn't exist or has been moved. Let's get you back to solid ground.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-arrio-forest text-white text-sm font-medium hover:bg-arrio-forest/90 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-arrio-forest"
          >
            Return to Home
          </Link>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
};

export default NotFound;
