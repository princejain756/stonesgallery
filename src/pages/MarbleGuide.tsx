import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowRight, Info, Star, CheckCircle, AlertTriangle } from "lucide-react";
import SEO from "@/components/SEO";

const MarbleGuide = () => {
  const marbleTypes = [
    {
      name: "Makrana Marble",
      origin: "Rajasthan, India",
      color: "Pure White",
      bestFor: ["Religious Statues", "Premium Interiors", "Luxury Applications"],
      price: "₹₹₹",
      durability: "High",
      maintenance: "Medium"
    },
    {
      name: "Carrara Marble",
      origin: "Italy",
      color: "White with Gray Veins",
      bestFor: ["Kitchen Countertops", "Bathroom Vanities", "Classic Interiors"],
      price: "₹₹",
      durability: "High",
      maintenance: "Medium"
    },
    {
      name: "Calacatta Gold",
      origin: "Italy",
      color: "White with Gold Veins",
      bestFor: ["Luxury Interiors", "Statement Pieces", "High-End Applications"],
      price: "₹₹₹₹",
      durability: "High",
      maintenance: "Medium"
    },
    {
      name: "Statuario Venato",
      origin: "Italy",
      color: "White with Dramatic Veins",
      bestFor: ["Modern Interiors", "Large Installations", "Contemporary Design"],
      price: "₹₹₹",
      durability: "High",
      maintenance: "Medium"
    },
    {
      name: "Emperador Dark",
      origin: "Spain",
      color: "Brown with Gold Veins",
      bestFor: ["Traditional Interiors", "Flooring", "Cost-Effective Luxury"],
      price: "₹",
      durability: "High",
      maintenance: "Low"
    },
    {
      name: "Pink Marble",
      origin: "Various Regions",
      color: "Warm Pink Tones",
      bestFor: ["Accent Pieces", "Unique Applications", "Special Projects"],
      price: "₹₹",
      durability: "High",
      maintenance: "Medium"
    }
  ];

  const careTips = [
    {
      category: "Daily Care",
      tips: [
        "Wipe spills immediately with a soft cloth",
        "Use pH-neutral cleaners only",
        "Avoid acidic substances (vinegar, lemon)",
        "Dust regularly with microfiber cloths"
      ],
      icon: "🧽"
    },
    {
      category: "Weekly Maintenance",
      tips: [
        "Deep clean surfaces with approved cleaners",
        "Check for scratches or damage",
        "Inspect sealant condition",
        "Clean grout lines if applicable"
      ],
      icon: "📅"
    },
    {
      category: "Monthly Care",
      tips: [
        "Apply sealant if needed",
        "Deep clean hard-to-reach areas",
        "Check for etching or staining",
        "Professional cleaning service"
      ],
      icon: "🏠"
    },
    {
      category: "Seasonal Care",
      tips: [
        "Adjust humidity levels in dry seasons",
        "Extra protection during monsoons",
        "Temperature control in extreme weather",
        "Annual professional inspection"
      ],
      icon: "🌤️"
    }
  ];

  const applications = [
    {
      title: "Kitchen Countertops",
      considerations: ["Stain resistance", "Heat tolerance", "Easy maintenance", "Durability"],
      recommended: ["Carrara", "Calacatta Gold"]
    },
    {
      title: "Bathroom Vanities",
      considerations: ["Moisture resistance", "Soap resistance", "Elegant appearance", "Durability"],
      recommended: ["Carrara", "Statuario Venato"]
    },
    {
      title: "Flooring",
      considerations: ["Slip resistance", "Traffic tolerance", "Maintenance ease", "Cost effectiveness"],
      recommended: ["Emperador Dark", "Carrara"]
    },
    {
      title: "Fireplace Surrounds",
      considerations: ["Heat resistance", "Visual impact", "Maintenance", "Size requirements"],
      recommended: ["Calacatta Gold", "Statuario Venato"]
    }
  ];

  const commonMistakes = [
    {
      mistake: "Using vinegar or acidic cleaners",
      solution: "Use pH-neutral cleaners only",
      icon: "🚫"
    },
    {
      mistake: "Placing hot pots directly on marble",
      solution: "Use trivets or hot pads",
      icon: "🔥"
    },
    {
      mistake: "Neglecting regular sealing",
      solution: "Seal annually or as recommended",
      icon: "💧"
    },
    {
      mistake: "Using abrasive cleaning tools",
      solution: "Use soft cloths and non-abrasive cleaners",
      icon: "🧽"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Marble Guide — Types, Uses and Buying Tips"
        description="Understand marble types like Makrana, Carrara, Calacatta and more. Learn applications, maintenance tips and how to choose marble for your project."
        canonicalPath="/marble-guide"
      />
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-accent/10 via-background to-primary/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-charcoal">
              Marble <span className="text-accent">Guide</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Your comprehensive resource for understanding marble selection, care, and maintenance.
              Make informed decisions for your marble investment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Info className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">6+</div>
              <div className="text-sm text-muted-foreground">Marble Types</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Star className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">25+</div>
              <div className="text-sm text-muted-foreground">Years Expertise</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <CheckCircle className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">100%</div>
              <div className="text-sm text-muted-foreground">Quality Guarantee</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <AlertTriangle className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">0</div>
              <div className="text-sm text-muted-foreground">Common Mistakes</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Marble Types Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Popular <span className="text-accent">Marble Types</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover the characteristics, origins, and best applications for different marble varieties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {marbleTypes.map((marble, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 border-accent/20">
                <CardHeader>
                  <CardTitle className="text-xl text-charcoal mb-2">{marble.name}</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <span>Origin: {marble.origin}</span>
                  </div>
                  <Badge variant="secondary" className="w-fit">{marble.color}</Badge>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <h4 className="font-semibold text-charcoal mb-2">Best For:</h4>
                    <div className="flex flex-wrap gap-1">
                      {marble.bestFor.map((use, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {use}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-sm font-semibold text-charcoal">Price</div>
                      <div className="text-accent font-bold">{marble.price}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-semibold text-charcoal">Durability</div>
                      <div className="text-accent font-bold">{marble.durability}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-semibold text-charcoal">Maintenance</div>
                      <div className="text-accent font-bold">{marble.maintenance}</div>
                    </div>
                  </div>

                  <Button className="w-full" variant="outline">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Care & Maintenance Section */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Care & <span className="text-accent">Maintenance</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Proper care ensures your marble investment lasts for generations.
              Follow our comprehensive maintenance schedule.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {careTips.map((category, index) => (
              <Card key={index} className="text-center p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-bold text-charcoal mb-4">{category.category}</h3>

                  <div className="space-y-2 text-left">
                    {category.tips.map((tip, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-muted-foreground">{tip}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Marble <span className="text-accent">Applications</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover the best marble varieties for different applications in your home or project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {applications.map((application, index) => (
              <Card key={index} className="p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <h3 className="text-2xl font-bold text-charcoal mb-4">{application.title}</h3>

                  <div className="mb-4">
                    <h4 className="font-semibold text-charcoal mb-2">Key Considerations:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {application.considerations.map((consideration, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-accent rounded-full"></div>
                          <span className="text-muted-foreground">{consideration}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-charcoal mb-2">Recommended Marble:</h4>
                    <div className="flex flex-wrap gap-2">
                      {application.recommended.map((marble, idx) => (
                        <Badge key={idx} variant="secondary">
                          {marble}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Common <span className="text-accent">Mistakes to Avoid</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Learn from others' experiences and avoid these common marble care mistakes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {commonMistakes.map((item, index) => (
              <Card key={index} className="p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{item.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-charcoal mb-2">❌ {item.mistake}</h3>
                      <p className="text-muted-foreground">✅ <strong>Solution:</strong> {item.solution}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Services */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Professional <span className="text-accent">Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              When you need expert help with your marble, our professional services ensure the best results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Marble Selection Consultation",
                description: "Expert guidance in choosing the perfect marble for your project",
                price: "Free"
              },
              {
                title: "Professional Cleaning",
                description: "Deep cleaning and restoration services for existing marble",
                price: "₹2,000 - ₹10,000"
              },
              {
                title: "Maintenance Contracts",
                description: "Ongoing care plans to protect your marble investment",
                price: "Custom Quote"
              }
            ].map((service, index) => (
              <Card key={index} className="text-center p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <h3 className="text-xl font-bold text-charcoal mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <div className="text-2xl font-bold text-accent mb-4">{service.price}</div>
                  <Button className="w-full">
                    Learn More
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
            Need Help with Your <span className="text-accent">Marble?</span>
          </h2>
          <p className="text-xl text-marble-white/70 mb-8">
            Our experts are here to guide you through every aspect of marble selection and care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/#contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Get Expert Consultation
              </Button>
            </Link>
            <Link to="/care-maintenance">
              <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                Detailed Care Guide
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MarbleGuide;
