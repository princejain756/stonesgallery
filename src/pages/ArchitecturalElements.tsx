import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowRight, Building, Castle, Columns, Shield } from "lucide-react";
import { useState } from "react";
import WhatsAppRecipientSelector from "@/components/WhatsAppRecipientSelector";
import SEO from "@/components/SEO";

const ArchitecturalElements = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inquiryData, setInquiryData] = useState<any>(null);

  const handleServiceInquiry = (elementType: string) => {
    setInquiryData({
      serviceName: `Architectural Elements - ${elementType}`,
      serviceType: "Architectural Element Inquiry",
      message: `Hello! I'm interested in ${elementType} for my architectural project. Please provide me with information about your architectural marble elements, engineering specifications, installation process, and project consultation.`
    });
    setIsModalOpen(true);
  };

  const handleRecipientSelect = (person: any) => {
    console.log("Architectural element inquiry sent to:", person.name, inquiryData);
    setIsModalOpen(false);
    setInquiryData(null);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setInquiryData(null);
  };

  const architecturalCategories = [
    {
      title: "Columns & Pillars",
      description: "Structural and decorative columns for modern and traditional architecture",
      icon: "🏛️",
      applications: ["Porticos", "Interior Support", "Facade Elements", "Verandas"]
    },
    {
      title: "Capitals & Bases",
      description: "Elaborate column capitals and bases with classical and contemporary designs",
      icon: "📐",
      applications: ["Ionic Capitals", "Corinthian Designs", "Modern Abstracts", "Custom Bases"]
    },
    {
      title: "Archways & Arches",
      description: "Beautiful marble arches and archways for grand entrances and passages",
      icon: "🏰",
      applications: ["Entrance Arches", "Garden Arches", "Interior Dividers", "Window Arches"]
    },
    {
      title: "Balustrades & Railings",
      description: "Elegant marble balustrades and railings for stairs, balconies, and terraces",
      icon: "🪜",
      applications: ["Stair Railings", "Balcony Edges", "Terrace Barriers", "Pool Decking"]
    },
    {
      title: "Fireplace Surrounds",
      description: "Sophisticated marble fireplace surrounds and mantels for luxurious interiors",
      icon: "🔥",
      applications: ["Mantel Pieces", "Hearth Surrounds", "Wall Features", "Custom Designs"]
    },
    {
      title: "Facade Cladding",
      description: "Large-scale marble panels and cladding for building exteriors",
      icon: "🏢",
      applications: ["Building Facades", "Wall Panels", "Entry Features", "Commercial Buildings"]
    }
  ];

  const features = [
    {
      title: "Structural Integrity",
      description: "Engineered for both aesthetic beauty and structural reliability",
      icon: "🛡️"
    },
    {
      title: "Weather Resistance",
      description: "Premium marble varieties selected for outdoor durability",
      icon: "☀️"
    },
    {
      title: "Precision Engineering",
      description: "Computer-guided cutting and shaping for perfect fit and finish",
      icon: "⚙️"
    },
    {
      title: "Load Bearing Capacity",
      description: "Designed to support significant weight while maintaining elegance",
      icon: "💪"
    }
  ];

  const architecturalStyles = [
    {
      name: "Classical Greek",
      description: "Inspired by ancient Greek architecture with Doric, Ionic, and Corinthian orders",
      elements: ["Columns", "Entablatures", "Pediments"]
    },
    {
      name: "Roman Imperial",
      description: "Grand imperial designs with elaborate detailing and monumental scale",
      elements: ["Arches", "Domes", "Vaults"]
    },
    {
      name: "Contemporary Modern",
      description: "Clean lines and minimalist designs for modern architectural projects",
      elements: ["Geometric Forms", "Abstract Shapes", "Minimalist Details"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Architectural Marble Elements in Bangalore — Columns, Cladding, Fireplaces"
        description="Precision‑crafted architectural marble elements including columns, archways, balustrades, fireplace surrounds and facade cladding. Engineered for performance."
        canonicalPath="/services/architectural-elements"
      />
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-accent/10 via-background to-primary/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-charcoal">
              Architectural <span className="text-accent">Elements</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Elevate your architectural vision with precision-crafted marble elements
              that combine structural integrity, timeless beauty, and engineering excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Building className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">25+</div>
              <div className="text-sm text-muted-foreground">Years Engineering</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Castle className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">500+</div>
              <div className="text-sm text-muted-foreground">Projects Completed</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Columns className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">100%</div>
              <div className="text-sm text-muted-foreground">Precision Fit</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Shield className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">∞</div>
              <div className="text-sm text-muted-foreground">Warranty</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Architectural <span className="text-accent">Categories</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our comprehensive range of architectural marble elements,
              each designed to enhance both form and function in your building project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {architecturalCategories.map((category, index) => (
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
                    <h4 className="font-semibold text-charcoal mb-2">Applications:</h4>
                    <div className="flex flex-wrap gap-2">
                      {category.applications.map((application, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {application}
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
        <div className="max-w-7xl mx-auto px-6">
          <Link to="/bangalore/marble-temples-architectural-elements" className="block p-6 rounded-xl border bg-card/50 hover:border-accent/50 transition-colors">
            <div className="text-sm text-muted-foreground">Bangalore</div>
            <div className="text-xl font-semibold">Marble Temples & Architectural Elements — Local Page</div>
            <p className="text-sm text-muted-foreground mt-2">Engineering guidance, applications and featured works tailored for Bengaluru projects.</p>
          </Link>
        </div>
      </section>

      {/* Architectural Styles */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Architectural <span className="text-accent">Styles</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose from classical, imperial, or contemporary styles to match your architectural vision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {architecturalStyles.map((style, index) => (
              <Card key={index} className="text-center p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <h3 className="text-2xl font-bold text-charcoal mb-4">{style.name}</h3>
                  <p className="text-muted-foreground mb-6">{style.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-charcoal mb-3">Key Elements:</h4>
                    <div className="space-y-2">
                      {style.elements.map((element, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-accent rounded-full"></div>
                          <span className="text-muted-foreground">{element}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full">
                    Explore {style.name} Style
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
              Engineering <span className="text-accent">Excellence</span>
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

      {/* Technical Specifications */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Technical <span className="text-accent">Specifications</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our architectural elements meet the highest industry standards for quality and durability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Load Bearing Capacity",
                specs: ["Up to 10,000 lbs per column", "Engineered for seismic zones", "Wind load resistance tested"]
              },
              {
                title: "Weather Resistance",
                specs: ["UV stable finishes", "Freeze-thaw cycle tested", "Salt spray corrosion resistant"]
              },
              {
                title: "Precision Tolerances",
                specs: ["±0.5mm accuracy", "Laser-guided cutting", "Computer-controlled finishing"]
              },
              {
                title: "Installation Methods",
                specs: ["Chemical anchoring", "Mechanical fastening", "Epoxy resin bonding"]
              },
              {
                title: "Quality Standards",
                specs: ["ASTM compliant", "CE marked for Europe", "BIS certified for India"]
              },
              {
                title: "Maintenance Requirements",
                specs: ["Annual inspection recommended", "Protective sealant application", "Professional cleaning service"]
              }
            ].map((spec, index) => (
              <Card key={index} className="p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <h3 className="text-xl font-bold text-charcoal mb-4">{spec.title}</h3>
                  <div className="space-y-2">
                    {spec.specs.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                        <span className="text-muted-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Notable <span className="text-accent">Projects</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Corporate Headquarters",
                description: "Modern office building with custom marble facade and interior columns",
                type: "Commercial Architecture"
              },
              {
                title: "Luxury Resort",
                description: "Grand entrance with marble arches and classical columns",
                type: "Hospitality Architecture"
              },
              {
                title: "Private Mansion",
                description: "Custom fireplace surrounds and architectural details",
                type: "Residential Architecture"
              }
            ].map((project, index) => (
              <Card key={index} className="overflow-hidden bg-white/50 backdrop-blur-sm">
                <div className="h-48 bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                  <div className="text-6xl">🏛️</div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-charcoal mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-3">{project.description}</p>
                  <Badge variant="secondary">{project.type}</Badge>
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
            Elevate Your <span className="text-accent">Architecture</span>
          </h2>
          <p className="text-xl text-marble-white/70 mb-8">
            Partner with us to create architectural elements that stand the test of time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/#contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Start Your Project
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                View All Services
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

export default ArchitecturalElements;
