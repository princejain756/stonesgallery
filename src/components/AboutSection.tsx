import { Card, CardContent } from "@/components/ui/card";
import workshopImage from "@/assets/miraclestonex_images_backup/interior-of-a-store-with-several-chairs-and-tables-the-walls-are-full-of-statues.jpg";
import interiorDesign1 from "@/assets/miraclestonex_images_backup/interior-design-living-room-modern-furniture-19.webp";
import interiorDesign2 from "@/assets/miraclestonex_images_backup/interior-design-living-room-modern-furniture-46.jpg";
import templeImage from "@/assets/miraclestonex_images_backup/beautiful-brown-temple.webp";
import artisansImage from "@/assets/miraclestonex_images_backup/in-the-image-there-is-a-sculpture-of-buddha-head.jpg";
import ProgressiveImg from "@/components/ProgressiveImg";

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
    <section id="about" className="py-20 bg-primary/20" aria-labelledby="about-heading">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 id="about-heading" className="text-4xl md:text-5xl font-bold mb-6 text-charcoal">
              Crafting Divine Beauty in 
              <span className="text-accent"> Marble</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Since 2019, Stones Gallery has been dedicated to creating exquisite marble statues and decorative artifacts. 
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

          {/* Enhanced Image Gallery */}
          <div className="relative">
            {/* Main Image */}
            <div className="marble-texture p-4 rounded-2xl card-shadow mb-6">
              <ProgressiveImg
                src={workshopImage}
                alt="Showroom filled with exquisite marble sculptures and furniture"
                className="h-80 w-full rounded-lg object-cover"
                loading="lazy"
                decoding="async"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>

            {/* Image Collage */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="relative group">
                <ProgressiveImg
                  src={interiorDesign1}
                  alt="Luxurious interior design with marble furniture"
                  className="h-40 w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-2 left-2 text-white text-sm font-semibold">Modern Interiors</div>
                </div>
              </div>

              <div className="relative group">
                <ProgressiveImg
                  src={templeImage}
                  alt="Beautiful temple architecture"
                  className="h-40 w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-2 left-2 text-white text-sm font-semibold">Temple Architecture</div>
                </div>
              </div>

              <div className="relative group">
                <ProgressiveImg
                  src={interiorDesign2}
                  alt="Elegant living room with marble decor"
                  className="h-40 w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-2 left-2 text-white text-sm font-semibold">Luxury Living</div>
                </div>
              </div>

              <div className="relative group">
                <ProgressiveImg
                  src={artisansImage}
                  alt="Detailed Buddha sculpture craftsmanship"
                  className="h-40 w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-2 left-2 text-white text-sm font-semibold">Artisan Craft</div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent rounded-full opacity-20 animate-pulse" aria-hidden="true"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary rounded-full opacity-20 animate-pulse" aria-hidden="true" style={{animationDelay: '1s'}}></div>
            <div className="absolute top-1/2 -right-3 w-16 h-16 bg-gold rounded-full opacity-30 animate-pulse" aria-hidden="true" style={{animationDelay: '2s'}}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
