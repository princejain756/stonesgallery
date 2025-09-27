const testimonials = [
  {
    quote:
      "The attention to detail is breathtaking. Our Radha-Krishna idol transformed our pooja room.",
    name: "Anita Sharma",
    role: "Homeowner, Bangalore",
    rating: 5,
  },
  {
    quote:
      "On time, professional and the craftsmanship speaks for itself. We’ve ordered twice already.",
    name: "Ravi Menon",
    role: "Interior Designer",
    rating: 5,
  },
  {
    quote:
      "Stones Gallery guided us from concept to delivery. The Shiva statue is divine.",
    name: "Priya & Karan",
    role: "Temple Committee",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="py-24 bg-gradient-to-b from-background to-primary/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-6 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-accent rounded-full motion-safe:animate-pulse" />
            <span className="text-accent font-medium">What Clients Say</span>
          </div>
          <h2 id="testimonials-heading" className="text-4xl md:text-5xl font-bold">
            Loved by Devotees & Designers
          </h2>
          <p className="text-muted-foreground mt-4 max-w-3xl mx-auto">
            Real stories from customers who brought their vision to life with marble.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <article key={i} className="glass-effect p-6 rounded-2xl card-shadow">
              <div className="flex gap-1 mb-4" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, idx) => (
                  <span key={idx} aria-hidden>⭐</span>
                ))}
              </div>
              <blockquote className="text-charcoal/90 leading-relaxed">“{t.quote}”</blockquote>
              <footer className="mt-6 text-sm text-muted-foreground">
                <div className="font-semibold text-charcoal">{t.name}</div>
                <div>{t.role}</div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

