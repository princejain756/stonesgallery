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
import { Phone, User } from "lucide-react";

interface ContactPerson {
  name: string;
  role: string;
  phone: string;
  availability: string;
}

const contactPersons: ContactPerson[] = [
  {
    name: "Dinesh Kumar Jain",
    role: "Director",
    phone: "+91 98765 43210",
    availability: "9 AM - 6 PM IST"
  },
  {
    name: "Taruna Jain",
    role: "Director",
    phone: "+91 98765 43211",
    availability: "10 AM - 7 PM IST"
  }
];

interface CallRecipientSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRecipient: (person: ContactPerson) => void;
}

const CallRecipientSelector: React.FC<CallRecipientSelectorProps> = ({
  isOpen,
  onClose,
  onSelectRecipient,
}) => {
  const handleSelectRecipient = (person: ContactPerson) => {
    // Open phone dialer
    window.open(`tel:${person.phone}`, '_self');
    onSelectRecipient(person);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-charcoal flex items-center gap-2">
            <Phone className="h-6 w-6 text-green-500" />
            Schedule a Call
          </DialogTitle>
          <DialogDescription className="text-base">
            Choose who you'd like to speak with for your consultation. We'll connect you directly to discuss your project.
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
                      <User className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal text-lg">{person.name}</h4>
                      <p className="text-sm text-accent font-medium">{person.role}</p>
                      <p className="text-xs text-muted-foreground mt-1">{person.availability}</p>
                      <p className="text-sm font-medium text-charcoal mt-1">{person.phone}</p>
                    </div>
                  </div>
                  <Button
                    className="bg-green-500 hover:bg-green-600 text-white shadow-md hover:shadow-lg transition-all duration-200"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectRecipient(person);
                    }}
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-accent/10 rounded-lg p-4 mt-6">
          <div className="flex items-center gap-2 text-sm text-accent font-medium">
            <Phone className="h-4 w-4" />
            <span>Your call will connect you directly with our expert team</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CallRecipientSelector;




