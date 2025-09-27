import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, Phone, Clock } from "lucide-react";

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

const WhatsAppContactCard = () => {
  const handleWhatsAppClick = (link: string) => {
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card className="card-shadow bg-gradient-to-br from-accent/5 to-primary/10 border-accent/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl text-charcoal">
          <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
            <img
              src="/WhatsApp_icon_2.png"
              alt="WhatsApp"
              className="h-4 w-4 filter brightness-0 invert"
            />
          </div>
          Quick WhatsApp Contact
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {contactPersons.map((person, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 rounded-lg bg-background/50 hover:bg-accent/10 transition-colors duration-200 cursor-pointer group"
            onClick={() => handleWhatsAppClick(person.whatsappLink)}
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                <MessageCircle className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h4 className="font-medium text-charcoal">{person.name}</h4>
                <p className="text-sm text-muted-foreground">{person.role}</p>
              </div>
            </div>
            <div className="text-right">
              <Button
                size="sm"
                className="bg-green-500 hover:bg-green-600 text-white shadow-md hover:shadow-lg transition-all duration-200"
                onClick={(e) => {
                  e.stopPropagation();
                  handleWhatsAppClick(person.whatsappLink);
                }}
              >
                <MessageCircle className="h-4 w-4 mr-1" />
                Chat
              </Button>
            </div>
          </div>
        ))}

        <div className="bg-accent/10 rounded-lg p-3 mt-4">
          <div className="flex items-center gap-2 text-sm text-accent font-medium">
            <Clock className="h-4 w-4" />
            <span>Response within 2 hours during business hours</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WhatsAppContactCard;
