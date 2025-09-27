import Header from "@/components/Header";
import SEO from "@/components/SEO";
import { SITE } from "@/lib/seo";
import { products } from "@/data/products";
import { Link } from "react-router-dom";
import { useState } from "react";
import WhatsAppRecipientSelector from "@/components/WhatsAppRecipientSelector";

const BangaloreMarbleStatues = () => {
  const topReligious = products.filter(p => p.category === "religious").slice(0, 4);

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Where can I buy marble statues in Bangalore?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Stones Gallery crafts and delivers premium marble statues across Bangalore. You can explore our Gallery online, discuss your requirements on WhatsApp, and receive pan‑India delivery with professional crating.'
        }
      },
      {
        '@type': 'Question',
        name: 'Do you make custom Hindu idols and home temple statues?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. We specialize in traditional Hindu deity idols (Shiva, Krishna, Ganesha, Durga and more) following authentic iconography. Sizes, finishes, and details are customized to your shrine, home, or temple.'
        }
      },
      {
        '@type': 'Question',
        name: 'What marble varieties do you use for statues?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We primarily use Makrana white, Italian, and other premium marbles selected for clarity, strength, and finish quality. Material is chosen to suit design, scale, and installation context.'
        }
      },
      {
        '@type': 'Question',
        name: 'How long does a custom statue take?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Lead times vary by complexity and size, typically 3–8 weeks. We provide design previews, material confirmation, and schedule updates during crafting and finishing.'
        }
      }
    ]
  };

  const [waOpen, setWaOpen] = useState(false);
  const inquiryData = {
    serviceName: "Bangalore — Marble Statues",
    serviceType: "Quote Request",
    message: `Hello! I’m looking to buy marble statues in Bangalore. Please help with options, sizes and pricing.\n\nPage: ${SITE.url}/bangalore/marble-statues`,
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Buy Marble Statues in Bangalore — Hindu Idols, Custom Sculptures"
        description="Buy handcrafted marble statues in Bangalore. Authentic Hindu deity idols, custom marble sculptures, and premium finishes with pan‑India delivery."
        canonicalPath="/bangalore/marble-statues"
        jsonLd={faqLd}
      />
      <Header />

      <main className="pt-24">
        {/* Hero */}
        <section className="py-12 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-6">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Buy Marble Statues in <span className="text-accent">Bangalore</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
              Discover premium marble craftsmanship for home temples, shrines, and luxury interiors. We design and
              manufacture Hindu idols and bespoke sculptures using hand‑selected marble, blending tradition with modern
              precision and pan‑India delivery support.
            </p>
          </div>
        </section>

        {/* Why Stones Gallery */}
        <section className="py-10">
          <div className="max-w-7xl mx-auto px-6 grid gap-8 md:grid-cols-3">
            {[
              {
                title: 'Authentic Iconography',
                desc: 'Every deity follows traditional proportions and sacred details guided by scriptures and temple practice.',
              },
              {
                title: 'Premium Marble Selection',
                desc: 'Makrana/Italian marbles chosen for clarity, strength, and a luminous hand‑polished finish.',
              },
              {
                title: 'Custom Sizes & Finishes',
                desc: 'From 18–72 inches and beyond, with natural, matte, gloss, or antique wash finishes.',
              },
            ].map((b) => (
              <div key={b.title} className="p-6 rounded-xl border bg-card/50">
                <h3 className="font-semibold mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Top Religious Picks */}
        <section className="py-4">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl font-bold">Featured Hindu Marble Idols</h2>
            <p className="text-muted-foreground mt-2">Popular Bangalore requests crafted in premium Makrana marble</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
              {topReligious.map((p) => (
                <Link key={p.slug} to={`/product/${p.slug}`} className="group">
                  <div className="overflow-hidden rounded-xl border bg-card">
                    <img src={p.images[0]} alt={p.name} className="aspect-[4/3] w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="mt-3 font-medium group-hover:text-accent">{p.name}</div>
                  <div className="text-xs text-muted-foreground">{p.priceLabel || 'Price on Request'}</div>
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <Link to="/services/religious-statues" className="text-accent underline">Explore Religious Statue Manufacturing →</Link>
            </div>
          </div>
        </section>

        {/* Longform Content */}
        <section className="py-10">
          <div className="max-w-3xl mx-auto px-6 prose prose-stone dark:prose-invert">
            <h2>From Concept to Consecration</h2>
            <p>
              Each statue begins with a detailed consultation where we understand deity form, pose, mudras, ornaments,
              sanctum constraints, and placement. Our designers prepare drawings and, when needed, 3D previews to confirm
              proportions before carving. Master sculptors then translate the vision into marble, refining countours and
              expressions through progressive stages of hand carving, shaping, and polishing.
            </p>
            <p>
              For temple projects, we coordinate with architects and priests to ensure authenticity, structural safety,
              and installation readiness. For home shrines, we recommend sizes and bases that harmonize with your pooja
              room while preserving sacred proportion and viewing angles.
            </p>
            <h3>Material Guidance</h3>
            <p>
              We select marble varieties to match the design and environment. Makrana marble offers unmatched purity and
              a luminous finish loved for spiritual icons. Italian and Carrara marbles suit contemporary spaces and large
              statement idols. For outdoor installations, we guide sealing and maintenance schedules to preserve sheen and detail.
            </p>
            <h3>Installation & Care</h3>
            <p>
              We provide robust crating, insurance, and pan‑India delivery. On request, we can support pedestal design,
              alignment, and placement. For care, use pH‑neutral cleaners and avoid acids and abrasives. Refer to our
              <Link to="/care-maintenance"> marble care guide</Link> for complete maintenance best practices.
            </p>
            <h3>Popular Deities We Craft</h3>
            <p>
              Lord Shiva (lingam, seated, Nataraja), Lord Krishna (with flute, Radha‑Krishna), Lord Ganesha (sitting, standing,
              dancing), Maa Durga (Mahishasuramardini, Lalita Tripura Sundari), Lord Vishnu, Lord Hanuman, and many more. Each
              project respects mudras, attributes and traditional ornamentation to maintain spiritual accuracy.
            </p>
            <h3>Choosing the Right Size</h3>
            <p>
              For home shrines, 18–36 in works well; for foyer or sanctum placement, 36–60 in provides presence without overpowering
              the room. Temple installations often exceed 60 in with custom pedestals and architectural frames. We’ll help balance
              proportions with ceiling height, viewing distance and pedestal size.
            </p>
            <h3>Pricing & Quotations</h3>
            <p>
              Prices depend on statue height, marble variety, complexity of adornments, and finishing. After you share references and
              preferred size, we provide an itemized quote that includes carving, finishing, and packing for Bangalore delivery. We can
              also advise on pedestals and temple panels for a complete installation.
            </p>
            <h3>Why Bangalore Clients Choose Us</h3>
            <ul>
              <li>Authentic iconography guided by tradition and scripture</li>
              <li>Premium Makrana/Italian marble with rigorous QC</li>
              <li>3D previews possible for complex commissions</li>
              <li>Insured, professional crating and pan‑India delivery</li>
              <li>After‑care guidance and maintenance support</li>
            </ul>
          </div>
        </section>

        {/* Bangalore Map */}
        <section className="py-10">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold">Serving Bangalore</h2>
              <p className="mt-3 text-muted-foreground">
                We serve all neighborhoods across Bengaluru — Indiranagar, Whitefield, Koramangala, Jayanagar, Yelahanka,
                JP Nagar, HSR Layout, and more — with careful packing and delivery. Reach out via WhatsApp from any product or
                service page for quick assistance and quotes.
              </p>
              <div className="mt-4 space-x-4">
                <Link to="/gallery" className="text-accent underline">Browse Gallery</Link>
                <Link to="/services" className="text-accent underline">View Services</Link>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden border">
              <iframe
                title="Bangalore Map"
                src="https://www.google.com/maps?q=Bengaluru,+Karnataka&output=embed"
                loading="lazy"
                className="w-full h-80"
              />
            </div>
          </div>
        </section>

        {/* FAQs inline */}
        <section className="py-10 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl font-bold">FAQs — Marble Statues in Bangalore</h2>
            <div className="mt-6 grid md:grid-cols-2 gap-6">
              {[
                {
                  q: 'Can you customize height and finish?',
                  a: 'Yes. We routinely craft 18–72 inch idols and offer natural, honed, gloss, or antique wash finishes. Complex crowns and jewelry work are available.',
                },
                {
                  q: 'Do you ship outside Bangalore?',
                  a: 'Yes, we ship across India and internationally with professional crating and insurance.',
                },
                {
                  q: 'How do I start?',
                  a: 'Open any product or service page and use the WhatsApp enquiry button to share references and dimensions. Our team will guide you through options and timelines.',
                },
                {
                  q: 'Do you create home temple back panels and pedestals?',
                  a: 'We can design matching bases, back panels, and decorative frames for home temples and sanctums.',
                },
              ].map((f) => (
                <div key={f.q} className="p-5 rounded-xl border bg-card/50">
                  <div className="font-medium">{f.q}</div>
                  <div className="text-sm text-muted-foreground mt-2">{f.a}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Picks (Internal Links) */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl font-bold">Popular Picks in Bangalore</h2>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-accent">
              {products.filter(p => p.category === 'religious').slice(0, 9).map(p => (
                <li key={p.slug} className="truncate">
                  <Link to={`/product/${p.slug}`} className="hover:underline">{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact / Quote */}
        <section className="py-12">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-2xl font-bold">Get a Quick Quote</h2>
            <p className="text-muted-foreground mt-2">Share your preferred deity, size and finish. Our team will respond on WhatsApp.</p>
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

export default BangaloreMarbleStatues;
