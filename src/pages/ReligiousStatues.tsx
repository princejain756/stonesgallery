import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowRight, Star, CheckCircle, Users, Clock } from "lucide-react";
import { useState } from "react";
import WhatsAppRecipientSelector from "@/components/WhatsAppRecipientSelector";
import SEO from "@/components/SEO";

const ReligiousStatues = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inquiryData, setInquiryData] = useState<any>(null);

  const handleServiceInquiry = (deityName: string) => {
    setInquiryData({
      serviceName: `Religious Statue Manufacturing - ${deityName}`,
      serviceType: "Religious Statue Inquiry",
      message: `Hello! I'm interested in a custom ${deityName} statue. Please provide me with information about your religious statue manufacturing process, available sizes, materials, and pricing options.`
    });
    setIsModalOpen(true);
  };

  const handleRecipientSelect = (person: any) => {
    console.log("Religious statue inquiry sent to:", person.name, inquiryData);
    setIsModalOpen(false);
    setInquiryData(null);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setInquiryData(null);
  };

  const deities = [
    {
      name: "Lord Shiva",
      description: "Supreme deity representing destruction and transformation",
      icon: "🕉️",
      features: ["Traditional Lingam", "Nataraja Form", "Family Murti"]
    },
    {
      name: "Lord Krishna",
      description: "Divine incarnation known for his teachings and flute",
      icon: "🎵",
      features: ["Butter Krishna", "Radha-Krishna", "Bal Krishna"]
    },
    {
      name: "Lord Ganesha",
      description: "Remover of obstacles and god of wisdom",
      icon: "🐘",
      features: ["Sitting Form", "Standing Form", "Dancing Ganesha"]
    },
    {
      name: "Goddess Durga",
      description: "Warrior goddess representing strength and protection",
      icon: "🗡️",
      features: ["Mahishasuramardini", "Lalita Tripura Sundari", "Family Form"]
    },
    {
      name: "Lord Vishnu",
      description: "Preserver of the universe and divine protector",
      icon: "🪬",
      features: ["Resting Form", "Standing Vishnu", "Dashavatara"]
    },
    {
      name: "Lord Hanuman",
      description: "Devoted servant and symbol of strength and devotion",
      icon: "🐒",
      features: ["Standing Hanuman", "Sitting Hanuman", "Veer Hanuman"]
    }
  ];

  const features = [
    {
      title: "Authentic Iconography",
      description: "Traditional representations following sacred texts and temple guidelines",
      icon: "📜"
    },
    {
      title: "Premium Materials",
      description: "Pure Makrana marble and other premium varieties for sacred sculptures",
      icon: "💎"
    },
    {
      title: "Custom Sizes",
      description: "From intimate home altars to grand temple installations",
      icon: "📏"
    },
    {
      title: "Prana Pratishta",
      description: "Traditional consecration ceremony to infuse divine energy",
      icon: "🔥"
    }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Bangalore Temple",
      text: "The Shiva Lingam created by Dish Impex LLP has become the centerpiece of our temple. The craftsmanship is divine.",
      rating: 5
    },
    {
      name: "Priya Sharma",
      location: "Home Temple",
      text: "Our family Ganesha statue is absolutely beautiful. The attention to detail in the traditional iconography is remarkable.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Religious Marble Statues Manufacturer in Bangalore | Hindu Idols"
        description="Traditional Hindu deity idols in premium marble — Shiva, Krishna, Ganesha, Durga and more. Custom sizes, authentic iconography, pan‑India delivery."
        canonicalPath="/services/religious-statues"
      />
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-accent/10 via-background to-primary/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-charcoal">
              Religious Statue <span className="text-accent">Manufacturing</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Creating sacred sculptures that bridge the earthly and divine, crafted with devotion,
              precision, and centuries-old traditional techniques.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Users className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">25+</div>
              <div className="text-sm text-muted-foreground">Years of Sacred Craft</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <CheckCircle className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">500+</div>
              <div className="text-sm text-muted-foreground">Sacred Installations</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Star className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">100%</div>
              <div className="text-sm text-muted-foreground">Authentic Iconography</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Deities Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Sacred <span className="text-accent">Deities</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We specialize in creating authentic representations of Hindu deities,
              following traditional iconography and sacred proportions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {deities.map((deity, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-accent/20 hover:border-accent/50">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{deity.icon}</div>
                    <div>
                      <CardTitle className="text-xl text-charcoal group-hover:text-accent transition-colors">
                        {deity.name}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{deity.description}</p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-charcoal mb-2">Available Forms:</h4>
                    <div className="flex flex-wrap gap-2">
                      {deity.features.map((feature, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button
                    className="w-full group/btn bg-green-500 hover:bg-green-600 text-white"
                    onClick={() => handleServiceInquiry(deity.name)}
                  >
                    <span>💬</span>
                    Inquire About {deity.name}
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/bangalore/hindu-marble-idols" className="p-6 rounded-xl border bg-card/50 hover:border-accent/50 transition-colors">
              <div className="text-sm text-muted-foreground">Bangalore</div>
              <div className="text-xl font-semibold">Hindu Marble Idols — Local Page</div>
              <p className="text-sm text-muted-foreground mt-2">Explore sizes, finishes, FAQs and featured idols for Bengaluru customers.</p>
            </Link>
            <Link to="/bangalore/marble-statues" className="p-6 rounded-xl border bg-card/50 hover:border-accent/50 transition-colors">
              <div className="text-sm text-muted-foreground">Bangalore</div>
              <div className="text-xl font-semibold">Buy Marble Statues in Bangalore</div>
              <p className="text-sm text-muted-foreground mt-2">Location page with guidance on materials, delivery and care.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Why Choose Our <span className="text-accent">Religious Statues</span>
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

      {/* Process Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Sacred <span className="text-accent">Creation Process</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Spiritual Consultation",
                desc: "Understanding your spiritual needs and deity preferences"
              },
              {
                step: "02",
                title: "Sacred Design",
                desc: "Creating designs following traditional iconography"
              },
              {
                step: "03",
                title: "Devotional Crafting",
                desc: "Artisans work with reverence and precision"
              },
              {
                step: "04",
                title: "Prana Pratishta",
                desc: "Traditional consecration ceremony"
              }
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

      {/* Testimonials */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Divine <span className="text-accent">Testimonials</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                  <div>
                    <div className="font-semibold text-charcoal">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                  </div>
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
            Create Your <span className="text-accent">Sacred Space</span>
          </h2>
          <p className="text-xl text-marble-white/70 mb-8">
            Let us help you bring divine beauty into your home or temple with our sacred sculptures.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/#contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Request Sacred Quote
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

export default ReligiousStatues;
