import { Button } from "@/components/ui/button";
import herobg from "@/assets/herobg.webp.jpeg";
import shivaStatue from "@/assets/miraclestonex_images_backup/hindu-god-shiva-sitting-on-a-throne.jpg";
import krishnaStatue from "@/assets/miraclestonex_images_backup/gods krishna.jpg";
import ganeshaStatue from "@/assets/miraclestonex_images_backup/ganesha.jpg";
import dancingGirl from "@/assets/miraclestonex_images_backup/dancing-girl-1.webp";
import buddhaStatue from "@/assets/miraclestonex_images_backup/buddha 2.jpg";
import fountainImage from "@/assets/miraclestonex_images_backup/beautiful-white-fountain-with-three-levels.webp";
import ProgressiveImg from "@/components/ProgressiveImg";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useEffect, useState } from "react";

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-label="Hero">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center parallax-scroll"
        style={{ 
          backgroundImage: `url(${herobg})`,
          transform: `translateY(${scrollY * 0.5}px)`
        }}
      >
        <div className="absolute inset-0 hero-gradient opacity-95" aria-hidden="true"></div>
        
        {/* Gold glow */}
        <div className="gold-ring" aria-hidden="true"></div>
      </div>
      
      {/* Content with Enhanced Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left copy */}
          <div className="motion-safe:animate-slide-up">
            <div className="hero-panel rounded-3xl p-8 md:p-10 relative overflow-hidden bg-white/90 backdrop-blur-md border border-white/20 shadow-2xl">
              {/* Top badge row */}
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-accent/20 to-gold/20 border border-accent/30 text-charcoal rounded-full px-6 py-3 mb-8 font-medium shadow-lg backdrop-blur-sm">
                <span className="sparkle" aria-hidden></span>
                <span className="text-sm font-semibold">Est. 2019</span>
                <span className="w-1 h-1 rounded-full bg-charcoal/40" aria-hidden></span>
                <span className="text-sm font-semibold">Premium Marble Artistry</span>
              </div>

              <h1 className="font-sans leading-tight">
                <span className="block text-5xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-gold via-accent to-gold bg-clip-text text-transparent drop-shadow-lg animate-pulse">Exquisite Marble</span>
                <span className="block text-4xl md:text-6xl lg:text-7xl font-bold text-charcoal mt-2 drop-shadow-lg">Artistry</span>
              </h1>

              <div className="ornate-divider" aria-hidden></div>

              <p className="text-lg md:text-xl text-charcoal mt-6 max-w-xl font-medium leading-relaxed">
                Handcrafted Hindu religious statues and decorative artifacts from Bangalore —
                combining traditional artistry with <span className="text-gold font-semibold bg-gradient-to-r from-gold to-accent bg-clip-text text-transparent">modern precision</span>.
              </p>

              {/* chips */}
              <ul className="flex flex-wrap gap-3 mt-8" aria-label="Key highlights">
                <li className="chip bg-gradient-to-r from-accent/10 to-gold/10 border-accent/30 hover:shadow-lg transition-all duration-300"><span aria-hidden>🗿</span> Makrana marble</li>
                <li className="chip bg-gradient-to-r from-gold/10 to-accent/10 border-gold/30 hover:shadow-lg transition-all duration-300"><span aria-hidden>📏</span> Custom sizes</li>
                <li className="chip bg-gradient-to-r from-accent/10 to-gold/10 border-accent/30 hover:shadow-lg transition-all duration-300"><span aria-hidden>🚚</span> Pan-India delivery</li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-6 mt-8">
                <Button 
                  asChild 
                  variant="hero" 
                  size="lg" 
                  className="text-base px-12 py-6 rounded-2xl bg-gradient-to-r from-accent to-gold hover:from-gold hover:to-accent text-white border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group font-semibold"
                >
                  <a href="#products" aria-label="Explore our marble masterpieces">
                    <span className="mr-2 group-hover:rotate-12 transition-transform duration-300">✨</span>
                    Explore Masterpieces
                    <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </a>
                </Button>
                <Button 
                  onClick={() => {
                    const contactSection = document.getElementById('contact');
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  variant="outline-hero" 
                  size="lg" 
                  className="text-base px-12 py-6 rounded-2xl border-2 border-accent text-accent hover:bg-accent hover:text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group font-semibold"
                >
                  <span className="mr-2 group-hover:rotate-12 transition-transform duration-300">💎</span>
                  Custom Quote
                  <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
                </Button>
              </div>

              {/* WhatsApp CTA Section */}
              <div className="mt-6 p-4 bg-gradient-to-r from-accent/5 to-primary/10 rounded-2xl border border-accent/20">
                <p className="text-sm text-charcoal font-medium mb-3 text-center">
                  💬 Get instant quotes and expert guidance
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <WhatsAppButton
                    variant="primary"
                    size="default"
                    person="dinesh"
                    className="flex-1"
                    customMessage="Hello Dinesh! I'm interested in your beautiful marble craftsmanship. Can we discuss a custom project?"
                  />
                  <WhatsAppButton
                    variant="secondary"
                    size="default"
                    person="taruna"
                    className="flex-1"
                    customMessage="Hello Taruna! I'd love to learn more about your marble art collection and get a custom quote."
                  />
                </div>
              </div>
            </div>

            {/* Trust indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              {[
                { icon: "🏛️", title: "GST Registered", desc: "Fully compliant" },
                { icon: "⭐", title: "6+ Years", desc: "Of craftsmanship" },
                { icon: "💎", title: "Premium Marble", desc: "Curated materials" }
              ].map((item, i) => (
                <div key={i} className="hero-panel p-4 rounded-xl">
                  <div className="text-2xl" aria-hidden>{item.icon}</div>
                  <div className="font-semibold text-charcoal mt-1">{item.title}</div>
                  <div className="text-xs text-muted-foreground">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right collage - Premium Showcase */}
          <div className="relative h-[600px] hidden lg:block motion-safe:animate-fade-in" aria-hidden>
            <div className="absolute inset-0 -z-10 gold-ring"></div>

            {/* Main featured statue */}
            <div className="absolute top-0 right-0 w-[50%] aspect-[3/4] animate-[float_8s_ease-in-out_infinite]">
              <div className="relative group">
                <ProgressiveImg src={shivaStatue} alt="Lord Shiva marble statue" loading="lazy" decoding="async"
                  className="rounded-2xl shadow-2xl border-4 border-white/20" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-lg font-bold">Lord Shiva</div>
                    <div className="text-sm opacity-90">Supreme Consciousness</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Krishna statue */}
            <div className="absolute left-0 top-8 w-[40%] aspect-[4/5] animate-[float_6s_ease-in-out_infinite]">
              <div className="relative group">
                <ProgressiveImg src={krishnaStatue} alt="Lord Krishna marble statue" loading="lazy" decoding="async"
                  className="rounded-2xl shadow-xl border-4 border-white/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-lg font-bold">Lord Krishna</div>
                    <div className="text-sm opacity-90">Divine Flute Player</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Ganesha statue */}
            <div className="absolute left-8 bottom-8 w-[38%] aspect-[4/3] animate-[float_7s_ease-in-out_infinite]">
              <div className="relative group">
                <ProgressiveImg src={ganeshaStatue} alt="Lord Ganesha marble idol" loading="lazy" decoding="async"
                  className="rounded-2xl shadow-xl border-4 border-white/25" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-lg font-bold">Lord Ganesha</div>
                    <div className="text-sm opacity-90">Remover of Obstacles</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Dancing Girl - Premium accent */}
            <div className="absolute right-8 top-1/3 w-[25%] aspect-[3/4] animate-[float_5s_ease-in-out_infinite]">
              <div className="relative group">
                <ProgressiveImg src={dancingGirl} alt="Dancing goddess marble sculpture" loading="lazy" decoding="async"
                  className="rounded-xl shadow-lg border-2 border-accent/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-accent/60 via-transparent to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-2 left-2 text-white">
                    <div className="text-sm font-bold">Dancing Goddess</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Buddha statue - Zen element */}
            <div className="absolute right-4 bottom-1/4 w-[28%] aspect-[4/5] animate-[float_9s_ease-in-out_infinite]">
              <div className="relative group">
                <ProgressiveImg src={buddhaStatue} alt="Buddha marble statue" loading="lazy" decoding="async"
                  className="rounded-xl shadow-lg border-2 border-primary/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-2 left-2 text-white">
                    <div className="text-sm font-bold">Buddha</div>
                    <div className="text-xs opacity-90">Enlightenment</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Fountain - Luxury element */}
            <div className="absolute left-1/3 top-1/2 w-[22%] aspect-[3/4] animate-[float_4s_ease-in-out_infinite]">
              <div className="relative group">
                <ProgressiveImg src={fountainImage} alt="White marble fountain" loading="lazy" decoding="async"
                  className="rounded-xl shadow-lg border-2 border-emerald-500/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/60 via-transparent to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-2 left-2 text-white">
                    <div className="text-xs font-bold">Marble Fountain</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced sparkles */}
            <div className="sparkle absolute right-12 top-16 animate-pulse"></div>
            <div className="sparkle absolute left-12 bottom-16 animate-pulse" style={{animationDelay:'0.8s'}}></div>
            <div className="sparkle absolute right-1/4 top-1/4 animate-pulse" style={{animationDelay:'1.6s'}}></div>
            <div className="sparkle absolute left-1/4 bottom-1/3 animate-pulse" style={{animationDelay:'2.4s'}}></div>
          </div>
        </div>
      </div>

      {/* Preload hero background as hidden image to prioritize fetch */}
      <img src={herobg} alt="" aria-hidden className="hidden" fetchPriority="high" decoding="async" />

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 motion-safe:animate-float" aria-hidden="true">
        <div className="w-6 h-10 border-2 border-accent/70 rounded-full flex justify-center bg-background/20 backdrop-blur-sm">
          <div className="w-1 h-3 bg-accent rounded-full mt-2 motion-safe:animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
