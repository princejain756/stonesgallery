import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ganeshaStatue from "@/assets/ganesha-statue.jpg";
import shivaStatue from "@/assets/shiva-statue.jpg";

const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      name: "Lord Ganesha Statue",
      description: "Intricately carved marble statue with traditional details",
      image: ganeshaStatue,
      category: "Religious Statues",
      price: "Starting from ₹15,000"
    },
    {
      id: 2,
      name: "Lord Shiva Meditation",
      description: "Elegant Shiva statue in serene meditation pose",
      image: shivaStatue,
      category: "Religious Statues", 
      price: "Starting from ₹20,000"
    },
    {
      id: 3,
      name: "Custom Sculptures",
      description: "Bespoke marble sculptures designed to your specifications",
      image: ganeshaStatue,
      category: "Custom Work",
      price: "Quote on Request"
    },
    {
      id: 4,
      name: "Decorative Artifacts",
      description: "Beautiful marble decorative pieces for homes & offices",
      image: shivaStatue,
      category: "Decorative",
      price: "Starting from ₹8,000"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-charcoal">
            Featured <span className="text-accent">Collections</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover our exquisite range of handcrafted marble statues and decorative pieces, 
            each telling a story of divine craftsmanship and spiritual beauty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <Card 
              key={product.id} 
              className="group cursor-pointer hover:scale-105 transition-all duration-300 card-shadow hover:elegant-shadow"
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {product.category}
                  </span>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2 text-charcoal group-hover:text-accent transition-colors">
                  {product.name}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {product.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-accent">
                    {product.price}
                  </span>
                  <Button variant="outline" size="sm" className="group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="hero" size="lg">
            View Complete Collection
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;