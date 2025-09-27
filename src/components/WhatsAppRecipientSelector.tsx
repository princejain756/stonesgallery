import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MessageCircle } from "lucide-react";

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
    whatsappLink: "https://wa.me/919876543210",
    availability: "9 AM - 6 PM IST"
  },
  {
    name: "Taruna Jain",
    role: "Director",
    phone: "+91 98765 43211",
    whatsappLink: "https://wa.me/919876543211",
    availability: "10 AM - 7 PM IST"
  }
];

interface WhatsAppRecipientSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRecipient: (person: ContactPerson) => void;
  formData?: {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    projectType?: string;
    message: string;
  };
  inquiryData?: {
    serviceName: string;
    serviceType: string;
    message: string;
  };
}

const WhatsAppRecipientSelector: React.FC<WhatsAppRecipientSelectorProps> = ({
  isOpen,
  onClose,
  onSelectRecipient,
  formData,
  inquiryData,
}) => {
  const generateWhatsAppMessage = () => {
    const timestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    let message = '';

    if (formData) {
      // Handle form data (existing functionality)
      const formatProjectType = (type: string) => {
        const typeMap: { [key: string]: string } = {
          'religious-statue': 'Religious Statue',
          'decorative-artifact': 'Decorative Artifact',
          'custom-sculpture': 'Custom Sculpture',
          'architectural-element': 'Architectural Element',
          'other': 'Other/Custom Project'
        };
        return typeMap[type] || type;
      };

      message = `*NEW QUOTE REQUEST*

*Customer Name:* ${formData.name}
*Email:* ${formData.email}
${formData.phone ? `*Phone:* ${formData.phone}` : ''}
${formData.company ? `*Company:* ${formData.company}` : ''}
${formData.projectType ? `*Project Type:* ${formatProjectType(formData.projectType)}` : ''}

*Project Details:*
${formData.message}

*Thank you for choosing Stones Gallery for your marble artistry needs!*
*We specialize in premium quality religious statues, decorative artifacts, and custom sculptures.*`;
    } else if (inquiryData) {
      // Handle service inquiry data
      message = `*SERVICE INQUIRY*

*Service of Interest:* ${inquiryData.serviceName}
*Inquiry Type:* ${inquiryData.serviceType}

*Message:*
${inquiryData.message}

*Thank you for your interest in our marble craftsmanship services!*
*We'd be happy to provide detailed information and discuss your specific requirements.*`;
    }

    return encodeURIComponent(message);
  };

  const handleSelectRecipient = (person: ContactPerson) => {
    const message = generateWhatsAppMessage();
    const whatsappUrl = `${person.whatsappLink}?text=${message}`;
    onSelectRecipient(person);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-charcoal flex items-center gap-2">
            <MessageCircle className="h-6 w-6 text-green-500" />
            Choose WhatsApp Contact
          </DialogTitle>
          <DialogDescription className="text-base">
            {inquiryData
              ? "Select who you'd like to send your service inquiry to. We'll send a perfectly crafted message about your interest."
              : "Select who you'd like to send your quote request to. We'll craft a beautiful message with your details."
            }
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {contactPersons.map((person, index) => (
            <Card
              key={index}
              className="cursor-pointer hover:shadow-lg transition-all duration-300 border-2 hover:border-accent/50 bg-gradient-to-r from-background to-accent/5"
              onClick={() => handleSelectRecipient(person)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                      <span className="text-2xl">{index === 0 ? "👨" : "👩"}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal text-lg">{person.name}</h4>
                      <p className="text-sm text-accent font-medium">{person.role}</p>
                      <p className="text-xs text-muted-foreground mt-1">{person.availability}</p>
                    </div>
                  </div>
                  <Button
                    className="bg-green-500 hover:bg-green-600 text-white shadow-md hover:shadow-lg transition-all duration-200"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectRecipient(person);
                    }}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-accent/10 rounded-lg p-4 mt-6">
          <div className="flex items-center gap-2 text-sm text-accent font-medium">
            <MessageCircle className="h-4 w-4" />
            <span>
              {inquiryData
                ? "Your service inquiry will be sent with perfectly crafted messaging"
                : "Your message will be beautifully formatted with all your project details"
              }
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default WhatsAppRecipientSelector;