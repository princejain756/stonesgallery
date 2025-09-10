import { Card, CardContent } from "@/components/ui/card";
import workshopImage from "@/assets/workshop.jpg";

const AboutSection = () => {
  const features = [
    {
      title: "Traditional Craftsmanship",
      description: "Time-honored techniques passed down through generations",
      icon: "🎨"
    },
    {
      title: "Premium Materials", 
      description: "Finest quality marble sourced from trusted quarries",
      icon: "💎"
    },
    {
      title: "Custom Designs",
      description: "Bespoke sculptures tailored to your vision",
      icon: "✨"
    },
    {
      title: "Expert Artisans",
      description: "Skilled craftsmen with years of experience",
      icon: "👨‍🎨"
    }
  ];

  return (
    <section className="py-20 bg-primary/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-charcoal">
              Crafting Divine Beauty in 
              <span className="text-accent"> Marble</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Since 2019, Dish Impex LLP has been dedicated to creating exquisite marble statues and decorative artifacts. 
              Based in Bangalore, Karnataka, we combine traditional Indian craftsmanship with modern precision to bring 
              divine beauty to life in marble.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <Card key={index} className="border-none bg-card/50 hover:bg-card transition-colors">
                  <CardContent className="p-6">
                    <div className="text-3xl mb-3">{feature.icon}</div>
                    <h3 className="text-lg font-bold mb-2 text-charcoal">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-charcoal">Founded:</span>
                <span>2019</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-charcoal">Directors:</span>
                <span>Dinesh Kumar Jain & Taruna Jain</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-charcoal">Location:</span>
                <span>Bangalore, Karnataka</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="marble-texture p-4 rounded-2xl card-shadow">
              <img 
                src={workshopImage} 
                alt="Marble craftsmanship workshop"
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent rounded-full opacity-20"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary rounded-full opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;