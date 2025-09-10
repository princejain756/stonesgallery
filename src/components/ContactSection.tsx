import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const ContactSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-charcoal">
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
                  <p className="text-muted-foreground">dishimpex@gmail.com</p>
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
                <h4 className="font-bold text-charcoal mb-3">Why Choose Dish Impex?</h4>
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input id="name" placeholder="Your full name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" placeholder="your.email@example.com" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company/Organization</Label>
                    <Input id="company" placeholder="Your company name" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="project-type">Project Type</Label>
                  <select 
                    id="project-type" 
                    className="w-full p-3 border border-border rounded-md bg-background"
                  >
                    <option value="">Select project type</option>
                    <option value="religious-statue">Religious Statue</option>
                    <option value="decorative-artifact">Decorative Artifact</option>
                    <option value="custom-sculpture">Custom Sculpture</option>
                    <option value="architectural-element">Architectural Element</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Project Details *</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Please describe your project requirements, dimensions, budget range, and timeline..."
                    className="min-h-32"
                  />
                </div>

                <Button variant="hero" size="lg" className="w-full">
                  Send Quote Request
                </Button>

                <p className="text-sm text-muted-foreground text-center">
                  We'll respond within 24 hours with a detailed quote and project timeline.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;