import { Button } from "@/components/ui/button";
import ganeshaStatue from "@/assets/miraclestonex_images_backup/ganesha.jpg";
import shivaStatue from "@/assets/miraclestonex_images_backup/hindu-god-shiva-sitting-on-a-throne.jpg";
import krishnaStatue from "@/assets/miraclestonex_images_backup/gods krishna.jpg";
import buddhaStatue from "@/assets/miraclestonex_images_backup/buddha 2.jpg";
import durgaStatue from "@/assets/miraclestonex_images_backup/durga-goddess-of-power-and-victory-seated-on-a-white-lion.jpg";
import dancingGirl from "@/assets/miraclestonex_images_backup/dancing-girl-1.webp";
import fountainImage from "@/assets/miraclestonex_images_backup/beautiful-white-fountain-with-three-levels.webp";
import diningTable from "@/assets/miraclestonex_images_backup/dining table-marble.webp";
import marbleVase from "@/assets/miraclestonex_images_backup/beautiful-marble-vase.webp";
import washbasin from "@/assets/miraclestonex_images_backup/black-marble-washbasin.webp";
import decorativeFrame from "@/assets/miraclestonex_images_backup/acrylic-decorative-wall-hanging-with-geometric-shapes.webp";
import { useState } from "react";
import { Link } from "react-router-dom";
import { products as catalog } from "@/data/products";
import ProgressiveImg from "@/components/ProgressiveImg";

const FeaturedProducts = () => {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const products = [
    {
      id: 1,
      name: "Lord Ganesha Statue",
      description: "Magnificent hand-carved marble Ganesha statue embodying wisdom, prosperity, and divine grace",
      image: ganeshaStatue,
      features: ["Intricate hand-carving", "Premium Makrana marble", "Traditional iconography"],
      badge: "Divine Masterpiece",
      category: "Religious Statues"
    },
    {
      id: 2,
      name: "Lord Shiva Throne",
      description: "Majestic Shiva statue seated on an ornate throne, radiating supreme consciousness and power",
      image: shivaStatue,
      features: ["Royal throne design", "Detailed trishul", "Spiritual symbolism"],
      badge: "Supreme Icon",
      category: "Religious Statues"
    },
    {
      id: 3,
      name: "Lord Krishna Divine",
      description: "Exquisite Krishna statue capturing the divine flute player in eternal beauty and charm",
      image: krishnaStatue,
      features: ["Divine proportion", "Flute & peacock details", "Golden accents"],
      badge: "Celestial Beauty",
      category: "Religious Statues"
    },
    {
      id: 4,
      name: "Buddha Enlightenment",
      description: "Serene Buddha statue in lotus meditation pose, bringing peace and enlightenment to any space",
      image: buddhaStatue,
      features: ["Lotus pedestal", "Mudra hand gestures", "Zen tranquility"],
      badge: "Peace Masterpiece",
      category: "Religious Statues"
    },
    {
      id: 5,
      name: "Dancing Goddess",
      description: "Graceful dancing goddess statue showcasing divine feminine energy and artistic beauty",
      image: dancingGirl,
      features: ["Dynamic pose", "Flowing garments", "Expressive artistry"],
      badge: "Eternal Dance",
      category: "Custom Sculptures"
    },
    {
      id: 6,
      name: "Marble Fountain",
      description: "Elegant multi-tier marble fountain with intricate water cascade design and timeless beauty",
      image: fountainImage,
      features: ["Multi-tier design", "Water cascade", "Garden centerpiece"],
      badge: "Luxury Fountain",
      category: "Fountains"
    }
  ];

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case "Divine Masterpiece": return "bg-gradient-to-r from-amber-500 to-yellow-600";
      case "Supreme Icon": return "bg-gradient-to-r from-purple-600 to-indigo-600";
      case "Celestial Beauty": return "bg-gradient-to-r from-blue-500 to-cyan-500";
      case "Peace Masterpiece": return "bg-gradient-to-r from-emerald-500 to-teal-500";
      case "Eternal Dance": return "bg-gradient-to-r from-pink-500 to-rose-500";
      case "Luxury Fountain": return "bg-gradient-to-r from-cyan-500 to-blue-500";
      case "Elite Furniture": return "bg-gradient-to-r from-slate-600 to-gray-700";
      case "Artistic Decor": return "bg-gradient-to-r from-orange-500 to-red-500";
      case "Warrior Goddess": return "bg-gradient-to-r from-red-600 to-pink-600";
      case "Premium Bathware": return "bg-gradient-to-r from-stone-600 to-gray-600";
      case "Contemporary Art": return "bg-gradient-to-r from-violet-500 to-purple-500";
      default: return "bg-gradient-to-r from-accent to-accent/80";
    }
  };

  const findSlug = (name: string) => {
    const n = name.split(" – ")[0].toLowerCase();
    const m = catalog.find((p) => p.name.toLowerCase().startsWith(n) || p.name.toLowerCase().includes(n));
    return m?.slug;
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Religious Statues": return "text-amber-600 bg-amber-50";
      case "Custom Sculptures": return "text-purple-600 bg-purple-50";
      case "Fountains": return "text-cyan-600 bg-cyan-50";
      case "Furniture": return "text-slate-600 bg-slate-50";
      case "Decorative Artifacts": return "text-orange-600 bg-orange-50";
      case "Architectural Elements": return "text-stone-600 bg-stone-50";
      default: return "text-accent bg-accent/10";
    }
  };

  return (
    <section id="products" className="py-24 bg-gradient-to-b from-background to-primary/10" aria-labelledby="featured-heading">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 motion-safe:animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-6 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-accent rounded-full motion-safe:animate-pulse"></span>
            <span className="text-accent font-medium">Featured Collections</span>
          </div>
          
          <h2 id="featured-heading" className="text-5xl md:text-7xl font-bold mb-8">
            <span className="text-gradient">Divine</span>
            <span className="text-accent"> Masterpieces</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Discover our exquisite range of handcrafted marble statues and decorative pieces, 
            each telling a story of <span className="text-accent font-semibold">divine craftsmanship</span> and spiritual beauty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className="group cursor-pointer motion-safe:animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Category Badge */}
              <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(product.category)} mb-3`}>
                {product.category}
              </div>

              {/* Premium Badge */}
              <div className={`inline-block px-4 py-2 rounded-full text-xs font-bold text-white ${getBadgeColor(product.badge)} shadow-lg mb-4 animate-pulse`}>
                {product.badge}
              </div>

              {/* Image Container */}
              <div className="relative overflow-hidden rounded-2xl mb-6 group-hover:scale-105 transition-transform duration-500">
                <ProgressiveImg 
                  src={product.image} 
                  alt={product.name}
                  className="h-80 w-full object-cover"
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                />
                
                {/* Hover Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent transition-opacity duration-300 ${
                  hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="space-y-2">
                      {product.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-white text-sm">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
              
              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-charcoal group-hover:text-accent transition-colors duration-300">
                  {product.name}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed text-base">
                  {product.description}
                </p>
                
                <div className="flex justify-end items-center pt-2">
                  {findSlug(product.name) ? (
                    <Button asChild
                      variant="outline" 
                      size="sm" 
                      className="group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300 hover:scale-105 border-2 border-accent/30 hover:border-accent/50"
                    >
                      <Link to={`/product/${findSlug(product.name)}`}> <span className="mr-2">👁️</span> View Details</Link>
                    </Button>
                  ) : (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300 hover:scale-105 border-2 border-accent/30 hover:border-accent/50"
                    >
                      <span className="mr-2">👁️</span>
                      View Details
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 motion-safe:animate-fade-in" style={{animationDelay: '0.5s'}}>
          <Button 
            asChild 
            variant="hero" 
            size="lg" 
            className="px-12 py-6 text-lg rounded-2xl bg-gradient-to-r from-accent to-gold hover:from-gold hover:to-accent text-white border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group font-semibold"
          >
            <a href="/gallery" aria-label="View our complete marble gallery">
              <span className="mr-2 group-hover:rotate-12 transition-transform duration-300">🎨</span>
              View Complete Gallery
              <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
