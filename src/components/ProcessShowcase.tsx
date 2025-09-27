import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import workshopImage from "@/assets/workshop.jpg";
import ProgressiveImg from "@/components/ProgressiveImg";
import { useState } from "react";
import CallRecipientSelector from "@/components/CallRecipientSelector";

const ProcessShowcase = () => {
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);

  const handleScheduleConsultation = () => {
    setIsCallModalOpen(true);
  };

  const handleGetQuote = () => {
    // Scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRecipientSelect = (person: any) => {
    console.log("Call scheduled with:", person.name);
    // Optional: Track call scheduling for analytics
  };

  const handleModalClose = () => {
    setIsCallModalOpen(false);
  };

  const processes = [
    {
      step: "01",
      title: "Design Consultation",
      description: "Understanding your vision and creating detailed sketches",
      icon: "🎨",
      color: "from-blue-500 to-purple-500"
    },
    {
      step: "02", 
      title: "Material Selection",
      description: "Choosing premium marble from trusted quarries",
      icon: "💎",
      color: "from-purple-500 to-pink-500"
    },
    {
      step: "03",
      title: "Master Crafting",
      description: "Hand-carving by skilled artisans with years of experience", 
      icon: "🔨",
      color: "from-pink-500 to-orange-500"
    },
    {
      step: "04",
      title: "Quality Assurance",
      description: "Thorough inspection and finishing touches",
      icon: "✨",
      color: "from-orange-500 to-amber-500"
    },
    {
      step: "05",
      title: "Safe Delivery",
      description: "Careful packaging and timely delivery to your location",
      icon: "🚚",
      color: "from-amber-500 to-emerald-500"
    }
  ];

  return (
    <section id="process" className="py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5 relative overflow-hidden" aria-labelledby="process-heading">
      {/* Background Elements */}
      <div className="absolute inset-0" aria-hidden>
        <div className="absolute top-1/4 left-10 w-32 h-32 bg-accent/10 rounded-full blur-xl motion-safe:animate-float"></div>
        <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-primary/10 rounded-full blur-xl motion-safe:animate-float" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20 motion-safe:animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-6 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-accent rounded-full motion-safe:animate-pulse"></span>
            <span className="text-accent font-medium">Our Process</span>
          </div>
          
          <h2 id="process-heading" className="text-5xl md:text-7xl font-bold mb-8">
            <span className="text-gradient">Craftsmanship</span>
            <span className="text-accent"> Journey</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            From concept to creation, every masterpiece follows our time-tested process that combines 
            <span className="text-accent font-semibold"> traditional artistry with modern precision</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Process Steps */}
          <div className="space-y-8">
            {processes.map((process, index) => (
              <Card 
                key={process.step}
                className="group hover:scale-105 transition-all duration-500 card-shadow hover:elegant-shadow motion-safe:animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    {/* Step Number with Gradient */}
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${process.color} flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform duration-300`}>
                      {process.step}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-3xl">{process.icon}</span>
                        <h3 className="text-2xl font-bold text-charcoal group-hover:text-accent transition-colors">
                          {process.title}
                        </h3>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {process.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Workshop Image */}
          <div className="relative motion-safe:animate-fade-in" style={{animationDelay: '0.3s'}}>
            <div className="marble-texture p-6 rounded-3xl elegant-shadow">
              <ProgressiveImg
                src={workshopImage}
                alt="Marble craftsmanship workshop"
                className="h-96 rounded-2xl"
                loading="lazy"
                decoding="async"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -top-6 -left-6 glass-effect p-4 rounded-xl motion-safe:animate-float" aria-hidden="true">
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">6+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 glass-effect p-4 rounded-xl motion-safe:animate-float" style={{animationDelay: '1s'}} aria-hidden="true">
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">100+</div>
                <div className="text-sm text-muted-foreground">Masterpieces</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center motion-safe:animate-fade-in" style={{animationDelay: '0.8s'}}>
          <div className="glass-effect p-8 rounded-3xl max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-charcoal mb-4">
              Ready to Start Your <span className="text-accent">Custom Project?</span>
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Every masterpiece begins with a conversation. Let's discuss your vision and bring it to life in marble.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleScheduleConsultation}
                className="gold-gradient text-accent-foreground px-8 py-4 rounded-xl font-semibold hover:scale-105 transition-all duration-300"
              >
                <span className="mr-2">📞</span>
                Schedule Consultation
              </Button>
              <Button
                onClick={handleGetQuote}
                variant="outline"
                className="glass-effect border-2 border-accent text-accent px-8 py-4 rounded-xl font-semibold hover:bg-accent hover:text-accent-foreground transition-all duration-300"
              >
                <span className="mr-2">📋</span>
                Get Quote
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Call Recipient Selector Modal */}
      <CallRecipientSelector
        isOpen={isCallModalOpen}
        onClose={handleModalClose}
        onSelectRecipient={handleRecipientSelect}
      />
    </section>
  );
};

export default ProcessShowcase;
