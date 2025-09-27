import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowRight, Palette, Zap, Users, Trophy } from "lucide-react";
import { useState } from "react";
import WhatsAppRecipientSelector from "@/components/WhatsAppRecipientSelector";
import SEO from "@/components/SEO";

const CustomSculptures = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inquiryData, setInquiryData] = useState<any>(null);

  const handleServiceInquiry = (sculptureType: string) => {
    setInquiryData({
      serviceName: `Custom Marble Sculptures - ${sculptureType}`,
      serviceType: "Custom Sculpture Inquiry",
      message: `Hello! I'm interested in a custom ${sculptureType} sculpture. Please provide me with information about your custom sculpture process, design consultation, materials, and pricing options.`
    });
    setIsModalOpen(true);
  };

  const handleRecipientSelect = (person: any) => {
    console.log("Custom sculpture inquiry sent to:", person.name, inquiryData);
    setIsModalOpen(false);
    setInquiryData(null);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setInquiryData(null);
  };

  const sculptureTypes = [
    {
      title: "Abstract & Contemporary",
      description: "Modern artistic expressions that push the boundaries of marble sculpture",
      icon: "🎨",
      examples: ["Geometric Forms", "Organic Shapes", "Minimalist Designs"]
    },
    {
      title: "Portrait Sculptures",
      description: "Lifelike representations capturing personality and character",
      icon: "👤",
      examples: ["Bust Portraits", "Full Figures", "Memorial Pieces"]
    },
    {
      title: "Nature & Wildlife",
      description: "Breathtaking representations of flora, fauna, and natural forms",
      icon: "🌿",
      examples: ["Animal Figures", "Botanical Sculptures", "Landscape Elements"]
    },
    {
      title: "Architectural Integration",
      description: "Custom pieces designed to complement modern and traditional architecture",
      icon: "🏛️",
      examples: ["Facade Elements", "Interior Features", "Public Installations"]
    },
    {
      title: "Corporate & Brand Sculptures",
      description: "Custom sculptures that represent company values and brand identity",
      icon: "🏢",
      examples: ["Logo Sculptures", "Brand Symbols", "Corporate Awards"]
    },
    {
      title: "Personal Memorials",
      description: "Meaningful sculptures honoring loved ones and special memories",
      icon: "💝",
      examples: ["Memorial Stones", "Tribute Pieces", "Legacy Sculptures"]
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Vision Discussion",
      description: "We explore your ideas, inspirations, and requirements in detail",
      icon: "💭"
    },
    {
      step: "02",
      title: "Concept Development",
      description: "Our designers create initial sketches and digital concepts",
      icon: "✏️"
    },
    {
      step: "03",
      title: "3D Modeling",
      description: "Precise digital models ensure accuracy before carving begins",
      icon: "🖥️"
    },
    {
      step: "04",
      title: "Material Selection",
      description: "Choosing the perfect marble variety for your vision",
      icon: "💎"
    },
    {
      step: "05",
      title: "Artisan Crafting",
      description: "Master sculptors bring your vision to life with precision",
      icon: "🔨"
    },
    {
      step: "06",
      title: "Refinement & Finishing",
      description: "Final polishing and detailing for perfection",
      icon: "✨"
    }
  ];

  const features = [
    {
      title: "Unlimited Creativity",
      description: "No design is too complex or unique for our experienced team",
      icon: "🎯"
    },
    {
      title: "3D Visualization",
      description: "See your sculpture before it's created with advanced digital modeling",
      icon: "👁️"
    },
    {
      title: "Expert Collaboration",
      description: "Work directly with master sculptors and designers throughout the process",
      icon: "🤝"
    },
    {
      title: "Scale Flexibility",
      description: "From intimate desktop pieces to large-scale installations",
      icon: "📏"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Custom Marble Sculptures in Bangalore — Bespoke Stone Art"
        description="Commission bespoke marble sculptures crafted by master artisans in Bangalore. 3D design previews, premium materials, and museum‑grade finishes."
        canonicalPath="/services/custom-sculptures"
      />
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-accent/10 via-background to-primary/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-charcoal">
              Custom Marble <span className="text-accent">Sculptures</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Transform your vision into reality with bespoke marble sculptures.
              From abstract art to lifelike portraits, we create unique pieces that tell your story.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Palette className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">∞</div>
              <div className="text-sm text-muted-foreground">Creative Possibilities</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Zap className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">3D</div>
              <div className="text-sm text-muted-foreground">Digital Preview</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Users className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">25+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Trophy className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">500+</div>
              <div className="text-sm text-muted-foreground">Custom Pieces</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Sculpture Types */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Types of <span className="text-accent">Custom Sculptures</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore the diverse range of custom sculptures we create, each one uniquely crafted
              to meet our clients' individual visions and requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sculptureTypes.map((type, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-accent/20 hover:border-accent/50">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-4xl">{type.icon}</div>
                    <CardTitle className="text-xl text-charcoal group-hover:text-accent transition-colors">
                      {type.title}
                    </CardTitle>
                  </div>
                  <p className="text-muted-foreground">{type.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <h4 className="font-semibold text-charcoal mb-2">Examples:</h4>
                    <div className="flex flex-wrap gap-2">
                      {type.examples.map((example, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {example}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button
                    className="w-full group/btn bg-green-500 hover:bg-green-600 text-white"
                    onClick={() => handleServiceInquiry(type.title)}
                  >
                    <span>💬</span>
                    Inquire About {type.title}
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
          <Link to="/bangalore/custom-marble-sculptures" className="p-6 rounded-xl border bg-card/50 hover:border-accent/50 transition-colors">
            <div className="text-sm text-muted-foreground">Bangalore</div>
            <div className="text-xl font-semibold">Custom Marble Sculptures — Local Page</div>
            <p className="text-sm text-muted-foreground mt-2">Commission bespoke pieces with 3D previews, premium marbles and insured delivery.</p>
          </Link>
          <Link to="/bangalore/marble-statues" className="p-6 rounded-xl border bg-card/50 hover:border-accent/50 transition-colors">
            <div className="text-sm text-muted-foreground">Bangalore</div>
            <div className="text-xl font-semibold">Buy Marble Statues in Bangalore</div>
            <p className="text-sm text-muted-foreground mt-2">Guidance for materials, finishes, sizes and care with FAQs.</p>
          </Link>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Our <span className="text-accent">Creation Process</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From concept to completion, we follow a meticulous process to ensure your custom sculpture
              exceeds your expectations at every stage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <Card key={index} className="text-center p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <div className="text-4xl mb-4">{step.icon}</div>
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 text-accent-foreground font-bold">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold text-charcoal mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Why Choose Our <span className="text-accent">Custom Sculptures</span>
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

      {/* Case Studies / Portfolio Teaser */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Recent <span className="text-accent">Masterpieces</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore some of our recent custom sculpture projects that showcase our craftsmanship and creativity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Abstract Harmony",
                description: "A contemporary sculpture exploring the balance between form and movement",
                type: "Abstract Art"
              },
              {
                title: "Executive Portrait",
                description: "Lifelike bust capturing the essence of a corporate leader",
                type: "Portrait Sculpture"
              },
              {
                title: "Garden Guardian",
                description: "Majestic lion sculpture serving as a garden centerpiece",
                type: "Architectural Feature"
              }
            ].map((project, index) => (
              <Card key={index} className="overflow-hidden bg-white/50 backdrop-blur-sm">
                <div className="h-48 bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                  <div className="text-6xl">🎨</div>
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
            Ready to Create Your <span className="text-accent">Custom Masterpiece?</span>
          </h2>
          <p className="text-xl text-marble-white/70 mb-8">
            Let's discuss your vision and bring your unique idea to life in marble.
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

export default CustomSculptures;
