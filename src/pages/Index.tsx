import Header from "@/components/Header";
import Chatbot from "@/components/Chatbot";
import WhatsAppCTA from "@/components/WhatsAppCTA";
 
import logo from "@/assets/logo.png";
import SEO from "@/components/SEO";
import { SITE } from "@/lib/seo";
import HeroCarousel from "@/components/HeroCarousel";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <SEO
        title="Premium Marble Statues, Sculptures & Artifacts in Bangalore"
        description="Buy handcrafted marble statues, Hindu idols, custom sculptures, decorative artifacts and architectural elements in Bangalore. Premium craftsmanship and pan‑India delivery."
        canonicalPath="/"
        image={`${SITE.url}/placeholder.svg`}
        type="website"
      />
      <Header />
      <HeroCarousel />

      {/* Home content mimicking the referenced layout */}
      <main id="main-content" className="">
        {/* ABOUT US */}
        <section id="about" className="bg-white">
          <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-red-600 mb-6">ABOUT US</h2>
              <div className="space-y-5 text-lg leading-8 text-zinc-700">
                <p>
                  Stones Gallery is your premier destination for high‑quality gangsaw granite slabs, marble and export services. 
                  Specializing in Indian and exotic stone as well as quartzite and marble, we have built a strong reputation for 
                  excellence and reliability among our clients.
                </p>
                <p>
                  Our commitment is to provide superior customer service and a diverse selection of top‑grade gangsaw granites and 
                  marble slabs. Our experienced team offers specialized solutions tailored to meet the unique needs of every project, 
                  ensuring satisfaction from conception to completion.
                </p>
              </div>
              <a href="#products" className="inline-block mt-8 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded">Read More</a>
            </div>
            <div className="w-full">
              <div className="aspect-video w-full rounded shadow-xl overflow-hidden">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/o6v71xuYEdo"
                  title="Full Process Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCTS headline + two images */}
        <section id="products" className="bg-zinc-50">
          <div className="max-w-7xl mx-auto px-6 pt-10">
            <div className="grid grid-cols-1 md:grid-cols-[1fr,2fr] gap-10 items-start">
              <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight text-red-600">PRODUCTS</h2>
              <p className="text-xl text-zinc-700">
                Discover exquisite granites and marbles crafted with precision and passion at Stones Gallery. Explore our diverse
                range of premium products tailored to elevate your spaces with timeless elegance.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 pb-16">
              <img className="w-full h-[360px] object-cover rounded" src={new URL("../assets/miraclestonex_images_backup/interior-design-living-room-modern-furniture-46.jpg", import.meta.url).href} alt="Kitchen marble top" />
              <img className="w-full h-[360px] object-cover rounded" src={new URL("../assets/miraclestonex_images_backup/interior-design-living-room-modern-furniture-is-the-descriptive-filename.jpg", import.meta.url).href} alt="Living space marble floor" />
            </div>
          </div>
        </section>

        {/* OUR PRESENCE */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-6 py-20">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-red-600 mb-6">OUR PRESENCE</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-lg text-zinc-700 leading-8">
                  Discover Stones Gallery's robust presence in the stone industry across key Indian states. With strategic locations,
                  we deliver quality and reliability in every stone we produce and export worldwide.
                </p>
                <h3 className="mt-8 text-2xl font-bold">NORTH INDIA</h3>
                <div className="mt-2 text-zinc-700">
                  <p>Stones Gallery Pvt Ltd, Rajasthan</p>
                  <p>Jaipur – Kishangarh – Ajmer National Highway</p>
                  <p>Jaipur, Rajasthan, India</p>
                  <p>+91 98765 43210</p>
                </div>
              </div>
              <div>
                <img className="w-full rounded shadow" src={new URL("../assets/miraclestonex_images_backup/interior-design-living-room-modern-furniture-52.jpg", import.meta.url).href} alt="Factory / facility" />
              </div>
            </div>
          </div>
        </section>

        {/* TRENDING PRODUCTS (dark strip with 4 images) */}
        <section className="bg-zinc-900">
          <div className="max-w-7xl mx-auto px-6 py-16">
            <h2 className="text-5xl font-extrabold tracking-tight text-red-500 mb-10">TRENDING PRODUCTS</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {["buddha 2.jpg","interior-design-living-room-modern-furniture-23.webp","beautiful-marble-vase.webp","black-marble-washbasin.webp"].map((f,i)=> (
                <img key={i} className="w-full aspect-square object-cover rounded" src={new URL(`../assets/miraclestonex_images_backup/${f}`, import.meta.url).href} alt="Trending product" />
              ))}
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-red-600 mb-6">MEET OUR TEAM</h2>
              <h3 className="text-3xl font-bold text-zinc-900 mb-4">Meet our exceptionally skilled team.</h3>
              <p className="text-lg text-zinc-700 leading-8">
                Behind our success stands a team of visionary leaders whose passion for quality and innovation drives our commitment
                to excellence in stone manufacturing. Get to know the individuals who shape Stones Gallery into a premier provider of
                high‑quality stone products and expert services.
              </p>
              <a href="#contact" className="inline-block mt-8 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded">Read More</a>
            </div>
            <div>
              <img className="w-full rounded shadow" src={new URL("../assets/miraclestonex_images_backup/interior-design-living-room-modern-furniture-19.webp", import.meta.url).href} alt="Our team" />
            </div>
          </div>
        </section>

        {/* OVERVIEW stats */}
        <section className="bg-zinc-50">
          <div className="max-w-7xl mx-auto px-6 py-20">
            <h2 className="text-5xl font-extrabold tracking-tight text-red-600 mb-12">COMPANY OVERVIEW</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                ["2.25 Lakh Sq ft", "Monthly Production"],
                ["82+ Color Variant", "Range of Products"],
                ["30+ Countries", "Export Markets"],
                ["10K+", "Clientele"],
              ].map(([title, subtitle], i) => (
                <div key={i} className="bg-white rounded-lg border border-red-100 shadow-sm p-6">
                  <div className="text-2xl font-extrabold text-zinc-900">{title}</div>
                  <div className="text-zinc-600 mt-1">{subtitle}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="bg-charcoal text-marble-white py-12" role="contentinfo">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center overflow-hidden">
                  <img src={logo} alt="Stones Gallery Logo" className="w-full h-full object-cover" />
                </div>
                <span className="text-xl font-bold">Stones Gallery</span>
              </div>
              <p className="text-marble-white/70 mb-4">
                Premium marble craftsmanship since 2019. Creating divine beauty in stone with traditional artistry and modern precision.
              </p>
              <p className="text-sm text-marble-white/60">
                GST Registered | Active LLP | Bangalore, Karnataka
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Our Services</h3>
              <ul className="space-y-2 text-marble-white/70">
                <li><a href="/services" className="hover:text-accent transition-colors">Our Services</a></li>
                <li><a href="/services/religious-statues" className="hover:text-accent transition-colors">Religious Statue Manufacturing</a></li>
                <li><a href="/services/custom-sculptures" className="hover:text-accent transition-colors">Custom Marble Sculptures</a></li>
                <li><a href="/services/decorative-artifacts" className="hover:text-accent transition-colors">Decorative Artifacts</a></li>
                <li><a href="/services/architectural-elements" className="hover:text-accent transition-colors">Architectural Elements</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Explore</h3>
              <ul className="space-y-2 text-marble-white/70">
                <li><a href="/bangalore/marble-statues" className="hover:text-accent transition-colors">Buy Marble Statues in Bangalore</a></li>
                <li><a href="/blog" className="hover:text-accent transition-colors">Blog & Insights</a></li>
                <li><a href="/marble-guide" className="hover:text-accent transition-colors">Marble Guide</a></li>
                <li><a href="/care-maintenance" className="hover:text-accent transition-colors">Care & Maintenance</a></li>
                <li><a href="/design-inspiration" className="hover:text-accent transition-colors">Design Inspiration</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Contact</h3>
              <div className="space-y-2 text-marble-white/70">
                <p>stonesgallery@gmail.com</p>
                <p>Bangalore, Karnataka</p>
                <p>Directors: Dinesh Kumar Jain & Taruna Jain</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-marble-white/20 mt-8 pt-8 text-center text-marble-white/60">
            <p>&copy; 2025 Stones Gallery. All rights reserved. Crafted with tradition and innovation.</p>
          </div>
        </div>
      </footer>

      {/* World-Class Chatbot */}
      <Chatbot />

      {/* Beautiful WhatsApp CTA */}
      <WhatsAppCTA />
    </div>
  );
};

export default Index;
