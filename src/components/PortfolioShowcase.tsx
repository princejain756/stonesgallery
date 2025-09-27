import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import ProgressiveImg from "@/components/ProgressiveImg";

// Import premium images from the backup collection
import krishnaDecorated from "@/assets/miraclestonex_images_backup/decorated-wall-Krishna.webp";
import divineStatue1 from "@/assets/miraclestonex_images_backup/divine-statue-of-goddess-and-man-inscription.webp";
import divineStatue2 from "@/assets/miraclestonex_images_backup/divine-statue-of-three-divine-goddesses-holy-stone-stands-on-white-pillar.webp";
import dancingGoddess from "@/assets/miraclestonex_images_backup/dancing-girl-1.webp";
import buddhaLotus from "@/assets/miraclestonex_images_backup/buddha 2.jpg";
import durgaWarrior from "@/assets/miraclestonex_images_backup/durga-goddess-of-power-and-victory-seated-on-a-white-lion.jpg";
import intricateBox from "@/assets/miraclestonex_images_backup/beautiful-golden-intricate-brown-wooden-box.webp";
import marbleVase from "@/assets/miraclestonex_images_backup/beautiful-marble-vase.webp";
import fountainLuxury from "@/assets/miraclestonex_images_backup/beautiful-white-fountain-with-three-levels.webp";

const PortfolioShowcase = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const portfolioItems = [
    {
      id: 1,
      title: "Divine Krishna Wall Art",
      description: "Exquisite decorated wall featuring Lord Krishna in traditional splendor",
      image: krishnaDecorated,
      category: "Religious Art",
      highlight: "Wall Masterpiece"
    },
    {
      id: 2,
      title: "Sacred Trinity Goddess",
      description: "Three divine goddesses in perfect harmony, embodying power and grace",
      image: divineStatue1,
      category: "Sacred Sculptures",
      highlight: "Trinity Collection"
    },
    {
      id: 3,
      title: "Eternal Dance",
      description: "Graceful dancing goddess capturing divine feminine energy in motion",
      image: dancingGoddess,
      category: "Custom Sculptures",
      highlight: "Dance Series"
    },
    {
      id: 4,
      title: "Buddha Enlightenment",
      description: "Serene Buddha in lotus meditation, radiating peace and wisdom",
      image: buddhaLotus,
      category: "Zen Collection",
      highlight: "Meditation Masterpiece"
    },
    {
      id: 5,
      title: "Warrior Goddess Durga",
      description: "Maa Durga in her powerful form, seated on lion with divine weapons",
      image: durgaWarrior,
      category: "Divine Protectors",
      highlight: "Warrior Goddess"
    },
    {
      id: 6,
      title: "Golden Intricate Box",
      description: "Handcrafted wooden box with intricate golden patterns and sacred designs",
      image: intricateBox,
      category: "Decorative Art",
      highlight: "Treasury Collection"
    },
    {
      id: 7,
      title: "Divine Goddess Pillar",
      description: "Three divine goddesses standing on sacred stone pillars",
      image: divineStatue2,
      category: "Sacred Sculptures",
      highlight: "Pillar Series"
    },
    {
      id: 8,
      title: "Marble Luxury Vase",
      description: "Exquisite marble vase with intricate carvings for floral displays",
      image: marbleVase,
      category: "Decorative Art",
      highlight: "Floral Collection"
    },
    {
      id: 9,
      title: "Heavenly Fountain",
      description: "Multi-tier marble fountain creating serene water cascades",
      image: fountainLuxury,
      category: "Luxury Fountains",
      highlight: "Water Masterpiece"
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % portfolioItems.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [portfolioItems.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % portfolioItems.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + portfolioItems.length) % portfolioItems.length);
  };

  const currentItem = portfolioItems[currentSlide];

  return (
    <section className="py-24 bg-gradient-to-br from-charcoal via-charcoal/95 to-black relative overflow-hidden" aria-labelledby="portfolio-heading">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,215,0,0.1)_0%,_transparent_50%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 motion-safe:animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-gold/20 border border-gold/30 px-6 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-gold rounded-full motion-safe:animate-pulse"></span>
            <span className="text-gold font-medium">Exclusive Portfolio</span>
          </div>

          <h2 id="portfolio-heading" className="text-5xl md:text-7xl font-bold mb-8 text-white">
            <span className="text-gradient-gold">Divine</span>
            <span className="text-gold"> Masterpieces</span>
          </h2>

          <p className="text-xl text-marble-white/80 max-w-4xl mx-auto leading-relaxed">
            Discover our most <span className="text-gold font-semibold">exclusive collections</span>,
            crafted with unparalleled artistry and spiritual significance.
          </p>
        </div>

        {/* Main Showcase */}
        <div className="relative mb-16">
          {/* Large Featured Image */}
          <div className="relative overflow-hidden rounded-3xl shadow-2xl mb-8">
            <ProgressiveImg
              src={currentItem.image}
              alt={currentItem.title}
              className="h-[600px] w-full object-cover"
              loading="lazy"
              decoding="async"
            />

            {/* Overlay Content */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
              <div className="absolute bottom-12 left-12 right-12">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                  <div className="text-white">
                    <div className="inline-block px-4 py-2 bg-gold/90 text-black rounded-full text-sm font-bold mb-4">
                      {currentItem.highlight}
                    </div>
                    <h3 className="text-4xl md:text-5xl font-bold mb-4">{currentItem.title}</h3>
                    <p className="text-xl text-white/90 max-w-2xl">{currentItem.description}</p>
                    <div className="mt-4 text-gold font-medium">{currentItem.category}</div>
                  </div>

                  {/* Navigation Arrows */}
                  <div className="flex gap-4">
                    <button
                      onClick={prevSlide}
                      className="w-14 h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
                      aria-label="Previous item"
                    >
                      <span className="text-2xl">←</span>
                    </button>
                    <button
                      onClick={nextSlide}
                      className="w-14 h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
                      aria-label="Next item"
                    >
                      <span className="text-2xl">→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Thumbnail Navigation */}
          <div className="flex justify-center gap-4 overflow-x-auto pb-4">
            {portfolioItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setCurrentSlide(index)}
                className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-4 transition-all duration-300 ${
                  index === currentSlide
                    ? 'border-gold scale-110 shadow-lg'
                    : 'border-white/20 opacity-60 hover:opacity-80'
                }`}
              >
                <ProgressiveImg
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {[
            { number: "1000+", label: "Masterpieces Created" },
            { number: "25+", label: "Years of Craftsmanship" },
            { number: "50+", label: "Happy Customers" },
            { number: "100%", label: "Custom Orders" }
          ].map((stat, index) => (
            <div key={index} className="text-center motion-safe:animate-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
              <div className="text-4xl md:text-5xl font-bold text-gold mb-2">{stat.number}</div>
              <div className="text-marble-white/80 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center motion-safe:animate-fade-in">
          <Button 
            onClick={() => {
              // Scroll to contact section or open WhatsApp
              const contactSection = document.getElementById('contact');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              } else {
                // If no contact section, open WhatsApp
                window.open('https://wa.me/919876543210?text=Hi! I would like to commission a custom marble masterpiece. Please provide more details.', '_blank');
              }
            }}
            variant="hero" 
            size="lg" 
            className="px-12 py-6 text-lg rounded-2xl bg-gradient-to-r from-gold via-accent to-gold hover:from-accent hover:via-gold hover:to-accent text-black border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group font-semibold"
          >
            <span className="mr-2 group-hover:rotate-12 transition-transform duration-300">💎</span>
            Commission Your Masterpiece
            <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioShowcase;
