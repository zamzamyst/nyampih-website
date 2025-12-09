import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import GalleryPage from "./pages/GalleryPage";
import EducationPage from "./pages/EducationPage";
import ArticleDetailPage from "./pages/ArticleDetailPage";
import MarketplacePage from "./pages/MarketplacePage";
import ImpactPage from "./pages/ImpactPage";
import PartnershipPage from "./pages/PartnershipPage";
import KontakPage from "./pages/KontakPage";
import PickupPage from "./pages/PickupPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/tentang-kami" element={<AboutPage />} />
          <Route path="/layanan" element={<ServicesPage />} />
          <Route path="/galeri" element={<GalleryPage />} />
          <Route path="/edukasi" element={<EducationPage />} />
          <Route path="/edukasi/:id" element={<ArticleDetailPage />} />
          <Route path="/marketplace" element={<MarketplacePage />} />
          <Route path="/impact" element={<ImpactPage />} />
          <Route path="/partnership" element={<PartnershipPage />} />
          <Route path="/kontak" element={<KontakPage />} />
          <Route path="/pickup" element={<PickupPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
