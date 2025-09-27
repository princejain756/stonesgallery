import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ModeToggle } from "@/components/ModeToggle";
import logo from "@/assets/logo.png";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle scrolling to hash links when location changes
  useEffect(() => {
    if (location.hash && location.pathname === '/') {
      // Small delay to ensure the page has loaded
      setTimeout(() => {
        const element = document.querySelector(location.hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  // Update active state based on current route
  useEffect(() => {
    const pathname = location.pathname;
    
    // Map routes to navigation IDs
    const routeToId: { [key: string]: string } = {
      '/': 'home',
      '/gallery': 'gallery',
      '/services': 'services',
      '/marble-guide': 'marble-guide',
      '/blog': 'blog',
      '/contact': 'contact'
    };

    // Set active based on current route
    const routeId = routeToId[pathname];
    if (routeId) {
      setActive(routeId);
    }
  }, [location.pathname]);

  // Active section highlighting via IntersectionObserver (only for home page)
  useEffect(() => {
    // Only run intersection observer on home page
    if (location.pathname !== '/') return;

    const ids = ["home", "products", "process", "about", "testimonials", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // choose the most visible section
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { root: null, rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-background/95 backdrop-blur-lg border-b border-border/50 py-2'
        : 'bg-transparent py-3'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between" role="navigation" aria-label="Primary">
          {/* Enhanced Logo */}
          <Link
            to="/"
            aria-label="Go to home"
            className="flex items-center space-x-4 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg p-2 -m-2 transition-all duration-300 hover:bg-accent/5"
            onClick={() => {
              // If we're already on the home page, scroll to top
              if (window.location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 ring-2 ring-accent/20 group-hover:ring-accent/40">
                <img 
                  src={logo} 
                  alt="Stones Gallery Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-gold/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm"></div>
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-accent via-gold to-accent bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300 leading-tight">
                Stones Gallery
              </h1>
              <p className="text-sm text-muted-foreground font-medium tracking-[1.5px] uppercase opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                Premium Marble Artistry
              </p>
            </div>
          </Link>

          {/* Enhanced Navigation */}
          <nav className="hidden md:flex items-center space-x-6" aria-label="Primary">
            {[
              { name: 'Home', href: '/', id: 'home' },
              { name: 'Gallery', href: '/gallery', id: 'gallery' },
              { name: 'Services', href: '/services', id: 'services' },
              { name: 'Marble Guide', href: '/marble-guide', id: 'marble-guide' },
              { name: 'Blog', href: '/blog', id: 'blog' },
              { name: 'Contact', href: '/#contact', id: 'contact' }
            ].map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`relative transition-colors duration-300 font-medium group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded cursor-pointer uppercase tracking-[2px] text-[12px] ${
                  active === item.id ? 'text-accent' : 'text-charcoal hover:text-accent'
                }`}
                aria-current={active === item.id ? 'page' : undefined}
              >
                {item.name}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300 ${
                  active === item.id ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
          </nav>

          {/* Enhanced CTA Section */}
          <div className="flex items-center space-x-2 md:space-x-3">
            <div className="hidden xl:flex items-center space-x-2">
              <div className="text-xs">
                <div className="text-muted-foreground">Contact</div>
                <div className="font-semibold text-accent">stonesgallery@gmail.com</div>
              </div>
            </div>

            <Button
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              variant="hero"
              size="sm"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-accent to-gold hover:from-gold hover:to-accent text-white border-0 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group font-semibold"
              aria-label="Get quote"
            >
              <span className="mr-2 group-hover:rotate-12 transition-transform duration-300">💎</span>
              Get Quote
              <span className="ml-1 group-hover:translate-x-1 transition-transform duration-300">→</span>
            </Button>

            <ModeToggle />

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-charcoal hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
              aria-label="Toggle navigation menu"
              aria-controls="mobile-menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((o) => !o)}
              type="button"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden mt-3 glass-effect rounded-2xl p-4 motion-safe:animate-fade-in">
            <nav className="space-y-3" aria-label="Mobile Primary">
              {[
                { name: 'Home', href: '/', id: 'home' },
                { name: 'Gallery', href: '/gallery', id: 'gallery' },
                { name: 'Services', href: '/services', id: 'services' },
                { name: 'Marble Guide', href: '/marble-guide', id: 'marble-guide' },
                { name: 'Blog', href: '/blog', id: 'blog' },
                { name: 'Contact', href: '/#contact', id: 'contact' }
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block transition-colors duration-300 font-medium py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded uppercase tracking-[2px] text-[12px] ${
                    active === item.id ? 'text-accent' : 'text-charcoal hover:text-accent'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={active === item.id ? 'page' : undefined}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
