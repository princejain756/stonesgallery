import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowRight, Gem, Crown, Heart, Home } from "lucide-react";
import { useState } from "react";
import WhatsAppRecipientSelector from "@/components/WhatsAppRecipientSelector";
import SEO from "@/components/SEO";

const DecorativeArtifacts = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inquiryData, setInquiryData] = useState<any>(null);

  const handleServiceInquiry = (artifactType: string) => {
    setInquiryData({
      serviceName: `Decorative Artifacts - ${artifactType}`,
      serviceType: "Decorative Artifact Inquiry",
      message: `Hello! I'm interested in ${artifactType} artifacts. Please provide me with information about your decorative artifact collection, customization options, materials, and pricing.`
    });
    setIsModalOpen(true);
  };

  const handleRecipientSelect = (person: any) => {
    console.log("Decorative artifact inquiry sent to:", person.name, inquiryData);
    setIsModalOpen(false);
    setInquiryData(null);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setInquiryData(null);
  };

  const artifactCategories = [
    {
      title: "Tabletop Sculptures",
      description: "Elegant marble pieces designed for desks, tables, and display surfaces",
      icon: "🪑",
      items: ["Bookends", "Paperweights", "Desk Ornaments", "Award Pieces"]
    },
    {
      title: "Wall Art & Panels",
      description: "Stunning marble wall features that serve as both decoration and conversation pieces",
      icon: "🖼️",
      items: ["Relief Panels", "Wall Sculptures", "Decorative Plaques", "Friezes"]
    },
    {
      title: "Garden & Outdoor",
      description: "Weather-resistant marble artifacts perfect for outdoor spaces and gardens",
      icon: "🌳",
      items: ["Garden Statues", "Fountains", "Planters", "Outdoor Benches"]
    },
    {
      title: "Luxury Home Decor",
      description: "Sophisticated marble pieces that elevate interior design and create focal points",
      icon: "🏠",
      items: ["Vases", "Bowls", "Centerpieces", "Decorative Spheres"]
    },
    {
      title: "Corporate & Office",
      description: "Professional marble artifacts suitable for executive offices and corporate spaces",
      icon: "🏢",
      items: ["Executive Desks", "Conference Pieces", "Award Sculptures", "Reception Art"]
    },
    {
      title: "Collector's Items",
      description: "Unique, limited-edition marble artifacts for serious collectors and enthusiasts",
      icon: "💎",
      items: ["Limited Editions", "Artist Series", "Museum Pieces", "Rare Varieties"]
    }
  ];

  const features = [
    {
      title: "Premium Marble Selection",
      description: "Carefully selected marble varieties that enhance each artifact's beauty",
      icon: "💎"
    },
    {
      title: "Artisanal Craftsmanship",
      description: "Each piece is handcrafted by skilled artisans with decades of experience",
      icon: "🎨"
    },
    {
      title: "Design Flexibility",
      description: "Custom designs or choose from our curated collection of timeless pieces",
      icon: "✨"
    },
    {
      title: "Quality Assurance",
      description: "Rigorous quality control ensures every artifact meets our exacting standards",
      icon: "✅"
    }
  ];

  const collections = [
    {
      name: "Minimalist Collection",
      description: "Clean lines and simple forms for modern interiors",
      pieces: ["Geometric Forms", "Simple Spheres", "Linear Sculptures"]
    },
    {
      name: "Classical Collection",
      description: "Timeless designs inspired by ancient Greek and Roman art",
      pieces: ["Column Capitals", "Classical Urns", "Ionic Designs"]
    },
    {
      name: "Nature-Inspired Collection",
      description: "Organic shapes and natural motifs celebrating earth's beauty",
      pieces: ["Leaf Motifs", "Wave Forms", "Crystal Clusters"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Decorative Marble Artifacts in Bangalore — Vases, Panels, Home Decor"
        description="Premium decorative marble artifacts including vases, wall panels, garden decor and luxury centerpieces. Custom designs available in Bangalore."
        canonicalPath="/services/decorative-artifacts"
      />
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-accent/10 via-background to-primary/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-charcoal">
              Decorative <span className="text-accent">Artifacts</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Elevate your space with exquisite marble artifacts that combine timeless beauty,
              exceptional craftsmanship, and sophisticated design.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Gem className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">100+</div>
              <div className="text-sm text-muted-foreground">Unique Designs</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Crown className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">25+</div>
              <div className="text-sm text-muted-foreground">Years Expertise</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Heart className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">500+</div>
              <div className="text-sm text-muted-foreground">Happy Clients</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Home className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">∞</div>
              <div className="text-sm text-muted-foreground">Style Options</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Artifact <span className="text-accent">Categories</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our diverse collection of decorative marble artifacts,
              each category designed to enhance different spaces and purposes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {artifactCategories.map((category, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-accent/20 hover:border-accent/50">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-4xl">{category.icon}</div>
                    <CardTitle className="text-xl text-charcoal group-hover:text-accent transition-colors">
                      {category.title}
                    </CardTitle>
                  </div>
                  <p className="text-muted-foreground">{category.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <h4 className="font-semibold text-charcoal mb-2">Popular Items:</h4>
                    <div className="flex flex-wrap gap-2">
                      {category.items.map((item, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button
                    className="w-full group/btn bg-green-500 hover:bg-green-600 text-white"
                    onClick={() => handleServiceInquiry(category.title)}
                  >
                    <span>💬</span>
                    Inquire About {category.title}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bangalore CTA */}
      <section className="py-10 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link to="/bangalore/marble-statues" className="p-6 rounded-xl border bg-card/50 hover:border-accent/50 transition-colors">
            <div className="text-sm text-muted-foreground">Bangalore</div>
            <div className="text-xl font-semibold">Buy Marble Statues in Bangalore</div>
            <p className="text-sm text-muted-foreground mt-2">See local guidance, FAQs and featured pieces for Bengaluru customers.</p>
          </Link>
          <Link to="/bangalore/custom-marble-sculptures" className="p-6 rounded-xl border bg-card/50 hover:border-accent/50 transition-colors">
            <div className="text-sm text-muted-foreground">Bangalore</div>
            <div className="text-xl font-semibold">Custom Marble Sculptures — Local Page</div>
            <p className="text-sm text-muted-foreground mt-2">Commission bespoke decor with premium finishes and safe delivery.</p>
          </Link>
        </div>
      </section>

      {/* Collections Section */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Featured <span className="text-accent">Collections</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover our curated collections, each representing a unique aesthetic
              and design philosophy in marble craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {collections.map((collection, index) => (
              <Card key={index} className="text-center p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <h3 className="text-2xl font-bold text-charcoal mb-4">{collection.name}</h3>
                  <p className="text-muted-foreground mb-6">{collection.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-charcoal mb-3">Signature Pieces:</h4>
                    <div className="space-y-2">
                      {collection.pieces.map((piece, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-accent rounded-full"></div>
                          <span className="text-muted-foreground">{piece}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full">
                    View Collection
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Why Choose Our <span className="text-accent">Artifacts</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-charcoal mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Customization Section */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              <span className="text-accent">Customization</span> Options
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Make your marble artifact truly unique with our extensive customization options.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Size & Scale", desc: "From miniature to grand statement pieces" },
              { title: "Marble Variety", desc: "Choose from premium marble types" },
              { title: "Finish Options", desc: "Polished, honed, or textured surfaces" },
              { title: "Engraving", desc: "Personal messages or decorative elements" },
              { title: "Color Options", desc: "Dyed marble for specific color requirements" },
              { title: "Base Designs", desc: "Custom stands and mounting options" },
              { title: "Lighting Integration", desc: "Built-in LED lighting features" },
              { title: "Installation Service", desc: "Professional setup and mounting" }
            ].map((option, index) => (
              <Card key={index} className="p-4 bg-white/50 backdrop-blur-sm">
                <CardContent className="p-0">
                  <h3 className="font-semibold text-charcoal mb-2">{option.title}</h3>
                  <p className="text-sm text-muted-foreground">{option.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-charcoal text-marble-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Find Your Perfect <span className="text-accent">Marble Artifact</span>
          </h2>
          <p className="text-xl text-marble-white/70 mb-8">
            Transform your space with a unique marble artifact that reflects your style and taste.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/#contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Get Custom Quote
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                Explore All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* WhatsApp Recipient Selector Modal */}
      <WhatsAppRecipientSelector
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSelectRecipient={handleRecipientSelect}
        inquiryData={inquiryData}
      />
    </div>
  );
};

export default DecorativeArtifacts;
