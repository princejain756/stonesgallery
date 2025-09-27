import Header from "@/components/Header";
import SEO from "@/components/SEO";
import { products } from "@/data/products";
import { Link } from "react-router-dom";
import { useState } from "react";
import WhatsAppRecipientSelector from "@/components/WhatsAppRecipientSelector";

const HinduMarbleIdolsBangalore = () => {
  const idols = products.filter(p => p.category === 'religious').slice(0, 8);

  const [waOpen, setWaOpen] = useState(false);
  const inquiryData = {
    serviceName: "Bangalore — Hindu Marble Idols",
    serviceType: "Quote Request",
    message: `Hello! I’m interested in Hindu marble idols in Bangalore (Shiva/Krishna/Ganesha/Durga). Please share options, sizes and pricing.\n\nPage: /bangalore/hindu-marble-idols`,
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Hindu Marble Idols in Bangalore — Shiva, Krishna, Ganesha, Durga"
        description="Authentic Hindu idols in premium marble for Bangalore homes and temples. Custom sizes, sacred iconography, hand‑polished finishes, pan‑India delivery."
        canonicalPath="/bangalore/hindu-marble-idols"
      />
      <Header />

      <main className="pt-24">
        <section className="py-12 bg-gradient-to-b from-accent/5 to-background">
          <div className="max-w-7xl mx-auto px-6">
            <h1 className="text-4xl md:text-5xl font-bold">Hindu Marble Idols in Bangalore</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
              We craft traditional Hindu deity idols — Lord Shiva, Lord Krishna, Lord Ganesha, Maa Durga, and more — with
              authentic iconography and premium marble. Ideal for home temples, shrines, and community sanctums across Bengaluru.
            </p>
            <div className="mt-4 space-x-4">
              <Link to="/services/religious-statues" className="text-accent underline">Religious Statue Manufacturing</Link>
              <Link to="/gallery" className="text-accent underline">View Gallery</Link>
            </div>
          </div>
        </section>

        <section className="py-10">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl font-bold">Popular Idols</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
              {idols.map((p) => (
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
              <h2>Craftsmanship That Honors Tradition</h2>
              <p>
                From serene expressions to symbolic ornaments, each idol is hand‑carved by master craftsmen. We work closely
                with families and priests to ensure every detail aligns with sacred tradition, resulting in a piece that inspires
                devotion and elevates your pooja space.
              </p>
              <h3>Custom Sizes and Finishes</h3>
              <p>
                Choose from 18–72 inch heights (and larger), with natural, honed, high‑gloss or antique wash finishes. We
                also craft matching pedestals and back panels to complete your home temple.
              </p>
              <h3>Care & Longevity</h3>
              <p>
                With pH‑neutral cleaning and periodic sealing, your idol will retain its sheen for decades. Learn more in our
                <Link to="/care-maintenance"> marble care guide</Link>.
              </p>
              <h3>Deity‑Specific Guidance</h3>
              <p>
                Shiva iconography emphasizes meditative balance and trishul detail; Krishna balances grace with musical poise;
                Ganesha’s form prioritizes benevolent proportions and smooth contours; Durga’s energy is captured through dynamic
                stance and ornamentation. We accommodate regional preferences and family traditions.
              </p>
              <h3>Placement & Pedestals</h3>
              <p>
                For home temples, we suggest pedestal heights that maintain comfortable sight lines while standing or seated.
                Marble or wood pedestals can be finished to complement your interior palette and lighting conditions.
              </p>
              <h3>Frequently Ordered Sizes</h3>
              <ul>
                <li>Home shrines: 18–30 in with compact pedestals</li>
                <li>Foyers/pooja rooms: 36–48 in with decorative bases</li>
                <li>Temple/community halls: 60 in and above with engineered plinths</li>
              </ul>
              <h3>Finish Options</h3>
              <p>
                Natural white, honed, high‑gloss, and antique wash finishes are available. Gold accents can be applied on crowns
                and jewelry lines per tradition.
              </p>
              <h3>Popular Idols (Direct Links)</h3>
              <ul>
                {products.filter(p => p.category === 'religious').slice(0, 8).map(p => (
                  <li key={p.slug}><Link to={`/product/${p.slug}`}>{p.name}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact / Quote */}
        <section className="py-12">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-2xl font-bold">Get a Quick Quote</h2>
            <p className="text-muted-foreground mt-2">Tell us your deity, height and preferred finish. We’ll reply on WhatsApp.</p>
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

export default HinduMarbleIdolsBangalore;
