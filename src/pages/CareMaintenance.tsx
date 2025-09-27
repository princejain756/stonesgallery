import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowRight, Droplets, Shield, Sparkles, Wrench } from "lucide-react";
import SEO from "@/components/SEO";

const CareMaintenance = () => {
  const maintenanceSchedule = [
    {
      frequency: "Daily",
      icon: "📅",
      tasks: [
        "Wipe up spills immediately",
        "Light dusting with soft cloth",
        "Remove dust and debris",
        "Visual inspection for damage"
      ],
      products: ["Microfiber cloth", "Distilled water"]
    },
    {
      frequency: "Weekly",
      icon: "📆",
      tasks: [
        "Deep cleaning with pH-neutral cleaner",
        "Check for new scratches or stains",
        "Clean hard-to-reach areas",
        "Inspect sealant condition"
      ],
      products: ["pH-neutral cleaner", "Soft brush", "Microfiber cloth"]
    },
    {
      frequency: "Monthly",
      icon: "🏠",
      tasks: [
        "Apply sealant if needed",
        "Deep clean grout lines",
        "Check for etching",
        "Professional cleaning consideration"
      ],
      products: ["Marble sealant", "Grout cleaner", "Professional supplies"]
    },
    {
      frequency: "Annually",
      icon: "📊",
      tasks: [
        "Professional deep cleaning",
        "Complete resealing",
        "Damage assessment and repair",
        "Condition evaluation"
      ],
      products: ["Professional equipment", "Specialized cleaners", "Repair materials"]
    }
  ];

  const stainRemoval = [
    {
      stain: "Organic Stains (coffee, tea, wine)",
      method: "Hydrogen peroxide (3%) + baking soda paste",
      prevention: "Immediate cleanup, use coasters",
      icon: "☕"
    },
    {
      stain: "Oil-Based Stains",
      method: "Poultice with talcum powder or baking soda",
      prevention: "Use cutting boards, wipe immediately",
      icon: "🛢️"
    },
    {
      stain: "Ink Stains",
      method: "Specialized ink removers or professional help",
      prevention: "Keep writing instruments away",
      icon: "🖊️"
    },
    {
      stain: "Rust Stains",
      method: "Rust remover poultice",
      prevention: "Keep metal objects off surface",
      icon: "🏗️"
    }
  ];

  const applicationCare = [
    {
      application: "Kitchen Countertops",
      challenges: ["Frequent spills", "Acidic foods", "Hot pots", "Heavy use"],
      solutions: ["Use cutting boards", "Coasters for hot items", "Immediate cleanup", "Regular sealing"]
    },
    {
      application: "Bathroom Vanities",
      challenges: ["Moisture", "Soap buildup", "Hair products", "Humidity"],
      solutions: ["Wipe dry after use", "Use marble-safe cleaners", "Ventilation", "Regular cleaning"]
    },
    {
      application: "Flooring",
      challenges: ["Foot traffic", "Sand/dirt", "Pets", "High heels"],
      solutions: ["Regular sweeping", "Door mats", "Pet hair removal", "Felt pads on furniture"]
    },
    {
      application: "Fireplace Surrounds",
      challenges: ["Heat exposure", "Ash particles", "Smoke residue", "Thermal shock"],
      solutions: ["Heat-resistant sealant", "Regular dusting", "Professional cleaning", "Temperature control"]
    }
  ];

  const professionalServices = [
    {
      service: "Deep Cleaning",
      description: "Professional-grade cleaning using specialized equipment and solutions",
      frequency: "Every 6-12 months",
      cost: "₹3,000 - ₹8,000"
    },
    {
      service: "Sealing",
      description: "Application of protective sealant to prevent staining and etching",
      frequency: "Annually",
      cost: "₹2,000 - ₹5,000"
    },
    {
      service: "Polishing",
      description: "Restoration of shine and removal of minor scratches",
      frequency: "Every 1-2 years",
      cost: "₹4,000 - ₹12,000"
    },
    {
      service: "Repair Services",
      description: "Fixing chips, cracks, and deep scratches",
      frequency: "As needed",
      cost: "₹1,000 - ₹15,000+"
    }
  ];

  const seasonalCare = [
    {
      season: "Summer",
      concerns: ["High temperatures", "Increased humidity", "More usage", "UV exposure"],
      tips: ["Extra cleaning frequency", "UV protection", "Humidity control", "Regular inspection"]
    },
    {
      season: "Monsoon",
      concerns: ["Excess moisture", "Mold growth", "Water stains", "Diluted cleaners"],
      tips: ["Enhanced ventilation", "Quick spill cleanup", "Mold prevention", "Water-resistant measures"]
    },
    {
      season: "Winter",
      concerns: ["Dry air", "Static electricity", "Heating systems", "Cold surfaces"],
      tips: ["Humidity maintenance", "Gentle heating", "Static control", "Surface protection"]
    },
    {
      season: "Festive Seasons",
      concerns: ["Increased traffic", "Food spills", "Decorative items", "Heavy cleaning"],
      tips: ["Protective coverings", "Frequent cleaning", "Secure decorations", "Post-event deep clean"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Marble Care & Maintenance — Cleaning, Sealing and Protection"
        description="Learn how to clean marble, prevent stains, seal surfaces and maintain your marble statues, countertops and floors for decades."
        canonicalPath="/care-maintenance"
      />
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-accent/10 via-background to-primary/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-charcoal">
              Care & <span className="text-accent">Maintenance</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Preserve the beauty and value of your marble investment with our comprehensive
              care and maintenance guide. Proper care ensures longevity and lasting elegance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Droplets className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">25+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Shield className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">100%</div>
              <div className="text-sm text-muted-foreground">Satisfaction</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Sparkles className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">500+</div>
              <div className="text-sm text-muted-foreground">Restorations</div>
            </Card>
            <Card className="text-center p-6 bg-white/50 backdrop-blur-sm">
              <Wrench className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-charcoal mb-1">24/7</div>
              <div className="text-sm text-muted-foreground">Support</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Maintenance Schedule */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Maintenance <span className="text-accent">Schedule</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Follow our proven maintenance schedule to keep your marble beautiful and protected.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {maintenanceSchedule.map((schedule, index) => (
              <Card key={index} className="text-center p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <div className="text-4xl mb-4">{schedule.icon}</div>
                  <h3 className="text-2xl font-bold text-charcoal mb-4">{schedule.frequency}</h3>

                  <div className="mb-4">
                    <h4 className="font-semibold text-charcoal mb-2">Tasks:</h4>
                    <div className="space-y-2 text-left">
                      {schedule.tasks.map((task, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm">
                          <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-muted-foreground">{task}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-charcoal mb-2">Products:</h4>
                    <div className="flex flex-wrap gap-1">
                      {schedule.products.map((product, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {product}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stain Removal */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Stain <span className="text-accent">Removal Guide</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Learn how to effectively remove different types of stains from your marble surfaces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {stainRemoval.map((stain, index) => (
              <Card key={index} className="p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{stain.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-charcoal mb-3">{stain.stain}</h3>

                      <div className="mb-3">
                        <h4 className="font-semibold text-charcoal mb-1">Method:</h4>
                        <p className="text-muted-foreground text-sm">{stain.method}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-charcoal mb-1">Prevention:</h4>
                        <p className="text-muted-foreground text-sm">{stain.prevention}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application-Specific Care */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Application-Specific <span className="text-accent">Care</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Different marble applications require tailored care approaches for optimal results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {applicationCare.map((app, index) => (
              <Card key={index} className="p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <h3 className="text-2xl font-bold text-charcoal mb-4">{app.application}</h3>

                  <div className="mb-4">
                    <h4 className="font-semibold text-charcoal mb-2">Common Challenges:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {app.challenges.map((challenge, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span className="text-muted-foreground">{challenge}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-charcoal mb-2">Care Solutions:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {app.solutions.map((solution, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-muted-foreground">{solution}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Care */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Seasonal <span className="text-accent">Care Guide</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Adapt your marble care routine to seasonal changes for optimal protection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {seasonalCare.map((season, index) => (
              <Card key={index} className="p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <h3 className="text-2xl font-bold text-charcoal mb-4">{season.season}</h3>

                  <div className="mb-4">
                    <h4 className="font-semibold text-charcoal mb-2">Key Concerns:</h4>
                    <div className="space-y-2">
                      {season.concerns.map((concern, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                          <span className="text-muted-foreground">{concern}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-charcoal mb-2">Care Tips:</h4>
                    <div className="space-y-2">
                      {season.tips.map((tip, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-accent rounded-full"></div>
                          <span className="text-muted-foreground">{tip}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Services */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Professional <span className="text-accent">Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              When DIY care isn't enough, our professional services ensure your marble receives expert attention.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {professionalServices.map((service, index) => (
              <Card key={index} className="p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <h3 className="text-xl font-bold text-charcoal mb-2">{service.service}</h3>
                  <p className="text-muted-foreground mb-3">{service.description}</p>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="font-semibold text-charcoal text-sm">Frequency</h4>
                      <p className="text-accent text-sm">{service.frequency}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal text-sm">Cost Range</h4>
                      <p className="text-accent text-sm">{service.cost}</p>
                    </div>
                  </div>

                  <Button className="w-full" variant="outline">
                    Book Service
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Care */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-charcoal">
              Emergency <span className="text-accent">Care</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Accidents happen. Here's how to handle marble emergencies effectively.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                emergency: "Major Spill or Accident",
                immediate: ["Stop the source", "Contain the spill", "Document damage", "Call professional help"],
                prevention: "Regular inspections and immediate cleanup habits"
              },
              {
                emergency: "Chips or Cracks",
                immediate: ["Clean the area", "Assess damage severity", "Prevent further damage", "Professional repair"],
                prevention: "Use protective pads and avoid heavy impacts"
              },
              {
                emergency: "Severe Staining",
                immediate: ["Blot (don't rub)", "Identify stain type", "Apply appropriate remover", "Professional cleaning if needed"],
                prevention: "Regular sealing and immediate spill cleanup"
              }
            ].map((emergency, index) => (
              <Card key={index} className="p-6 bg-white/50 backdrop-blur-sm">
                <CardContent>
                  <h3 className="text-xl font-bold text-charcoal mb-4">{emergency.emergency}</h3>

                  <div className="mb-4">
                    <h4 className="font-semibold text-charcoal mb-2">Immediate Actions:</h4>
                    <div className="space-y-2">
                      {emergency.immediate.map((action, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span className="text-muted-foreground">{action}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-charcoal mb-2">Prevention:</h4>
                    <p className="text-muted-foreground text-sm">{emergency.prevention}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-charcoal text-marble-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Protect Your <span className="text-accent">Marble Investment</span>
          </h2>
          <p className="text-xl text-marble-white/70 mb-8">
            Schedule professional care or get personalized maintenance advice for your marble surfaces.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/#contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Schedule Service
              </Button>
            </Link>
            <Link to="/marble-guide">
              <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                Marble Selection Guide
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CareMaintenance;
