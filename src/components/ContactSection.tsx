import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useState } from "react";
import TurnstileWidget from "@/components/TurnstileWidget";
import WhatsAppContactCard from "@/components/WhatsAppContactCard";
import WhatsAppRecipientSelector from "@/components/WhatsAppRecipientSelector";

const ContactSection = () => {
  const schema = z.object({
    name: z.string().min(2, "Please enter your full name"),
    email: z.string().email("Please enter a valid email"),
    phone: z.string().optional(),
    company: z.string().optional(),
    projectType: z.string().optional(),
    message: z.string().min(20, "Please provide at least 20 characters"),
    hp: z.string().optional(), // honeypot
    turnstile: z.string().optional(),
  });

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<FormValues | null>(null);

  const onSubmit = async (values: FormValues) => {
    // honeypot check
    if (values.hp) {
      toast.success("Message received.");
      reset();
      return;
    }

    // Store form data and show recipient selection modal
    setFormData(values);
    setIsModalOpen(true);
  };

  const handleRecipientSelect = (person: any) => {
    // Optional: Send to backend for record keeping
    const sendToBackend = async () => {
      try {
        const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;
        if (endpoint && formData) {
          await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...formData,
              recipient: person.name,
              sentViaWhatsApp: true
            }),
          });
        }
      } catch (err) {
        console.error("Failed to send to backend:", err);
        // Don't show error to user as WhatsApp redirect is more important
      }
    };

    sendToBackend();

    // Reset form and close modal
    reset();
    setFormData(null);
    setIsModalOpen(false);

    // Show success message
    toast.success(`Message sent to ${person.name} via WhatsApp!`);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setFormData(null);
  };

  return (
    <section id="contact" className="py-20 bg-background" aria-labelledby="contact-heading">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 id="contact-heading" className="text-4xl md:text-5xl font-bold mb-6 text-charcoal">
            Get In <span className="text-accent">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to bring your vision to life? Contact us for custom quotes, consultations, 
            or to learn more about our exquisite marble craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-charcoal">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-charcoal mb-1">Email</h4>
                  <p className="text-muted-foreground">stonesgallery@gmail.com</p>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-1">Phone Numbers</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Dinesh Kumar Jain</span>
                      <span className="text-sm font-medium text-charcoal">+91 98765 43210</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Taruna Jain</span>
                      <span className="text-sm font-medium text-charcoal">+91 98765 43211</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-1">Business Type</h4>
                  <p className="text-muted-foreground">Limited Liability Partnership (LLP)</p>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-1">GST Status</h4>
                  <p className="text-muted-foreground">Registered & Active</p>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-1">Location</h4>
                  <p className="text-muted-foreground">Bangalore, Karnataka</p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-shadow bg-accent/10">
              <CardContent className="p-6">
                <h4 className="font-bold text-charcoal mb-3">Why Choose Stones Gallery?</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                    <span>6+ years of craftsmanship excellence</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                    <span>GST registered & compliant</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                    <span>Custom design capabilities</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                    <span>Premium marble materials</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* WhatsApp Contact Card */}
            <WhatsAppContactCard />
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-2xl text-charcoal">Request a Custom Quote</CardTitle>
                <p className="text-muted-foreground">
                  Tell us about your project and we'll provide a detailed quote within 24 hours.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <form noValidate aria-describedby="contact-helptext" onSubmit={handleSubmit(onSubmit)}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input id="name" placeholder="Your full name" aria-required="true" autoComplete="name" {...register("name")} />
                      {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input id="email" type="email" placeholder="your.email@example.com" aria-required="true" autoComplete="email" {...register("email")} />
                      {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" placeholder="+91 XXXXX XXXXX" autoComplete="tel" {...register("phone")} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company/Organization</Label>
                      <Input id="company" placeholder="Your company name" autoComplete="organization" {...register("company")} />
                    </div>
                  </div>

                  <div className="space-y-2 mt-4">
                    <Label htmlFor="project-type">Project Type</Label>
                    <select 
                      id="project-type"
                      className="w-full p-3 border border-border rounded-md bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      defaultValue=""
                      {...register("projectType")}
                    >
                      <option value="" disabled>Select project type</option>
                      <option value="religious-statue">Religious Statue</option>
                      <option value="decorative-artifact">Decorative Artifact</option>
                      <option value="custom-sculpture">Custom Sculpture</option>
                      <option value="architectural-element">Architectural Element</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2 mt-4">
                    <Label htmlFor="message">Project Details *</Label>
                    <Textarea 
                      id="message"
                      placeholder="Please describe your project requirements, dimensions, budget range, and timeline..."
                      className="min-h-32"
                      aria-required="true"
                      {...register("message")}
                    />
                    {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
                  </div>

                  {/* Honeypot field */}
                  <div style={{ position: "absolute", left: "-9999px" }} aria-hidden>
                    <label htmlFor="hp">Do not fill this field</label>
                    <input id="hp" type="text" tabIndex={-1} autoComplete="off" {...register("hp")} />
                  </div>

                  {/* Optional Turnstile */}
                  <TurnstileWidget onVerify={(token) => setValue("turnstile", token)} />

                  <Button 
                    variant="hero" 
                    size="lg" 
                    className="w-full mt-6 bg-gradient-to-r from-accent to-gold hover:from-gold hover:to-accent text-white border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none" 
                    type="submit" 
                    disabled={isSubmitting}
                  >
                    <span className="mr-2 group-hover:rotate-12 transition-transform duration-300">📧</span>
                    {isSubmitting ? "Sending..." : "Send Quote Request"}
                    <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </Button>

                  <p id="contact-helptext" className="text-sm text-muted-foreground text-center mt-3">
                    We'll respond within 24 hours with a detailed quote and project timeline.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* WhatsApp Recipient Selector Modal */}
      {formData && (
        <WhatsAppRecipientSelector
          isOpen={isModalOpen}
          onClose={handleModalClose}
          onSelectRecipient={handleRecipientSelect}
          formData={formData}
        />
      )}
    </section>
  );
};

export default ContactSection;
