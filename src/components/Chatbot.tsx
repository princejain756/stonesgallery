import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  Clock,
  CheckCheck,
  Paperclip,
  Smile,
  Phone,
  Mail,
  MapPin,
  Calendar
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  status?: 'sending' | 'sent' | 'delivered';
  type?: 'text' | 'quick_actions' | 'contact_info';
  quickActions?: Array<{
    label: string;
    value: string;
    icon?: React.ReactNode;
  }>;
}

interface ChatbotProps {
  className?: string;
}

const Chatbot: React.FC<ChatbotProps> = ({ className }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Namaste! I'm your AI assistant for Stones Gallery. I can help answer your questions and then connect you directly with our team on WhatsApp for instant communication! 📱",
      sender: 'bot',
      timestamp: new Date(),
      status: 'delivered',
      type: 'text'
    },
    {
      id: '2',
      content: 'Ask me anything or use these quick options:',
      sender: 'bot',
      timestamp: new Date(),
      status: 'delivered',
      type: 'quick_actions',
      quickActions: [
        { label: 'Our Services', value: 'services', icon: <Sparkles className="w-4 h-4" /> },
        { label: 'Custom Orders', value: 'custom', icon: <Calendar className="w-4 h-4" /> },
        { label: 'Pricing Info', value: 'pricing', icon: <Bot className="w-4 h-4" /> },
        { label: 'Contact Us', value: 'contact', icon: <Phone className="w-4 h-4" /> },
        { label: 'WhatsApp Chat', value: 'whatsapp', icon: <MessageCircle className="w-4 h-4" /> }
      ]
    },
    {
      id: '3',
      content: '💡 Pro tip: Send any message and it will open WhatsApp with your question ready to send to our team!',
      sender: 'bot',
      timestamp: new Date(),
      status: 'delivered',
      type: 'text'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase();
    let response: Message;

    // Comprehensive response system
    if (lowerMessage.includes('service') || lowerMessage.includes('what do you do')) {
      response = {
        id: Date.now().toString(),
        content: "At Stones Gallery, we specialize in premium marble artistry since 2019. Our services include:\n\n🗿 Religious Statue Manufacturing\n🎨 Custom Marble Sculptures\n🏛️ Decorative Artifacts\n🏛️ Architectural Elements\n\nEach piece is handcrafted with traditional artistry and modern precision.",
        sender: 'bot',
        timestamp: new Date(),
        status: 'delivered',
        type: 'text'
      };
    } else if (lowerMessage.includes('custom') || lowerMessage.includes('order')) {
      response = {
        id: Date.now().toString(),
        content: "We love creating custom pieces! Our process includes:\n\n1. 📝 Initial Consultation\n2. 🎨 Design Development\n3. 🏗️ 3D Modeling & Prototyping\n4. 🪨 Material Selection\n5. 🎯 Handcrafted Production\n6. ✨ Final Finishing\n\nTell me about your vision, and we'll bring it to life in marble.\n\n📞 Ready to start your custom project? Contact us directly:",
        sender: 'bot',
        timestamp: new Date(),
        status: 'delivered',
        type: 'contact_info'
      };
    } else if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('budget')) {
      response = {
        id: Date.now().toString(),
        content: "Our pricing depends on size, complexity, and material. Here's our general range:\n\n🗿 Small Statues: ₹50,000 - ₹2,00,000\n🎨 Medium Sculptures: ₹2,00,000 - ₹10,00,000\n🏛️ Large Installations: ₹10,00,000+\n\nEach quote is personalized. Would you like me to help you get a custom quote?\n\n📞 For accurate pricing, contact us directly:",
        sender: 'bot',
        timestamp: new Date(),
        status: 'delivered',
        type: 'contact_info'
      };
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('email')) {
      response = {
        id: Date.now().toString(),
        content: "Here's how to reach us - feel free to contact us directly:",
        sender: 'bot',
        timestamp: new Date(),
        status: 'delivered',
        type: 'contact_info'
      };
    } else if (lowerMessage.includes('whatsapp')) {
      response = {
        id: Date.now().toString(),
        content: "Perfect! You can WhatsApp us directly for instant communication:\n\n📱 Choose who you'd like to contact:",
        sender: 'bot',
        timestamp: new Date(),
        status: 'delivered',
        type: 'contact_info'
      };
    } else if (lowerMessage.includes('material') || lowerMessage.includes('marble') || lowerMessage.includes('stone')) {
      response = {
        id: Date.now().toString(),
        content: "We work with premium marble varieties:\n\n🏔️ Makrana Marble (Pure White)\n🌅 Pink Marble (Elegant Rose)\n🟤 Brown Marble (Rich Earth Tones)\n⚫ Black Marble (Dramatic Contrast)\n🌿 Green Marble (Unique & Rare)\n\nEach stone is carefully selected for its quality and beauty.",
        sender: 'bot',
        timestamp: new Date(),
        status: 'delivered',
        type: 'text'
      };
    } else if (lowerMessage.includes('time') || lowerMessage.includes('delivery') || lowerMessage.includes('how long')) {
      response = {
        id: Date.now().toString(),
        content: "Our typical timelines:\n\n⏱️ Small Projects: 4-8 weeks\n🕐 Medium Projects: 8-16 weeks\n⏳ Large Installations: 16-32 weeks\n\nWe provide regular updates and photos throughout the process. Rush orders may be available for an additional fee.",
        sender: 'bot',
        timestamp: new Date(),
        status: 'delivered',
        type: 'text'
      };
    } else {
      response = {
        id: Date.now().toString(),
        content: "I'd be happy to help you with that! Could you please provide more details about what you're looking for? Whether it's custom design, pricing information, or our craftsmanship process, I'm here to assist you.",
        sender: 'bot',
        timestamp: new Date(),
        status: 'delivered',
        type: 'text'
      };
    }

    return response;
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const message = inputValue.trim();

    // Encode the message for WhatsApp URL
    const encodedMessage = encodeURIComponent(`Hi! I visited your website and have a question: ${message}`);

    // Open WhatsApp with pre-written message to Dinesh Jain
    const whatsappUrl = `https://wa.me/919845147895?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');

    // Add user message to chat for reference
    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'user',
      timestamp: new Date(),
      status: 'sent',
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Add redirect confirmation message
    setTimeout(() => {
      const redirectMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "📱 WhatsApp opened with your message! Our team will respond instantly. You can also contact:\n\n👤 **Dinesh Jain:** +91 98451 47895\n👤 **Taruna Jain:** +91 94489 87711",
        sender: 'bot',
        timestamp: new Date(),
        status: 'delivered',
        type: 'text'
      };
      setMessages(prev => [...prev, redirectMessage]);
    }, 1000);
  };

  const handleQuickAction = (action: string) => {
    if (action === 'whatsapp') {
      // Directly open WhatsApp with Dinesh Jain's number
      window.open('https://wa.me/919845147895', '_blank');
      return;
    }

    const quickMessages: Record<string, string> = {
      services: "Tell me more about your services",
      custom: "I'm interested in a custom marble sculpture",
      pricing: "Can you tell me about your pricing?",
      contact: "How can I contact you?"
    };

    setInputValue(quickMessages[action]);
    setTimeout(() => handleSendMessage(), 100);
  };

  const handleOpenChat = () => {
    setIsOpen(true);
    setUnreadCount(0); // Reset unread count when opening chat
    setIsMinimized(false); // Ensure chat is not minimized when opening
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <div className={cn("fixed bottom-6 right-6 z-[9999] cursor-pointer", className)}>
        <div className="relative">
          {/* Invisible larger clickable area */}
          <div
            className="absolute -inset-4 rounded-full"
            onClick={() => {
              if (isOpen) {
                setIsOpen(false);
              } else {
                handleOpenChat();
              }
            }}
            aria-label="Open chat"
          />
          <Button
            onClick={() => {
              if (isOpen) {
                setIsOpen(false);
              } else {
                handleOpenChat();
              }
            }}
            className={cn(
              "h-16 w-16 rounded-full shadow-2xl relative z-10",
              "bg-gradient-to-r from-accent to-deep-gold hover:from-accent/90 hover:to-deep-gold/90",
              "border-2 border-marble-white/20",
              "hover:shadow-elegant"
            )}
            aria-label="Open chat"
          >
            {isOpen ? (
              <X className="h-7 w-7 text-marble-white" />
            ) : (
              <MessageCircle className="h-7 w-7 text-marble-white" />
            )}
          </Button>

          {/* Notification Badge */}
          {unreadCount > 0 && !isOpen && (
            <div className="absolute -top-3 -right-3 bg-destructive text-destructive-foreground rounded-full h-7 w-7 flex items-center justify-center text-sm font-bold z-20">
              {unreadCount > 9 ? '9+' : unreadCount}
            </div>
          )}

          {/* Ring effect */}
          {!isOpen && (
            <div className="absolute inset-0 rounded-full bg-accent/20 z-0" />
          )}
        </div>
      </div>

      {/* Chat Interface */}
      {isOpen && (
        <Card className={cn(
          "fixed bottom-24 right-6 shadow-elegant",
          "bg-card/95 backdrop-blur-xl border-marble-white/20",
          "z-[9999]",
          "flex flex-col overflow-hidden",
          isMinimized ? "w-96 h-14" : "w-96 h-[500px]"
        )}>
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border/50">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="/placeholder.svg" alt="Stones Gallery" />
                  <AvatarFallback className="bg-gradient-to-br from-accent to-deep-gold text-marble-white">
                    <Bot className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-background" />
              </div>
              {!isMinimized && (
                <div>
                  <h3 className="font-semibold text-foreground">Stones Gallery Assistant</h3>
                  <p className="text-xs text-muted-foreground">Online • Typically replies instantly</p>
                </div>
              )}
              {isMinimized && (
                <div>
                  <h3 className="font-semibold text-foreground text-sm">Chat with us...</h3>
                </div>
              )}
            </div>
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="h-8 w-8 p-0 hover:bg-muted"
                title={isMinimized ? "Maximize" : "Minimize"}
              >
                {isMinimized ? (
                  <MessageCircle className="h-4 w-4" />
                ) : (
                  <div className="w-3 h-3 bg-current rounded-full opacity-60" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8 p-0 hover:bg-muted"
                title="Close"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Messages Area & Input Area - Only show when not minimized */}
          {!isMinimized && (
            <>
              {/* Messages Area */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className="space-y-2">
                      <div className={cn(
                        "flex items-start space-x-3",
                        message.sender === 'user' ? "justify-end" : "justify-start"
                      )}>
                        {message.sender === 'bot' && (
                          <Avatar className="h-8 w-8 mt-1">
                            <AvatarFallback className="bg-gradient-to-br from-accent to-deep-gold text-marble-white">
                              <Bot className="h-4 w-4" />
                            </AvatarFallback>
                          </Avatar>
                        )}

                        <div className={cn(
                          "max-w-[80%] px-4 py-3 rounded-2xl",
                          message.sender === 'user'
                            ? "bg-accent text-accent-foreground rounded-br-md"
                            : "bg-muted text-muted-foreground rounded-bl-md"
                        )}>
                          <div className="whitespace-pre-wrap text-sm">
                            {message.content}
                          </div>

                          {message.quickActions && (
                            <div className="mt-3 space-y-2">
                              {message.quickActions.map((action, index) => (
                                <Button
                                  key={index}
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleQuickAction(action.value)}
                                  className="w-full justify-start text-xs h-8"
                                >
                                  {action.icon}
                                  <span className="ml-2">{action.label}</span>
                                </Button>
                              ))}
                            </div>
                          )}

                          {message.type === 'contact_info' && (
                            <div className="mt-3 space-y-3">
                              <div className="flex items-center space-x-2 text-xs">
                                <Mail className="h-3 w-3" />
                                <span>stonesgallery@gmail.com</span>
                              </div>

                              {/* Dinesh Jain Contact */}
                              <div className="bg-accent/10 p-3 rounded-lg border border-accent/20">
                                <div className="font-medium text-sm mb-2">Dinesh Jain (Director)</div>
                                <div className="space-y-2">
                                  <div className="flex items-center space-x-2 text-xs">
                                    <Phone className="h-3 w-3" />
                                    <span>+91 98451 47895</span>
                                  </div>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="w-full text-xs h-7"
                                    onClick={() => window.open('https://wa.me/919845147895', '_blank')}
                                  >
                                    <img
                                      src="/WhatsApp_icon_2.png"
                                      alt="WhatsApp"
                                      className="w-4 h-4 inline mr-2"
                                    />
                                    WhatsApp Dinesh Jain
                                  </Button>
                                </div>
                              </div>

                              {/* Taruna Jain Contact */}
                              <div className="bg-secondary/10 p-3 rounded-lg border border-secondary/20">
                                <div className="font-medium text-sm mb-2">Taruna Jain (Director)</div>
                                <div className="space-y-2">
                                  <div className="flex items-center space-x-2 text-xs">
                                    <Phone className="h-3 w-3" />
                                    <span>+91 94489 87711</span>
                                  </div>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="w-full text-xs h-7"
                                    onClick={() => window.open('https://wa.me/919448987711', '_blank')}
                                  >
                                    <img
                                      src="/WhatsApp_icon_2.png"
                                      alt="WhatsApp"
                                      className="w-4 h-4 inline mr-2"
                                    />
                                    WhatsApp Taruna Jain
                                  </Button>
                                </div>
                              </div>

                              <div className="flex items-center space-x-2 text-xs">
                                <MapPin className="h-3 w-3" />
                                <span>Bangalore, Karnataka</span>
                              </div>
                            </div>
                          )}

                          <div className="flex items-center justify-end mt-2 space-x-1">
                            <span className="text-xs opacity-70">
                              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                            {message.sender === 'user' && (
                              <div className="ml-1">
                                {message.status === 'sending' && <Clock className="h-3 w-3 opacity-50" />}
                                {message.status === 'sent' && <CheckCheck className="h-3 w-3 opacity-70" />}
                                {message.status === 'delivered' && <CheckCheck className="h-3 w-3 text-accent" />}
                              </div>
                            )}
                          </div>
                        </div>

                        {message.sender === 'user' && (
                          <Avatar className="h-8 w-8 mt-1">
                            <AvatarFallback className="bg-primary text-primary-foreground">
                              <User className="h-4 w-4" />
                            </AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex items-start space-x-3">
                      <Avatar className="h-8 w-8 mt-1">
                        <AvatarFallback className="bg-gradient-to-br from-accent to-deep-gold text-marble-white">
                          <Bot className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-muted px-4 py-3 rounded-2xl rounded-bl-md">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-accent rounded-full opacity-60" />
                          <div className="w-2 h-2 bg-accent rounded-full opacity-60" />
                          <div className="w-2 h-2 bg-accent rounded-full opacity-60" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <div ref={messagesEndRef} />
              </ScrollArea>

              {/* Input Area */}
              <div className="p-4 border-t border-border/50">
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <div className="flex-1 relative">
                    <Input
                      ref={inputRef}
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Type your message and click send to open WhatsApp"
                      className="pr-12 h-9 bg-background/50 border-border/50 focus:border-accent"
                    />
                    <Button variant="ghost" size="sm" className="absolute right-1 top-1 h-7 w-7 p-0">
                      <Smile className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim()}
                    size="sm"
                    className="h-9 w-9 p-0 bg-accent hover:bg-accent/90 relative"
                    title="Send message to WhatsApp"
                  >
                    <img
                      src="/src/assets/icons/WhatsApp_icon_2.png"
                      alt="Send to WhatsApp"
                      className="w-5 h-5"
                    />
                  </Button>
                </div>
              </div>
            </>
          )}
        </Card>
      )}
    </>
  );
};

export default Chatbot;
