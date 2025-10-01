import { useEffect, useMemo, useState } from "react";
import ProgressiveImg from "@/components/ProgressiveImg";

// A lightweight hero carousel to mimic the referenced site's big banner
const HeroCarousel = () => {
  const slides = useMemo(
    () => [
      {
        src: new URL("../assets/miraclestonex_images_backup/interior-design-living-room-modern-furniture-53.jpg", import.meta.url).href,
        alt: "Elegant marble interior with sunrise lighting",
      },
      {
        src: new URL("../assets/miraclestonex_images_backup/interior-design-living-room-modern-furniture-46.jpg", import.meta.url).href,
        alt: "Luxurious kitchen with marble countertop",
      },
      {
        src: new URL("../assets/miraclestonex_images_backup/beautiful-fountain-in-park.png", import.meta.url).href,
        alt: "Grand marble fountain in garden",
      },
      {
        src: new URL("../assets/miraclestonex_images_backup/interior-design-living-room-modern-furniture-is-the-descriptive-filename.jpg", import.meta.url).href,
        alt: "Premium living room with marble floor",
      },
    ],
    []
  );

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(iv);
  }, [slides.length]);

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <section id="home" aria-label="Hero Carousel" className="relative mt-[120px]">{/* offset for fixed header + topbar */}
      <div className="relative w-full h-[60vh] md:h-[75vh] overflow-hidden bg-black">
        {slides.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}
          >
            <ProgressiveImg
              src={s.src}
              alt={s.alt}
              className="w-full h-full object-cover"
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </div>
        ))}

        {/* Arrows */}
        <button
          aria-label="Previous slide"
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-charcoal rounded-full w-10 h-10 grid place-items-center shadow"
        >
          ‹
        </button>
        <button
          aria-label="Next slide"
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-charcoal rounded-full w-10 h-10 grid place-items-center shadow"
        >
          ›
        </button>
      </div>
    </section>
  );
};

export default HeroCarousel;
