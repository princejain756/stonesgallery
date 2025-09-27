import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Users, Award, Clock, Shield } from "lucide-react";
import { useState } from "react";
import WhatsAppRecipientSelector from "@/components/WhatsAppRecipientSelector";
import SEO from "@/components/SEO";

const OurServices = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inquiryData, setInquiryData] = useState<any>(null);

  const handleServiceInquiry = (service: any) => {
    setInquiryData({
      serviceName: service.title,
      serviceType: "General Service Inquiry",
      message: `Hello! I'm interested in your ${service.title} service. Please provide me with more information about your offerings, pricing, and process.`
    });
    setIsModalOpen(true);
  };

  const handleRecipientSelect = (person: any) => {
    // Optional: Send to backend for record keeping
    console.log("Service inquiry sent to:", person.name, inquiryData);
    setIsModalOpen(false);
    setInquiryData(null);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setInquiryData(null);
  };

  const openQuickQuote = () => {
    setInquiryData({
      serviceName: "Services — Quick Quote",
      serviceType: "General Quote",
      message: "Hello! I’d like a quick quote for marble services in Bangalore. Please reach me on WhatsApp.",
    });
    setIsModalOpen(true);
  };

  const services = [
    {
      title: "Religious Statue Manufacturing",
      description: "Custom religious sculptures crafted with traditional techniques and modern precision for temples, homes, and sacred spaces.",
      icon: "🕉️",
      path: "/services/religious-statues",
      features: ["Traditional Iconography", "Custom Sizes", "Premium Materials", "Sacred Symbolism"]
    },
    {
      title: "Custom Marble Sculptures",
      description: "Bespoke marble sculptures created from your vision, combining artistic excellence with technical mastery.",
      icon: "🎨",
      path: "/services/custom-sculptures",
      features: ["3D Design", "Artist Collaboration", "Complex Geometries", "Unique Creations"]
    },
    {
      title: "Decorative Artifacts",
      description: "Elegant marble artifacts that enhance spaces with timeless beauty and sophisticated craftsmanship.",
      icon: "🏛️",
      path: "/services/decorative-artifacts",
      features: ["Interior Design", "Statement Pieces", "Art Collections", "Museum Quality"]
    },
    {
      title: "Architectural Elements",
      description: "Structural marble components that combine functionality with artistic expression in modern and traditional architecture.",
      icon: "🏗️",
      path: "/services/architectural-elements",
      features: ["Load Bearing", "Weather Resistant", "Precision Engineering", "Scale Production"]
    }
  ];

  const stats = [
    { icon: Users, value: "500+", label: "Happy Clients" },
    { icon: Award, value: "25+", label: "Years Experience" },
    { icon: Clock, value: "24/7", label: "Support" },
    { icon: Shield, value: "100%", label: "Quality Guarantee" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Marble Services in Bangalore — Religious Idols, Custom Sculptures, Architecture"
        description="End-to-end marble services: religious statue manufacturing, custom sculptures, decorative artifacts and architectural elements. Premium craftsmanship in Bangalore."
        canonicalPath="/services"
      />
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-background via-accent/5 to-primary/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-charcoal">
              Our <span className="text-accent">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover our comprehensive range of marble craftsmanship services, where tradition meets innovation
              to create timeless masterpieces that transcend generations.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center p-6 border-accent/20 bg-white/50 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <stat.icon className="h-8 w-8 text-accent mx-auto mb-2" />
                  <div className="text-3xl font-bold text-charcoal mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-accent/20 hover:border-accent/50">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-4xl mb-4">{service.icon}</div>
                      <CardTitle className="text-2xl text-charcoal group-hover:text-accent transition-colors">
                        {service.title}
                      </CardTitle>
                    </div>
                    <ArrowRight className="h-6 w-6 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-charcoal mb-3">Key Features:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-accent rounded-full"></div>
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link to={service.path} className="flex-1">
                      <Button variant="outline" className="w-full group/btn">
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                    <Button
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white group/btn"
                      onClick={() => handleServiceInquiry(service)}
                    >
                      <span>💬</span>
                      Inquire
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Bangalore CTAs */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-charcoal mb-4">Serving Bangalore? Explore Local Pages</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link to="/bangalore/hindu-marble-idols" className="p-5 rounded-xl border bg-card/50 hover:border-accent/50 transition-colors">
                <div className="text-sm text-muted-foreground mb-2">Bangalore</div>
                <div className="font-semibold">Hindu Marble Idols</div>
                <div className="text-xs text-muted-foreground mt-1">Shiva • Krishna • Ganesha • Durga</div>
              </Link>
              <Link to="/bangalore/custom-marble-sculptures" className="p-5 rounded-xl border bg-card/50 hover:border-accent/50 transition-colors">
                <div className="text-sm text-muted-foreground mb-2">Bangalore</div>
                <div className="font-semibold">Custom Marble Sculptures</div>
                <div className="text-xs text-muted-foreground mt-1">3D previews • Premium materials</div>
              </Link>
              <Link to="/bangalore/marble-temples-architectural-elements" className="p-5 rounded-xl border bg-card/50 hover:border-accent/50 transition-colors">
                <div className="text-sm text-muted-foreground mb-2">Bangalore</div>
                <div className="font-semibold">Temples & Architectural Elements</div>
                <div className="text-xs text-muted-foreground mt-1">Columns • Arches • Balustrades</div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Our <span className="text-accent">Process</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From concept to completion, we follow a meticulous process to ensure every project exceeds expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "Understanding your vision and requirements" },
              { step: "02", title: "Design", desc: "Creating detailed plans and 3D models" },
              { step: "03", title: "Craftsmanship", desc: "Expert artisans bring designs to life" },
              { step: "04", title: "Installation", desc: "Professional setup and finishing touches" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 text-accent-foreground font-bold text-xl">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-charcoal mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-charcoal text-marble-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Your <span className="text-accent">Project?</span>
          </h2>
          <p className="text-xl text-marble-white/70 mb-8">
            Let's discuss your vision and create something extraordinary together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/#contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Get Quote
              </Button>
            </Link>
            <Link to="/marble-guide">
              <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Small WhatsApp Quote Band */}
      <section className="py-4 bg-accent/10 border-t border-accent/30">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            Prefer WhatsApp? Get a quick quote in minutes.
          </p>
          <Button onClick={openQuickQuote} className="bg-green-500 hover:bg-green-600 text-white">
            💬 Get Quote on WhatsApp
          </Button>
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

export default OurServices;
