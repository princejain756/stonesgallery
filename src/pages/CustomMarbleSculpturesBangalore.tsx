import Header from "@/components/Header";
import SEO from "@/components/SEO";
import { products } from "@/data/products";
import { Link } from "react-router-dom";
import { useState } from "react";
import WhatsAppRecipientSelector from "@/components/WhatsAppRecipientSelector";

const CustomMarbleSculpturesBangalore = () => {
  const customs = products.filter(p => p.category === 'custom').slice(0, 8);

  const [waOpen, setWaOpen] = useState(false);
  const inquiryData = {
    serviceName: "Bangalore — Custom Marble Sculptures",
    serviceType: "Quote Request",
    message: `Hello! I’d like to commission a custom marble sculpture in Bangalore. Please advise on process, timeline and pricing.\n\nPage: /bangalore/custom-marble-sculptures`,
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Custom Marble Sculptures in Bangalore — Bespoke Stone Art"
        description="Commission bespoke marble sculptures in Bangalore. 3D design previews, premium marbles, museum‑grade finishes, and professional shipping."
        canonicalPath="/bangalore/custom-marble-sculptures"
      />
      <Header />

      <main className="pt-24">
        <section className="py-12 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-6">
            <h1 className="text-4xl md:text-5xl font-bold">Custom Marble Sculptures — Bangalore</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
              Transform your vision into a lasting marble masterpiece. Our process blends 3D design previews with
              traditional carving to deliver bespoke sculptures for residences, galleries, and public spaces.
            </p>
            <div className="mt-4 space-x-4">
              <Link to="/services/custom-sculptures" className="text-accent underline">Custom Sculptures Service</Link>
              <Link to="/gallery" className="text-accent underline">Explore Gallery</Link>
            </div>
          </div>
        </section>

        <section className="py-10">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl font-bold">Recent Custom Works</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
              {customs.map((p) => (
                <Link key={p.slug} to={`/product/${p.slug}`} className="group">
                  <div className="overflow-hidden rounded-xl border bg-card">
                    <img src={p.images[0]} alt={p.name} className="aspect-[4/3] w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="mt-3 font-medium group-hover:text-accent">{p.name}</div>
                  <div className="text-xs text-muted-foreground">{p.priceLabel || 'Price on Request'}</div>
                </Link>
              ))}
            </div>
            <div className="prose prose-stone dark:prose-invert mt-10 max-w-3xl">
              <h2>Design Collaboration</h2>
              <p>
                Share references, sketches, and dimensions. We develop concepts and 3D models so you can visualize the design
                before carving. Materials are matched to scale, location, and finish preferences.
              </p>
              <h3>Applications</h3>
              <ul>
                <li>Abstract and contemporary art for living spaces and lobbies</li>
                <li>Portrait busts and full‑figure sculptures</li>
                <li>Nature and wildlife pieces, landscape accents, and garden art</li>
                <li>Architectural integrations: facades, panels, balustrades, and feature walls</li>
              </ul>
              <h3>Quality & Logistics</h3>
              <p>
                Every piece undergoes multi‑stage refinement and polishing. We provide professional crating and insured
                shipping to Bangalore and pan‑India. Post‑delivery support is available on request.
              </p>
              <h3>Workflow & Timelines</h3>
              <p>
                Typical projects run 3–8 weeks depending on complexity and size. Milestones include concept approval,
                3D model confirmation, rough carving, fine carving, and finishing. We share photo/video updates throughout.
              </p>
              <h3>Material Library</h3>
              <p>
                Makrana and Italian marbles are popular for their clarity and polish. We can propose alternatives for
                specific looks (e.g., stronger veining, warmer tones), and advise on sealing/maintenance based on usage.
              </p>
              <h3>Commission Checklist</h3>
              <ul>
                <li>References or moodboard (photos/sketches)</li>
                <li>Primary dimensions and placement context</li>
                <li>Preferred marble varieties and finish</li>
                <li>Timeline and budget considerations</li>
              </ul>
              <h3>Popular Custom Pieces (Direct Links)</h3>
              <ul>
                {products.filter(p => p.category === 'custom').slice(0, 8).map(p => (
                  <li key={p.slug}><Link to={`/product/${p.slug}`}>{p.name}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact / Quote */}
        <section className="py-12">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-2xl font-bold">Get a Project Quote</h2>
            <p className="text-muted-foreground mt-2">Share references, dimensions and preferred material. We’ll respond on WhatsApp.</p>
            <button
              onClick={() => setWaOpen(true)}
              className="mt-6 inline-flex items-center justify-center px-6 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-medium shadow-lg"
            >
              💬 Get Quote on WhatsApp
            </button>
          </div>
        </section>
      </main>

      <WhatsAppRecipientSelector
        isOpen={waOpen}
        onClose={() => setWaOpen(false)}
        onSelectRecipient={() => setWaOpen(false)}
        inquiryData={inquiryData}
      />
    </div>
  );
};

export default CustomMarbleSculpturesBangalore;
