import { Card, CardContent } from "@/components/ui/card";
import WhatsAppButton from "@/components/WhatsAppButton";
import { MessageCircle, Phone, Clock, Sparkles } from "lucide-react";

const WhatsAppBanner = () => {
  return (
    <section className="py-12 bg-gradient-to-r from-accent/5 via-primary/5 to-accent/10 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-4 left-4 w-32 h-32 rounded-full bg-accent/20 animate-float"></div>
        <div className="absolute top-8 right-8 w-24 h-24 rounded-full bg-primary/20 animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-4 left-1/4 w-20 h-20 rounded-full bg-accent/15 animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <Card className="border-accent/20 bg-gradient-to-r from-background/80 to-primary/5 backdrop-blur-sm shadow-elegant">
          <CardContent className="p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 text-accent rounded-full px-4 py-2 mb-4">
                <Sparkles className="h-4 w-4" />
                <span className="text-sm font-medium">24/7 Support Available</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">
                Ready to Start Your <span className="text-accent">Marble Project</span>?
              </h2>

              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Connect with our expert craftsmen instantly. Get personalized quotes, design consultations,
                and bring your vision to life with premium marble craftsmanship.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                  <MessageCircle className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold text-charcoal mb-2">Instant Response</h3>
                <p className="text-sm text-muted-foreground">Get replies within minutes during business hours</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                  <Phone className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold text-charcoal mb-2">Expert Guidance</h3>
                <p className="text-sm text-muted-foreground">Direct consultation with our master craftsmen</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold text-charcoal mb-2">Flexible Hours</h3>
                <p className="text-sm text-muted-foreground">Available 9 AM - 7 PM IST, 6 days a week</p>
              </div>
            </div>

            {/* WhatsApp Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
              <WhatsAppButton
                variant="hero"
                size="lg"
                person="dinesh"
                className="flex-1 min-w-0"
                customMessage="Hi Dinesh! I'm excited to discuss a custom marble project with you. Could you please share more about your craftsmanship process and pricing?"
              />

              <WhatsAppButton
                variant="outline"
                size="lg"
                person="taruna"
                className="flex-1 min-w-0"
                customMessage="Hello Taruna! I'd love to explore your marble collection and get expert advice on my project requirements."
              />
            </div>

            <div className="text-center mt-6">
              <p className="text-sm text-muted-foreground">
                💬 <strong>Preferred Communication:</strong> WhatsApp for faster, more detailed discussions
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default WhatsAppBanner;
