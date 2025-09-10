import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import ProcessShowcase from "@/components/ProcessShowcase";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <FeaturedProducts />
        <ProcessShowcase />
        <AboutSection />
        <ContactSection />
      </main>
      
      {/* Footer */}
      <footer className="bg-charcoal text-marble-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                  <span className="text-accent-foreground font-bold">D</span>
                </div>
                <span className="text-xl font-bold">Dish Impex LLP</span>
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
                <li>Religious Statue Manufacturing</li>
                <li>Custom Marble Sculptures</li>
                <li>Decorative Artifacts</li>
                <li>Architectural Elements</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-4">Contact</h3>
              <div className="space-y-2 text-marble-white/70">
                <p>dishimpex@gmail.com</p>
                <p>Bangalore, Karnataka</p>
                <p>Directors: Dinesh Kumar Jain & Taruna Jain</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-marble-white/20 mt-8 pt-8 text-center text-marble-white/60">
            <p>&copy; 2024 Dish Impex LLP. All rights reserved. Crafted with tradition and innovation.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
