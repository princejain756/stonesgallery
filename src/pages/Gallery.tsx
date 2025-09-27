import { Suspense, lazy } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Header from "@/components/Header";
import BeadsRain from "@/components/BeadsRain";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import WhatsAppBanner from "@/components/WhatsAppBanner";
import logo from "@/assets/logo.png";
import SEO from "@/components/SEO";

const ProductGallery = lazy(() => import("@/components/ProductGallery"));
const PortfolioShowcase = lazy(() => import("@/components/PortfolioShowcase"));
const LuxuryShowcase = lazy(() => import("@/components/LuxuryShowcase"));

const Gallery = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <SEO
        title="Marble Statues & Sculptures Gallery in Bangalore"
        description="Browse Stones Gallery’s collection of handcrafted marble statues, Hindu idols, custom sculptures, decorative artifacts and architectural elements."
        canonicalPath="/gallery"
      />
      {/* Beads overlay */}
      <BeadsRain density={2} />
      <Header />
      
      <main id="main-content" className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-charcoal via-charcoal/95 to-black text-white">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-gradient-gold">Exclusive</span>
              <span className="text-gold"> Gallery</span>
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Explore our complete collection of divine marble masterpieces, 
              each crafted with unparalleled artistry and spiritual significance.
            </p>
          </div>
        </section>

        {/* Product Gallery */}
        <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-16"><Skeleton className="h-10 w-1/3 mb-6" /><Skeleton className="h-64 w-full" /></div>}>
          <ProductGallery />
        </Suspense>

        {/* Portfolio Showcase */}
        <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-16"><Skeleton className="h-10 w-1/3 mb-6" /><Skeleton className="h-64 w-full" /></div>}>
          <PortfolioShowcase />
        </Suspense>

        {/* Luxury Showcase */}
        <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-16"><Skeleton className="h-10 w-1/3 mb-6" /><Skeleton className="h-64 w-full" /></div>}>
          <LuxuryShowcase />
        </Suspense>
      </main>

      {/* WhatsApp Banner */}
      <WhatsAppBanner />

      {/* Footer */}
      <footer className="bg-charcoal text-marble-white py-12" role="contentinfo">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center overflow-hidden">
                  <img src={logo} alt="Stones Gallery Logo" className="w-full h-full object-cover" />
                </div>
                <span className="text-xl font-bold">Stones Gallery</span>
              </div>
              <p className="text-marble-white/70 mb-4">
                Premium marble craftsmanship since 2019. Creating divine beauty in stone with traditional artistry and modern precision.
              </p>
              <p className="text-sm text-marble-white/60">
                GST Registered | Active LLP | Bangalore, Karnataka
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Our Services</h3>
              <ul className="space-y-2 text-marble-white/70">
                <li><a href="/services" className="hover:text-accent transition-colors">Our Services</a></li>
                <li><a href="/services/religious-statues" className="hover:text-accent transition-colors">Religious Statue Manufacturing</a></li>
                <li><a href="/services/custom-sculptures" className="hover:text-accent transition-colors">Custom Marble Sculptures</a></li>
                <li><a href="/services/decorative-artifacts" className="hover:text-accent transition-colors">Decorative Artifacts</a></li>
                <li><a href="/services/architectural-elements" className="hover:text-accent transition-colors">Architectural Elements</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Explore</h3>
              <ul className="space-y-2 text-marble-white/70">
                <li><a href="/bangalore/marble-statues" className="hover:text-accent transition-colors">Buy Marble Statues in Bangalore</a></li>
                <li><a href="/gallery" className="hover:text-accent transition-colors">Gallery</a></li>
                <li><a href="/blog" className="hover:text-accent transition-colors">Blog & Insights</a></li>
                <li><a href="/marble-guide" className="hover:text-accent transition-colors">Marble Guide</a></li>
                <li><a href="/care-maintenance" className="hover:text-accent transition-colors">Care & Maintenance</a></li>
                <li><a href="/design-inspiration" className="hover:text-accent transition-colors">Design Inspiration</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Contact</h3>
              <div className="space-y-2 text-marble-white/70">
                <p>stonesgallery@gmail.com</p>
                <p>Bangalore, Karnataka</p>
                <p>Directors: Dinesh Kumar Jain & Taruna Jain</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-marble-white/20 mt-8 pt-8 text-center text-marble-white/60">
            <p>&copy; 2025 Stones Gallery. All rights reserved. Crafted with tradition and innovation.</p>
          </div>
        </div>
      </footer>

      {/* Beautiful WhatsApp CTA */}
      <WhatsAppCTA />
    </div>
  );
};

export default Gallery;
