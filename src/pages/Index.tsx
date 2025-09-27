import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BeadsRain from "@/components/BeadsRain";
import Chatbot from "@/components/Chatbot";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import WhatsAppBanner from "@/components/WhatsAppBanner";
import { Suspense, lazy } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import logo from "@/assets/logo.png";
import SEO from "@/components/SEO";
import { SITE } from "@/lib/seo";

const FeaturedProducts = lazy(() => import("@/components/FeaturedProducts"));
const AboutSection = lazy(() => import("@/components/AboutSection"));
const Testimonials = lazy(() => import("@/components/Testimonials"));
const ContactSection = lazy(() => import("@/components/ContactSection"));

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <SEO
        title="Premium Marble Statues, Sculptures & Artifacts in Bangalore"
        description="Buy handcrafted marble statues, Hindu idols, custom sculptures, decorative artifacts and architectural elements in Bangalore. Premium craftsmanship and pan‑India delivery."
        canonicalPath="/"
        image={`${SITE.url}/placeholder.svg`}
        type="website"
      />
      {/* Beads overlay */}
      <BeadsRain density={3.5} />
      <Header />
      <main id="main-content" className="pt-16">
        <Hero />
        <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-16"><Skeleton className="h-10 w-1/3 mb-6" /><Skeleton className="h-64 w-full" /></div>}>
          <FeaturedProducts />
        </Suspense>
        <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-16"><Skeleton className="h-10 w-1/3 mb-6" /><Skeleton className="h-64 w-full" /></div>}>
          <AboutSection />
        </Suspense>
        <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-16"><Skeleton className="h-10 w-1/3 mb-6" /><Skeleton className="h-64 w-full" /></div>}>
          <Testimonials />
        </Suspense>
        <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-16"><Skeleton className="h-10 w-1/3 mb-6" /><Skeleton className="h-64 w-full" /></div>}>
          <ContactSection />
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

      {/* World-Class Chatbot */}
      <Chatbot />

      {/* Beautiful WhatsApp CTA */}
      <WhatsAppCTA />
    </div>
  );
};

export default Index;
