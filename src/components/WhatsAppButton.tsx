import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  variant?: "primary" | "secondary" | "outline" | "hero";
  size?: "sm" | "default" | "lg";
  className?: string;
  person?: "dinesh" | "taruna";
  customMessage?: string;
}

const contactDetails = {
  dinesh: {
    name: "Dinesh Kumar Jain",
    phone: "+91 98765 43210",
    whatsappLink: "https://wa.me/919876543210"
  },
  taruna: {
    name: "Taruna Jain",
    phone: "+91 98765 43211",
    whatsappLink: "https://wa.me/919876543211"
  }
};

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  variant = "primary",
  size = "default",
  className = "",
  person = "dinesh",
  customMessage
}) => {
  const contact = contactDetails[person];
  const defaultMessage = `Hello ${contact.name}, I'm interested in your marble craftsmanship services.`;
  const message = customMessage || defaultMessage;
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `${contact.whatsappLink}?text=${encodedMessage}`;

  const handleClick = () => {
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const baseClasses = "group relative overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95";

  const variantClasses = {
    primary: "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg hover:shadow-green-500/25 transform hover:scale-105",
    secondary: "bg-gradient-to-r from-accent to-gold hover:from-gold hover:to-accent text-white shadow-md hover:shadow-accent/25 transform hover:scale-105",
    outline: "border-2 border-green-500 text-green-600 hover:bg-green-500 hover:text-white transform hover:scale-105",
    hero: "bg-gradient-to-r from-green-500 via-accent to-gold hover:from-gold hover:via-green-500 hover:to-accent text-white shadow-xl hover:shadow-2xl transform hover:scale-105"
  };

  return (
    <Button
      variant={variant === "hero" ? "default" : variant}
      size={size}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onClick={handleClick}
      aria-label={`Contact ${contact.name} on WhatsApp`}
    >
      {/* Animated background for primary and hero variants */}
      {(variant === "primary" || variant === "hero") && (
        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}

      {/* Content */}
      <div className="relative z-10 flex items-center gap-2">
        <div className="flex-shrink-0">
          <img
            src="/WhatsApp_icon_2.png"
            alt="WhatsApp"
            className="h-5 w-5 filter brightness-0 invert"
          />
        </div>
        <span className="font-medium">
          {person === "dinesh" ? "Chat with Dinesh" : "Chat with Taruna"}
        </span>
        <MessageCircle className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
      </div>

      {/* Subtle glow effect */}
      <div className="absolute inset-0 rounded-md bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </Button>
  );
};

export default WhatsAppButton;
