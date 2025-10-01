import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Gallery from "./pages/Gallery";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";
import OurServices from "./pages/OurServices";
import ReligiousStatues from "./pages/ReligiousStatues";
import CustomSculptures from "./pages/CustomSculptures";
import DecorativeArtifacts from "./pages/DecorativeArtifacts";
import ArchitecturalElements from "./pages/ArchitecturalElements";
import MarbleGuide from "./pages/MarbleGuide";
import CareMaintenance from "./pages/CareMaintenance";
import DesignInspiration from "./pages/DesignInspiration";
import Faqs from "./pages/Faqs";
import { ThemeProvider } from "@/components/ThemeProvider";
import ProductDetail from "./pages/ProductDetail";
import BangaloreMarbleStatues from "./pages/BangaloreMarbleStatues";
import HinduMarbleIdolsBangalore from "./pages/HinduMarbleIdolsBangalore";
import CustomMarbleSculpturesBangalore from "./pages/CustomMarbleSculpturesBangalore";
import MarbleTemplesArchitecturalBangalore from "./pages/MarbleTemplesArchitecturalBangalore";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/services" element={<OurServices />} />
            <Route path="/services/religious-statues" element={<ReligiousStatues />} />
            <Route path="/services/custom-sculptures" element={<CustomSculptures />} />
            <Route path="/services/decorative-artifacts" element={<DecorativeArtifacts />} />
            <Route path="/services/architectural-elements" element={<ArchitecturalElements />} />
            <Route path="/marble-guide" element={<MarbleGuide />} />
            <Route path="/care-maintenance" element={<CareMaintenance />} />
            <Route path="/design-inspiration" element={<DesignInspiration />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/product/:slug" element={<ProductDetail />} />
            <Route path="/faqs" element={<Faqs />} />
            {/* Location & Pillar pages */}
            <Route path="/bangalore/marble-statues" element={<BangaloreMarbleStatues />} />
            <Route path="/bangalore/hindu-marble-idols" element={<HinduMarbleIdolsBangalore />} />
            <Route path="/bangalore/custom-marble-sculptures" element={<CustomMarbleSculpturesBangalore />} />
            <Route path="/bangalore/marble-temples-architectural-elements" element={<MarbleTemplesArchitecturalBangalore />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
