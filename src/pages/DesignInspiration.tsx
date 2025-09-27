import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowRight, Palette, Home, Building, Heart } from "lucide-react";
import SEO from "@/components/SEO";

const DesignInspiration = () => {
  const designThemes = [
    {
      title: "Minimalist Elegance",
      description: "Clean lines and subtle marble accents that create sophisticated, uncluttered spaces",
      icon: "✨",
      features: ["Clean lines", "Subtle veining", "Neutral palettes", "Functional beauty"],
      applications: ["Modern homes", "Office spaces", "Contemporary design"]
    },
    {
      title: "Classical Grandeur",
      description: "Timeless marble designs inspired by ancient architecture and Renaissance aesthetics",
      icon: "🏛️",
      features: ["Ornate details", "Bold veining", "Traditional forms", "Historic inspiration"],
      applications: ["Heritage homes", "Luxury estates", "Classical buildings"]
    },
    {
      title: "Rustic Charm",
      description: "Natural marble textures that blend with organic materials for warm, inviting spaces",
      icon: "🌿",
      features: ["Natural textures", "Warm tones", "Organic integration", "Cozy atmosphere"],
      applications: ["Country homes", "Cabin retreats", "Nature-inspired design"]
    },
    {
      title: "Modern Statement",
      description: "Bold marble features that make dramatic design statements in contemporary spaces",
      icon: "💎",
      features: ["Dramatic impact", "Large formats", "Geometric patterns", "High contrast"],
      applications: ["Urban lofts", "Modern mansions", "Commercial spaces"]
    },
    {
      title: "Spiritual Serenity",
      description: "Sacred marble designs that create peaceful, contemplative environments",
      icon: "🕉️",
      features: ["Sacred geometry", "Pure whites", "Meditation spaces", "Tranquil ambiance"],
      applications: ["Home temples", "Meditation rooms", "Sacred spaces"]
    },
    {
      title: "Eclectic Fusion",
      description: "Creative marble combinations that blend different styles and cultures",
      icon: "🌈",
      features: ["Mixed patterns", "Cultural fusion", "Artistic expression", "Unique combinations"],
      applications: ["Artist studios", "Eclectic homes", "Creative spaces"]
    }
  ];

  const roomInspirations = [
    {
      room: "Living Room",
      ideas: [
        "Statement fireplace surrounds with intricate carvings",
        "Coffee table bases with natural marble slabs",
        "Wall paneling with subtle marble veining",
        "Sculptural centerpieces and decorative objects"
      ],
      marble: "Carrara or Statuario for modern elegance"
    },
    {
      room: "Kitchen",
      ideas: [
        "Full slab countertops with dramatic veining",
        "Marble subway tile backsplashes",
        "Island countertops with live edge designs",
        "Custom range hood surrounds"
      ],
      marble: "Calacatta Gold for luxury feel"
    },
    {
      room: "Bathroom",
      ideas: [
        "Freestanding bathtub surrounds",
        "Marble mosaic shower walls",
        "Vanity tops with integrated sinks",
        "Floor-to-ceiling marble panels"
      ],
      marble: "White Carrara for spa-like ambiance"
    },
    {
      room: "Bedroom",
      ideas: [
        "Marble headboard walls",
        "Bedside table surfaces",
        "Dressing area vanities",
        "Accent walls with marble slabs"
      ],
      marble: "Soft pink or beige marbles for warmth"
    }
  ];

  const colorPalettes = [
    {
      name: "Pure & Serene",
      colors: ["#FFFFFF", "#F8F8F8", "#E8E8E8"],
      description: "Clean whites and soft grays for peaceful, contemporary spaces",
      mood: "Calm and sophisticated"
    },
    {
      name: "Warm & Inviting",
      colors: ["#F5F5DC", "#D2B48C", "#DEB887"],
      description: "Creams and beiges that create welcoming, traditional atmospheres",
      mood: "Cozy and elegant"
    },
    {
      name: "Bold & Dramatic",
      colors: ["#000000", "#2F2F2F", "#696969"],
      description: "Deep blacks and charcoals for striking, modern statements",
      mood: "Powerful and contemporary"
    },
    {
      name: "Earth & Nature",
      colors: ["#8B4513", "#A0522D", "#CD853F"],
      description: "Warm browns and terracottas inspired by natural stone formations",
      mood: "Grounded and organic"
    }
  ];

  const trendingDesigns = [
    {
      trend: "Biophilic Design",
      description: "Marble integrated with natural elements for wellness-focused spaces",
      elements: ["Natural stone combinations", "Organic shapes", "Plant integration", "Natural light"]
    },
    {
      trend: "Maximalist Marble",
      description: "Bold marble applications that make a statement in every room",
      elements: ["Large-scale installations", "Pattern mixing", "Mixed marbles", "Dramatic reveals"]
    },
    {
      trend: "Smart Luxury",
      description: "High-tech marble solutions with integrated lighting and features",
      elements: ["LED-lit marble", "Smart surfaces", "Interactive designs", "Tech integration"]
    },
    {
      trend: "Sustainable Marble",
      description: "Environmentally conscious marble design with recycled and reclaimed pieces",
      elements: ["Reclaimed marble", "Sustainable sourcing", "Long-lasting designs", "Circular design"]
    }
  ];

  const featuredProjects = [
    {
      title: "Urban Loft Transformation",
      description: "Modern apartment with minimalist marble features",
      type: "Residential",
      style: "Contemporary"
    },
    {
      title: "Heritage Home Restoration",
      description: "Classical marble elements in a restored bungalow",
      type: "Residential",
      style: "Classical"
    },
    {
      title: "Luxury Spa Retreat",
      description: "Spa-like bathroom with extensive marble usage",
      type: "Commercial",
      style: "Wellness"
    },
    {
      title: "Corporate Headquarters",
      description: "Modern office with marble reception and executive areas",
      type: "Commercial",
      style: "Corporate"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Marble Design Inspiration — Rooms, Themes and Ideas"
        description="Get marble design ideas for living rooms, kitchens, bathrooms and more. Explore minimalist, classical, rustic and modern marble inspirations."
        canonicalPath="/design-inspiration"
      />
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-accent/10 via-background to-primary/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-charcoal">
              Design <span className="text-accent">Inspiration</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover endless possibilities with marble design. From minimalist elegance to bold statements,
              explore how marble can transform your space into a work of art.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Palette className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">∞</div>
              <div className="text-sm text-muted-foreground">Design Possibilities</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Home className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">500+</div>
              <div className="text-sm text-muted-foreground">Inspirational Projects</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Building className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">25+</div>
              <div className="text-sm text-muted-foreground">Years of Innovation</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Heart className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">100%</div>
              <div className="text-sm text-muted-foreground">Client Satisfaction</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Design Themes */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Design <span className="text-accent">Themes</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore different design philosophies and how marble can bring them to life in your space.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {designThemes.map((theme, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-accent/20 hover:border-accent/50">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-4xl">{theme.icon}</div>
                    <CardTitle className="text-xl text-charcoal group-hover:text-accent transition-colors">
                      {theme.title}
                    </CardTitle>
                  </div>
                  <p className="text-muted-foreground">{theme.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <h4 className="font-semibold text-charcoal mb-2">Key Features:</h4>
                    <div className="flex flex-wrap gap-2">
                      {theme.features.map((feature, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-charcoal mb-2">Perfect For:</h4>
                    <div className="flex flex-wrap gap-2">
                      {theme.applications.map((application, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {application}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full group/btn" variant="outline">
                    Explore {theme.title}
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Room Inspirations */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Room-by-Room <span className="text-accent">Inspiration</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover marble design ideas tailored for different rooms in your home.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {roomInspirations.map((room, index) => (
              <Card key={index} className="p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <h3 className="text-2xl font-bold text-charcoal mb-4">{room.room}</h3>

                  <div className="mb-4">
                    <h4 className="font-semibold text-charcoal mb-2">Design Ideas:</h4>
                    <div className="space-y-2">
                      {room.ideas.map((idea, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm">
                          <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-muted-foreground">{idea}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 bg-accent/10 rounded-lg">
                    <h4 className="font-semibold text-charcoal mb-1">Recommended Marble:</h4>
                    <p className="text-accent text-sm">{room.marble}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Color Palettes */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Marble <span className="text-accent">Color Palettes</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore different marble color palettes and the moods they create in your space.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {colorPalettes.map((palette, index) => (
              <Card key={index} className="text-center p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <h3 className="text-xl font-bold text-charcoal mb-4">{palette.name}</h3>

                  <div className="flex justify-center gap-2 mb-4">
                    {palette.colors.map((color, idx) => (
                      <div
                        key={idx}
                        className="w-8 h-8 rounded-full border-2 border-white shadow-md"
                        style={{ backgroundColor: color }}
                      ></div>
                    ))}
                  </div>

                  <p className="text-muted-foreground mb-3 text-sm">{palette.description}</p>

                  <div className="p-2 bg-accent/10 rounded">
                    <p className="text-accent text-sm font-medium">Mood: {palette.mood}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Designs */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Trending <span className="text-accent">Designs</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Stay ahead of the curve with the latest marble design trends and innovations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {trendingDesigns.map((trend, index) => (
              <Card key={index} className="p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <h3 className="text-2xl font-bold text-charcoal mb-3">{trend.trend}</h3>
                  <p className="text-muted-foreground mb-4">{trend.description}</p>

                  <div>
                    <h4 className="font-semibold text-charcoal mb-2">Key Elements:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {trend.elements.map((element, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-accent rounded-full"></div>
                          <span className="text-muted-foreground">{element}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Featured <span className="text-accent">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real projects showcasing innovative marble design solutions across different styles and applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProjects.map((project, index) => (
              <Card key={index} className="overflow-hidden bg-white/50 backdrop-blur-sm">
                <div className="h-48 bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                  <div className="text-6xl">🏛️</div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-charcoal mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-3 text-sm">{project.description}</p>
                  <div className="flex gap-2">
                    <Badge variant="secondary" className="text-xs">{project.type}</Badge>
                    <Badge variant="outline" className="text-xs">{project.style}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Design Consultation */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Design <span className="text-accent">Consultation</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Let our design experts help you bring your marble vision to life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                service: "Initial Consultation",
                description: "Free design consultation to discuss your vision and requirements",
                duration: "1 hour",
                deliverable: "Design concept sketch"
              },
              {
                service: "3D Visualization",
                description: "Detailed 3D renderings of your proposed marble installations",
                duration: "3-5 days",
                deliverable: "3D models & renderings"
              },
              {
                service: "Full Design Package",
                description: "Complete design solution with material specifications and plans",
                duration: "1-2 weeks",
                deliverable: "Complete design package"
              }
            ].map((service, index) => (
              <Card key={index} className="text-center p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <h3 className="text-xl font-bold text-charcoal mb-3">{service.service}</h3>
                  <p className="text-muted-foreground mb-4 text-sm">{service.description}</p>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="font-semibold text-charcoal text-sm">Duration</h4>
                      <p className="text-accent text-sm">{service.duration}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal text-sm">Deliverable</h4>
                      <p className="text-accent text-sm">{service.deliverable}</p>
                    </div>
                  </div>

                  <Button className="w-full">
                    Book Consultation
                  </Button>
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
            Transform Your Space with <span className="text-accent">Marble Design</span>
          </h2>
          <p className="text-xl text-marble-white/70 mb-8">
            From concept to creation, let's design marble features that perfectly match your vision and style.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/#contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Start Your Design Journey
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                Explore Our Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DesignInspiration;
