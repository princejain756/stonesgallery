import Header from "@/components/Header";
import SEO from "@/components/SEO";
import { SITE } from "@/lib/seo";

const Faqs = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="FAQs – Stones Gallery"
        description="Frequently asked questions about our marble statues, sculptures, products, ordering and delivery."
        canonicalPath="/faqs"
        image={`${SITE.url}/placeholder.svg`}
        type="website"
      />
      <Header />
      <main className="pt-28 max-w-5xl mx-auto px-6 pb-24">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8">FAQ'S</h1>
        <div className="space-y-8">
          {[
            ["What materials do you use?", "We primarily craft in premium Makrana marble and source other stones on request."],
            ["Do you make custom sizes?", "Yes. Share reference photos and dimensions, and we’ll provide a tailored quote."],
            ["What is the usual lead time?", "Most custom orders take 2–6 weeks depending on complexity and size."],
            ["Do you ship pan‑India?", "Yes, we deliver safely across India with insured transport."],
            ["How do I maintain marble?", "Wipe with a soft cloth; avoid harsh chemicals. We provide care guidance with every order."],
          ].map(([q,a], i) => (
            <div key={i} className="border-b border-border pb-6">
              <h2 className="text-xl font-semibold mb-2">{q}</h2>
              <p className="text-muted-foreground leading-7">{a}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Faqs;

