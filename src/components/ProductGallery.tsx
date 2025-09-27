import { Button } from "@/components/ui/button";
import { useState } from "react";
import ProgressiveImg from "@/components/ProgressiveImg";
import { Link } from "react-router-dom";
import { products } from "@/data/products";
import pedBlue from "@/assets/miraclestonex_images_backup/beautiful-white-pedestal-with-blue-geometric-shapes.webp";
import pedRings from "@/assets/miraclestonex_images_backup/beautiful-white-pedestal-with-rings.webp";
import templeBrown from "@/assets/miraclestonex_images_backup/beautiful-brown-temple.webp";
import interiorHall from "@/assets/miraclestonex_images_backup/interior-of-a-modern-building-with-sculptures-and-staircases.jpg";
import pendant from "@/assets/miraclestonex_images_backup/pendant.webp";
import wallArtLight from "@/assets/miraclestonex_images_backup/acrylic-frame-light-wall-hanging-decor.webp";
import wallArtAcrylic from "@/assets/miraclestonex_images_backup/acrylic-glass-decorative-frame.webp";

// Import stunning images from the backup collection
import ganesha1 from "@/assets/miraclestonex_images_backup/ganesha.jpg";
import ganesha2 from "@/assets/miraclestonex_images_backup/ganesha idol decorate2.webp";
import ganesha3 from "@/assets/miraclestonex_images_backup/ganesha-black-marble.jpg";
import shiva1 from "@/assets/miraclestonex_images_backup/hindu-god-shiva-sitting-on-a-throne.jpg";
import krishna1 from "@/assets/miraclestonex_images_backup/gods krishna.jpg";
import buddha1 from "@/assets/miraclestonex_images_backup/buddha 2.jpg";
import buddha2 from "@/assets/miraclestonex_images_backup/buddha-elephant-ganesh -sculpture3.webp";
import durga1 from "@/assets/miraclestonex_images_backup/durga-goddess-of-power-and-victory-seated-on-a-white-lion.jpg";
import dancing1 from "@/assets/miraclestonex_images_backup/dancing-girl-1.webp";
import dancing2 from "@/assets/miraclestonex_images_backup/dancing-girl-2.webp";
import fountain1 from "@/assets/miraclestonex_images_backup/beautiful-white-fountain-with-three-levels.webp";
import fountain2 from "@/assets/miraclestonex_images_backup/grey-white-fountain.webp";
import dining1 from "@/assets/miraclestonex_images_backup/dining table-marble.webp";
import dining2 from "@/assets/miraclestonex_images_backup/dining table furniture.webp";
import vase1 from "@/assets/miraclestonex_images_backup/beautiful-marble-vase.webp";
import decor1 from "@/assets/miraclestonex_images_backup/acrylic-decorative-wall-hanging-with-geometric-shapes.webp";
import washbasin1 from "@/assets/miraclestonex_images_backup/black-marble-washbasin.webp";

const ProductGallery = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Collections", count: "50+" },
    { id: "religious", name: "Religious Statues", count: "25+" },
    { id: "custom", name: "Custom Sculptures", count: "15+" },
    { id: "fountains", name: "Fountains", count: "8+" },
    { id: "furniture", name: "Furniture", count: "12+" },
    { id: "decor", name: "Decorative Art", count: "20+" },
    { id: "architectural", name: "Architectural Elements", count: "10+" },
    { id: "lighting", name: "Lighting", count: "8+" },
  ];

  const galleryItems = [
    // Religious Statues
    { id: 1, image: ganesha1, title: "Lord Ganesha", category: "religious", description: "Remover of Obstacles" },
    { id: 2, image: shiva1, title: "Lord Shiva", category: "religious", description: "Supreme Consciousness" },
    { id: 3, image: krishna1, title: "Lord Krishna", category: "religious", description: "Divine Flute Player" },
    { id: 4, image: buddha1, title: "Buddha", category: "religious", description: "Enlightenment" },
    { id: 5, image: durga1, title: "Maa Durga", category: "religious", description: "Warrior Goddess" },
    { id: 6, image: ganesha2, title: "Decorative Ganesha", category: "religious", description: "Interior Icon" },
    { id: 7, image: ganesha3, title: "Black Marble Ganesha", category: "religious", description: "Elegant Dark Stone" },
    { id: 8, image: buddha2, title: "Buddha-Elephant", category: "religious", description: "Unique Sculpture" },

    // Custom Sculptures
    { id: 9, image: dancing1, title: "Dancing Goddess", category: "custom", description: "Graceful Movement" },
    { id: 10, image: dancing2, title: "Divine Dancer", category: "custom", description: "Eternal Dance" },

    // Fountains
    { id: 11, image: fountain1, title: "White Marble Fountain", category: "fountains", description: "Tranquil Waters" },
    { id: 12, image: fountain2, title: "Grey Fountain", category: "fountains", description: "Modern Elegance" },

    // Furniture
    { id: 13, image: dining1, title: "Marble Dining Set", category: "furniture", description: "Luxury Dining" },
    { id: 14, image: dining2, title: "Elegant Dining Table", category: "furniture", description: "Premium Marble" },

    // Decorative Art
    { id: 15, image: vase1, title: "Marble Vase", category: "decor", description: "Floral Display" },
    { id: 16, image: decor1, title: "Acrylic Wall Art", category: "decor", description: "Geometric Patterns" },
    { id: 17, image: washbasin1, title: "Black Marble Washbasin", category: "decor", description: "Bathroom Luxury" },

    // Architectural Elements
    { id: 18, image: pedBlue, title: "Marble Pedestal – Classic", category: "architectural", description: "Sculpture Base" },
    { id: 19, image: pedRings, title: "Column Pedestal – Ringed", category: "architectural", description: "Column Base" },
    { id: 20, image: templeBrown, title: "Marble Temple Facade", category: "architectural", description: "Home Mandir" },
    { id: 21, image: interiorHall, title: "Interior Hall Columns", category: "architectural", description: "Gallery Set" },

    // Lighting
    { id: 22, image: pendant, title: "Pendant Light – Acrylic", category: "lighting", description: "Ambient Glow" },
    { id: 23, image: wallArtLight, title: "Backlit Acrylic Wall Art", category: "lighting", description: "Luminous Panel" },
    { id: 24, image: wallArtAcrylic, title: "Acrylic Glass Frame – Luminous", category: "lighting", description: "Edge-lit Accent" },
  ];

  const filteredItems = activeCategory === "all"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  const findSlugForTitle = (title: string) => {
    const normalize = (s: string) => s
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, " ")
      .split(/\s+/)
      .filter(Boolean);
    const titleTokens = normalize(title);
    let best: { slug: string; score: number } | null = null;
    for (const p of products) {
      const nameTokens = normalize(p.name);
      const setA = new Set(titleTokens);
      const setB = new Set(nameTokens);
      const intersection = [...setA].filter((x) => setB.has(x)).length;
      const union = new Set([...setA, ...setB]).size;
      const score = union ? intersection / union : 0;
      if (!best || score > best.score) best = { slug: p.slug, score };
    }
    return best && best.score >= 0.5 ? best.slug : undefined;
  };

  return (
    <section className="py-24 bg-gradient-to-b from-primary/5 to-background" aria-labelledby="gallery-heading">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 motion-safe:animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-6 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-accent rounded-full motion-safe:animate-pulse"></span>
            <span className="text-accent font-medium">Exclusive Collections</span>
          </div>

          <h2 id="gallery-heading" className="text-5xl md:text-7xl font-bold mb-8">
            <span className="text-gradient">Masterpiece</span>
            <span className="text-accent"> Gallery</span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Explore our complete collection of <span className="text-accent font-semibold">handcrafted marble masterpieces</span>,
            each piece telling a unique story of divine artistry and timeless beauty.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 motion-safe:animate-slide-up">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-accent text-accent-foreground shadow-lg scale-105"
                  : "bg-background border border-accent/30 text-muted-foreground hover:border-accent/50 hover:text-accent"
              }`}
            >
              {category.name}
              <span className="ml-2 text-xs opacity-70">({category.count})</span>
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
          {filteredItems.map((item, index) => {
            const slug = findSlugForTitle(item.title);
            const Wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) =>
              slug ? <Link to={`/product/${slug}`}>{children}</Link> : <>{children}</>;
            return (
            <div
              key={item.id}
              className="group cursor-pointer motion-safe:animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image Container */}
              <Wrapper>
                <div className="relative overflow-hidden rounded-2xl mb-4 group-hover:scale-105 transition-transform duration-500 shadow-lg">
                  <ProgressiveImg
                    src={item.image}
                    alt={item.title}
                    className="h-80 w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="text-white font-bold text-xl mb-2">{item.title}</h3>
                      <p className="text-white/80 text-sm">{item.description}</p>
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-accent/90 text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold">
                    {categories.find(cat => cat.id === item.category)?.name}
                  </div>
                </div>
              </Wrapper>

              {/* Content */}
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-charcoal group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          )})}
        </div>

        {/* CTA */}
        <div className="text-center motion-safe:animate-fade-in" style={{animationDelay: '0.5s'}}>
          <Button 
            asChild
            variant="hero" 
            size="lg" 
            className="px-12 py-6 text-lg rounded-2xl bg-gradient-to-r from-accent to-gold hover:from-gold hover:to-accent text-white border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group"
          >
            <a href="/gallery" aria-label="View our complete marble catalog">
              <span className="mr-2 group-hover:rotate-12 transition-transform duration-300">🎨</span>
              View Complete Catalog
              <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductGallery;
