import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, MessageCircle, Clock } from "lucide-react";

interface ContactPerson {
  name: string;
  role: string;
  phone: string;
  whatsappLink: string;
  availability: string;
}

const contactPersons: ContactPerson[] = [
  {
    name: "Dinesh Kumar Jain",
    role: "Director",
    phone: "+91 98765 43210",
    whatsappLink: "https://wa.me/919876543210?text=Hello%20Dinesh,%20I'm%20interested%20in%20your%20marble%20craftsmanship%20services.",
    availability: "9 AM - 6 PM IST"
  },
  {
    name: "Taruna Jain",
    role: "Director",
    phone: "+91 98765 43211",
    whatsappLink: "https://wa.me/919876543211?text=Hello%20Taruna,%20I'm%20interested%20in%20your%20marble%20craftsmanship%20services.",
    availability: "10 AM - 7 PM IST"
  }
];

const WhatsAppCTA = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleWhatsAppClick = (link: string) => {
    window.open(link, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button
              size="lg"
              className="h-16 w-16 rounded-full bg-green-500 hover:bg-green-600 shadow-2xl hover:shadow-green-500/25 transition-all duration-300 animate-pulse-soft group relative overflow-hidden"
              aria-label="Contact us on WhatsApp"
            >
              {/* Animated background glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* WhatsApp icon with custom styling */}
              <div className="relative z-10 flex items-center justify-center">
                <img
                  src="/WhatsApp_icon_2.png"
                  alt="WhatsApp"
                  className="h-8 w-8 filter brightness-0 invert"
                />
              </div>

              {/* Ripple effect on hover */}
              <div className="absolute inset-0 rounded-full border-2 border-white/30 group-hover:border-white/50 group-hover:scale-110 transition-all duration-300" />
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-md bg-gradient-to-br from-background to-primary/5 border-0 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-center bg-gradient-to-r from-accent to-deep-gold bg-clip-text text-transparent">
                Connect with Us on WhatsApp
              </DialogTitle>
              <p className="text-center text-muted-foreground">
                Get instant quotes and personalized assistance for your marble projects
              </p>
            </DialogHeader>

            <div className="space-y-4 mt-6">
              {contactPersons.map((person, index) => (
                <Card
                  key={index}
                  className="cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02] border-accent/20 hover:border-accent/40 bg-gradient-to-r from-card to-primary/5"
                  onClick={() => handleWhatsAppClick(person.whatsappLink)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                          <MessageCircle className="h-6 w-6 text-accent" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-charcoal">{person.name}</h3>
                          <p className="text-sm text-muted-foreground">{person.role}</p>
                          <div className="flex items-center gap-1 text-xs text-accent mt-1">
                            <Clock className="h-3 w-3" />
                            {person.availability}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-right">
                          <p className="text-sm font-medium text-charcoal">{person.phone}</p>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                          <img
                            src="/WhatsApp_icon_2.png"
                            alt="WhatsApp"
                            className="h-4 w-4 filter brightness-0 invert"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <div className="bg-accent/10 rounded-lg p-4 mt-6">
                <div className="flex items-center gap-2 text-sm text-accent font-medium">
                  <Phone className="h-4 w-4" />
                  Response within 2 hours during business hours
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Additional CTA for Contact Section */}
      <style jsx>{`
        @keyframes whatsapp-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }

        .whatsapp-float {
          animation: whatsapp-float 3s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default WhatsAppCTA;
