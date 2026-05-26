import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import LandingPage from "@/pages/LandingPage";
import SystemPage from "@/pages/SystemPage";
import DataPlatformPage from "@/pages/DataPlatformPage";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

// Hash-anchor scroll with 80px sticky-header offset (mirrors original router.options.ts).
function ScrollBehavior() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const tid = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }, 200);
      return () => clearTimeout(tid);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname, location.hash]);
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider delayDuration={200}>
      <Toaster />
      <BrowserRouter>
        <ScrollBehavior />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/system" element={<SystemPage />} />
          <Route path="/platform/data-platform" element={<DataPlatformPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
