import { Button } from "@/components/ui/button";
import marbleTexture from "@/assets/marble-texture.jpg";
import { useEffect, useState } from "react";

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center parallax-scroll"
        style={{ 
          backgroundImage: `url(${marbleTexture})`,
          transform: `translateY(${scrollY * 0.5}px)`
        }}
      >
        <div className="absolute inset-0 hero-gradient opacity-95"></div>
        
        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-accent/30 rounded-full animate-float"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 3) * 20}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + i * 0.5}s`
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Content with Enhanced Animations */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="marble-texture p-16 rounded-3xl elegant-shadow animate-fade-in glass-effect">
          <div className="space-y-8">
            <div className="animate-slide-up">
              <h1 className="text-6xl md:text-8xl font-bold leading-tight">
                <span className="block text-gradient animate-scale-in">Exquisite Marble</span>
                <span className="block text-accent animate-glow text-5xl md:text-7xl mt-4">
                  Craftsmanship
                </span>
                <span className="block text-3xl md:text-4xl text-muted-foreground font-serif mt-4 animate-fade-in" style={{animationDelay: '0.3s'}}>
                  Since 2019
                </span>
              </h1>
            </div>
            
            <div className="animate-fade-in" style={{animationDelay: '0.6s'}}>
              <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed font-light">
                Premium Hindu religious statues & decorative marble artifacts handcrafted in Bangalore 
                <span className="text-accent font-medium"> with traditional artistry and modern precision</span>
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16 animate-slide-up" style={{animationDelay: '0.9s'}}>
              <Button variant="hero" size="lg" className="text-lg px-12 py-8 rounded-2xl transform hover:scale-110 transition-all duration-500">
                <span className="mr-2">✨</span>
                Explore Masterpieces
              </Button>
              <Button variant="outline-hero" size="lg" className="text-lg px-12 py-8 rounded-2xl backdrop-blur-sm">
                <span className="mr-2">💎</span>
                Custom Quote
              </Button>
            </div>
            
            {/* Enhanced Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 animate-fade-in" style={{animationDelay: '1.2s'}}>
              {[
                { icon: "🏛️", title: "GST Registered", desc: "Fully compliant business" },
                { icon: "⭐", title: "6+ Years Experience", desc: "Proven craftsmanship" },
                { icon: "💎", title: "Premium Quality", desc: "Finest marble materials" }
              ].map((item, i) => (
                <div key={i} className="glass-effect p-6 rounded-xl hover:scale-105 transition-all duration-300 group">
                  <div className="text-3xl mb-2 group-hover:animate-float">{item.icon}</div>
                  <div className="font-semibold text-charcoal mb-1">{item.title}</div>
                  <div className="text-sm text-muted-foreground">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-accent rounded-full flex justify-center">
          <div className="w-1 h-3 bg-accent rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;