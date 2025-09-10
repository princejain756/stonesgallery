import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ganeshaStatue from "@/assets/ganesha-statue.jpg";
import shivaStatue from "@/assets/shiva-statue.jpg";
import radhaKrishnaStatue from "@/assets/radha-krishna-statue.jpg";
import decorativeBowl from "@/assets/decorative-bowl.jpg";
import { useState } from "react";

const FeaturedProducts = () => {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const products = [
    {
      id: 1,
      name: "Lord Ganesha Statue",
      description: "Intricately carved marble statue with traditional details and divine presence",
      image: ganeshaStatue,
      category: "Religious Statues",
      price: "Starting from ₹15,000",
      features: ["Hand-carved details", "Premium white marble", "Traditional design"],
      badge: "Bestseller"
    },
    {
      id: 2,
      name: "Lord Shiva Meditation",
      description: "Elegant Shiva statue in serene meditation pose, embodying peace and power",
      image: shivaStatue,
      category: "Religious Statues", 
      price: "Starting from ₹20,000",
      features: ["Meditation pose", "Fine craftsmanship", "Spiritual essence"],
      badge: "Premium"
    },
    {
      id: 3,
      name: "Radha Krishna Divine",
      description: "Exquisite divine couple statue showcasing eternal love and devotion",
      image: radhaKrishnaStatue,
      category: "Religious Statues",
      price: "Starting from ₹35,000",
      features: ["Divine couple design", "Intricate detailing", "Premium marble"],
      badge: "Premium"
    },
    {
      id: 4,
      name: "Decorative Artifacts",
      description: "Beautiful marble decorative pieces for homes, offices, and sacred spaces",
      image: decorativeBowl,
      category: "Decorative",
      price: "Starting from ₹8,000",
      features: ["Elegant designs", "Multiple sizes", "Versatile placement"],
      badge: "Popular"
    }
  ];

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case "Bestseller": return "bg-emerald-500";
      case "Premium": return "bg-purple-500";
      case "Custom": return "bg-blue-500";
      case "Popular": return "bg-orange-500";
      default: return "bg-accent";
    }
  };

  return (
    <section className="py-24 bg-gradient-to-b from-background to-primary/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-6 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
            <span className="text-accent font-medium">Featured Collections</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-8">
            <span className="text-gradient">Divine</span>
            <span className="text-accent"> Masterpieces</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Discover our exquisite range of handcrafted marble statues and decorative pieces, 
            each telling a story of <span className="text-accent font-semibold">divine craftsmanship</span> and spiritual beauty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <Card 
              key={product.id} 
              className="group cursor-pointer hover:scale-105 transition-all duration-500 card-shadow hover:elegant-shadow relative overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Badge */}
              <div className={`absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-bold text-white ${getBadgeColor(product.badge)} animate-pulse`}>
                {product.badge}
              </div>

              {/* Image Container */}
              <div className="relative overflow-hidden rounded-t-lg">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent transition-opacity duration-300 ${
                  hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="space-y-1">
                      {product.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-white text-sm">
                          <div className="w-1 h-1 bg-accent rounded-full"></div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Category Tag */}
                <div className="absolute top-4 right-4">
                  <span className="glass-effect text-white px-3 py-1 rounded-full text-sm font-medium">
                    {product.category}
                  </span>
                </div>
              </div>
              
              <CardContent className="p-8 space-y-4">
                <h3 className="text-2xl font-bold text-charcoal group-hover:text-accent transition-colors duration-300">
                  {product.name}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
                
                <div className="flex justify-between items-center pt-4">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Starting Price</div>
                    <span className="text-xl font-bold text-accent">
                      {product.price}
                    </span>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300 hover:scale-110"
                  >
                    <span className="mr-2">👁️</span>
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16 animate-fade-in" style={{animationDelay: '0.5s'}}>
          <Button variant="hero" size="lg" className="px-12 py-6 text-lg rounded-2xl">
            <span className="mr-2">🎨</span>
            Explore Complete Collection
            <span className="ml-2">→</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;