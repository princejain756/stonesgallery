import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import ProgressiveImg from "@/components/ProgressiveImg";

// Import the most luxurious images from the backup collection
import divineWall from "@/assets/miraclestonex_images_backup/decorated-wall-Krishna.webp";
import divineStatues from "@/assets/miraclestonex_images_backup/divine-statue-of-three-divine-goddesses-holy-stone-stands-on-white-pillar.webp";
import luxuryFountain from "@/assets/miraclestonex_images_backup/beautiful-white-fountain-with-three-levels.webp";
import goldenBox from "@/assets/miraclestonex_images_backup/beautiful-golden-intricate-brown-wooden-box.webp";
import ancientArtwork from "@/assets/miraclestonex_images_backup/ancient-artwork.webp";
import marbleFurniture from "@/assets/miraclestonex_images_backup/interior-design-living-room-modern-furniture-19.webp";
import durgaWarrior from "@/assets/miraclestonex_images_backup/durga-goddess-of-power-and-victory-seated-on-a-white-lion.jpg";
import intricatePatterns from "@/assets/miraclestonex_images_backup/detailed-dots-interior-design.webp";

const LuxuryShowcase = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const luxuryItems = [
    {
      id: 1,
      title: "Divine Krishna Wall Art",
      description: "Exquisite hand-decorated wall featuring Lord Krishna in divine splendor, showcasing traditional artistry at its finest.",
      image: divineWall,
      price: "₹2,50,000",
      category: "Religious Masterpiece",
      highlights: ["Traditional Decor", "Spiritual Significance", "Museum Quality"]
    },
    {
      id: 2,
      title: "Trinity Goddess Collection",
      description: "Three divine goddesses standing on sacred stone pillars, embodying power, wisdom, and grace in perfect harmony.",
      image: divineStatues,
      price: "₹4,50,000",
      category: "Sacred Sculptures",
      highlights: ["Triple Deities", "Sacred Stone", "Architectural Beauty"]
    },
    {
      id: 3,
      title: "Royal Marble Fountain",
      description: "Multi-tiered marble fountain with cascading water features, creating a serene paradise in your garden.",
      image: luxuryFountain,
      price: "₹3,25,000",
      category: "Luxury Fountains",
      highlights: ["Water Cascade", "Garden Centerpiece", "Timeless Elegance"]
    },
    {
      id: 4,
      title: "Golden Intricate Treasure Box",
      description: "Handcrafted wooden box with intricate golden patterns, perfect for storing sacred items or as a decorative masterpiece.",
      image: goldenBox,
      price: "₹85,000",
      category: "Decorative Art",
      highlights: ["Intricate Carving", "Precious Storage", "Antique Design"]
    },
    {
      id: 5,
      title: "Ancient Sacred Artwork",
      description: "Authentic ancient artwork depicting sacred scenes, preserving centuries of spiritual heritage.",
      image: ancientArtwork,
      price: "₹1,75,000",
      category: "Antique Collection",
      highlights: ["Historical Value", "Spiritual Heritage", "Rare Artifact"]
    },
    {
      id: 6,
      title: "Luxury Marble Living Room",
      description: "Complete marble furniture set for modern luxury living, combining traditional craftsmanship with contemporary design.",
      image: marbleFurniture,
      price: "₹8,50,000",
      category: "Premium Furniture",
      highlights: ["Complete Set", "Modern Luxury", "Custom Design"]
    },
    {
      id: 7,
      title: "Warrior Goddess Durga",
      description: "Majestic Durga statue seated on lion, radiating divine power and protection for your sacred space.",
      image: durgaWarrior,
      price: "₹3,75,000",
      category: "Divine Protectors",
      highlights: ["Lion Mount", "Divine Power", "Protective Energy"]
    },
    {
      id: 8,
      title: "Intricate Pattern Wall Art",
      description: "Detailed geometric patterns in marble, creating mesmerizing visual effects and spiritual ambiance.",
      image: intricatePatterns,
      price: "₹1,25,000",
      category: "Modern Spiritual Art",
      highlights: ["Geometric Patterns", "Spiritual Design", "Contemporary Sacred"]
    }
  ];

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % luxuryItems.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [luxuryItems.length]);

  const nextItem = () => {
    setCurrentIndex((prev) => (prev + 1) % luxuryItems.length);
  };

  const prevItem = () => {
    setCurrentIndex((prev) => (prev - 1 + luxuryItems.length) % luxuryItems.length);
  };

  const currentItem = luxuryItems[currentIndex];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-black to-slate-900 relative overflow-hidden" aria-labelledby="luxury-heading">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,_rgba(255,215,0,0.1)_0%,_transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,_rgba(139,69,19,0.05)_0%,_transparent_50%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 motion-safe:animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-gold/20 border border-gold/30 px-6 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-gold rounded-full motion-safe:animate-pulse"></span>
            <span className="text-gold font-medium">Luxury Collection</span>
          </div>

          <h2 id="luxury-heading" className="text-5xl md:text-7xl font-bold mb-8 text-white">
            <span className="text-gradient-gold">Museum-Quality</span>
            <span className="text-gold"> Masterpieces</span>
          </h2>

          <p className="text-xl text-white/80 max-w-4xl mx-auto leading-relaxed">
            Discover our <span className="text-gold font-semibold">most exclusive creations</span>,
            crafted for discerning collectors who appreciate the finest in marble artistry.
          </p>
        </div>

        {/* Main Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image Side */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <ProgressiveImg
                src={currentItem.image}
                alt={currentItem.title}
                className="h-[500px] w-full object-cover"
                loading="lazy"
                decoding="async"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex items-center justify-between">
                    <div className="text-white">
                      <div className="text-3xl font-bold mb-2">{currentItem.price}</div>
                      <div className="text-gold font-medium">{currentItem.category}</div>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={prevItem}
                        className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
                        aria-label="Previous item"
                      >
                        <span className="text-xl">←</span>
                      </button>
                      <button
                        onClick={nextItem}
                        className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
                        aria-label="Next item"
                      >
                        <span className="text-xl">→</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Item Counter */}
              <div className="absolute top-6 right-6 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-white text-sm">
                {currentIndex + 1} / {luxuryItems.length}
              </div>
            </div>

            {/* Thumbnail Navigation */}
            <div className="flex justify-center gap-3 mt-6 overflow-x-auto pb-2">
              {luxuryItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentIndex(index)}
                  className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                    index === currentIndex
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

          {/* Content Side */}
          <div className="text-white">
            <div className="mb-8">
              <h3 className="text-4xl md:text-5xl font-bold mb-6">{currentItem.title}</h3>
              <p className="text-xl text-white/80 leading-relaxed mb-8">{currentItem.description}</p>

              {/* Highlights */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gold mb-4">Key Features</h4>
                <div className="flex flex-wrap gap-3">
                  {currentItem.highlights.map((highlight, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-gold/10 border border-gold/20 rounded-full text-sm text-gold"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-gold hover:bg-gold/90 text-black px-8 py-4 text-lg rounded-2xl font-bold">
                <span className="mr-2">💎</span>
                Inquire About This Piece
              </Button>
              <Button variant="outline" className="border-gold/50 text-gold hover:bg-gold/10 px-8 py-4 text-lg rounded-2xl">
                <span className="mr-2">📞</span>
                Schedule Viewing
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: "50+", label: "Museum Pieces" },
            { number: "₹25L+", label: "Collection Value" },
            { number: "100%", label: "Authentic Marble" },
            { number: "∞", label: "Artisan Heritage" }
          ].map((stat, index) => (
            <div key={index} className="text-white motion-safe:animate-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
              <div className="text-3xl md:text-4xl font-bold text-gold mb-2">{stat.number}</div>
              <div className="text-white/70 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LuxuryShowcase;


