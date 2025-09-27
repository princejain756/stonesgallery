import Header from "@/components/Header";
import SEO from "@/components/SEO";
import { products } from "@/data/products";
import { Link } from "react-router-dom";
import { useState } from "react";
import WhatsAppRecipientSelector from "@/components/WhatsAppRecipientSelector";

const MarbleTemplesArchitecturalBangalore = () => {
  const architectural = products.filter(p => p.category === 'architectural').slice(0, 8);

  const [waOpen, setWaOpen] = useState(false);
  const inquiryData = {
    serviceName: "Bangalore — Marble Temples & Architectural Elements",
    serviceType: "Quote Request",
    message: `Hello! I’m exploring marble columns/arches/balustrades/fireplace surrounds in Bangalore. Please share specs and pricing.\n\nPage: /bangalore/marble-temples-architectural-elements`,
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Marble Temples & Architectural Elements in Bangalore"
        description="Columns, archways, balustrades, fireplace surrounds and facade cladding — precision‑crafted marble elements for Bangalore homes and temples."
        canonicalPath="/bangalore/marble-temples-architectural-elements"
      />
      <Header />

      <main className="pt-24">
        <section className="py-12 bg-gradient-to-b from-accent/5 to-background">
          <div className="max-w-7xl mx-auto px-6">
            <h1 className="text-4xl md:text-5xl font-bold">Marble Temples & Architectural Elements</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
              We engineer and craft structural and decorative marble elements — columns, capitals, archways, balustrades,
              fireplace surrounds, and facade cladding — combining aesthetic elegance with precision and strength.
            </p>
            <div className="mt-4 space-x-4">
              <Link to="/services/architectural-elements" className="text-accent underline">Architectural Elements Service</Link>
              <Link to="/gallery" className="text-accent underline">Explore Gallery</Link>
            </div>
          </div>
        </section>

        <section className="py-10">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl font-bold">Featured Architectural Works</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
              {architectural.map((p) => (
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
              <h2>Engineering, Aesthetics, and Longevity</h2>
              <p>
                Architectural elements are engineered for load, stability, and climate tolerance. We collaborate with
                architects and contractors for on‑site feasibility, anchoring methods, and expansion joints, ensuring a
                precise and durable installation.
              </p>
              <h3>Applications</h3>
              <ul>
                <li>Porticos, verandas, and interior columns</li>
                <li>Entrance archways and interior feature arches</li>
                <li>Balustrades and railings for stairs and balconies</li>
                <li>Fireplace surrounds and bespoke mantels</li>
                <li>Large‑format facade cladding for residences and commercial spaces</li>
              </ul>
              <h3>Project Delivery</h3>
              <p>
                From templating to installation guidance, we support every stage. Our packing is designed for long‑distance
                transport with protection against impact and moisture. Post‑installation care plans are available.
              </p>
              <h3>Specs & Coordination</h3>
              <p>
                We can share typical section drawings, joint details, and recommended fixing systems. Coordination with
                structural consultants ensures safe loading and clearances for movement and thermal expansion.
              </p>
              <h3>Finish Options</h3>
              <p>
                Honed and polished are most common; sandblasted or brushed textures can be used for exterior grip. Edge
                profiles are customized for classical or contemporary language across the project.
              </p>
              <h3>Installation Checklist</h3>
              <ul>
                <li>Site measurements and tolerance review</li>
                <li>Fixing details and structural approvals</li>
                <li>Sequencing for safe handling and lifts</li>
                <li>Post‑installation sealing and maintenance plan</li>
              </ul>
              <h3>Featured Architectural Products (Direct Links)</h3>
              <ul>
                {products.filter(p => p.category === 'architectural').slice(0, 8).map(p => (
                  <li key={p.slug}><Link to={`/product/${p.slug}`}>{p.name}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        {/* Contact / Quote */}
        <section className="py-12">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-2xl font-bold">Request Specifications & Quote</h2>
            <p className="text-muted-foreground mt-2">Tell us your application (columns/arches/balustrades/fireplace) and dimensions. We’ll respond on WhatsApp.</p>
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

export default MarbleTemplesArchitecturalBangalore;
