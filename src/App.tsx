import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import InactivePage from "./pages/InactivePage";
import About from "./pages/About";
import Services from "./pages/Services";

import PrivacyPolicy from "./pages/PrivacyPolicy";
import Documentation from "./pages/Documentation";
import TrustCentre from "./pages/TrustCentre";
import TermsOfService from "./pages/TermsOfService";
import NotFound from "./pages/NotFound";
import CookieConsent from "./components/CookieConsent";
import { initConsentedTracking } from "./components/CookieConsent";

const queryClient = new QueryClient();

// Load tracking scripts if user previously consented
initConsentedTracking();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/work" element={<InactivePage path="/work" title="Our Work" />} />
          <Route path="/services" element={<InactivePage path="/services" title="Services" />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<InactivePage path="/contact" title="Contact" />} />
          <Route path="/blog" element={<InactivePage path="/blog" title="Insights" />} />
          <Route path="/blog/:id" element={<InactivePage path="/blog" title="Blog Post" />} />
          <Route path="/documentation" element={<Documentation />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/trust" element={<TrustCentre />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <CookieConsent />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
