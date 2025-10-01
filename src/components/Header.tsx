import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ModeToggle } from "@/components/ModeToggle";
import logo from "@/assets/logo.png";
import SearchModal from "@/components/SearchModal";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [searchOpen, setSearchOpen] = useState(false);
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
    const routeToId: { [key: string]: string } = {
      '/': 'home',
      '/gallery': 'gallery',
      '/blog': 'blog',
      '/faqs': 'faqs',
    };
    const routeId = routeToId[pathname];
    if (routeId) setActive(routeId);
  }, [location.pathname]);

  // Active section highlighting via IntersectionObserver (only for home page)
  useEffect(() => {
    // Only run intersection observer on home page
    if (location.pathname !== '/') return;

    const ids = ["home", "about", "products", "contact"];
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
        ? 'bg-background/95 border-b border-border/50'
        : 'bg-background'
    }`}>
      {/* Top contact bar */}
      <div className="w-full bg-zinc-900 text-white text-xs">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-4 opacity-90">
            <a href="#" aria-label="Facebook" className="hover:text-red-500 transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 10-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1.9 0 1.8.16 1.8.16v2h-1c-1 0-1.3.62-1.3 1.3V12h2.2l-.35 3h-1.85v7A10 10 0 0022 12z"/></svg>
            </a>
            <a href="#" aria-label="YouTube" className="hover:text-red-500 transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.6 3.5 12 3.5 12 3.5s-7.6 0-9.4.6A3 3 0 00.4 6.2 31.7 31.7 0 000 12a31.7 31.7 0 00.4 5.8 3 3 0 002.1 2.1c1.8.6 9.4.6 9.4.6s7.6 0 9.4-.6a3 3 0 002.1-2.1c.4-1.9.4-5.8.4-5.8s0-3.9-.4-5.8zM9.6 15.5v-7l6 3.5-6 3.5z"/></svg>
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-red-500 transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm11 2a1 1 0 110 2 1 1 0 010-2zM12 7a5 5 0 110 10 5 5 0 010-10z"/></svg>
            </a>
          </div>
          <div className="flex items-center gap-6">
            <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-red-500 transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014 2h3a2 2 0 012 1.7c.1.9.3 1.7.6 2.5a2 2 0 01-.5 2.1L8.2 9.3a16 16 0 006 6l1.1-1.1a2 2 0 012.1-.5c.8.3 1.6.5 2.5.6A2 2 0 0122 16.9z"/></svg>
              +91 98765 43210
            </a>
            <a href="mailto:stonesgallery@gmail.com" className="flex items-center gap-2 hover:text-red-500 transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              stonesgallery@gmail.com
            </a>
            <a href="#" className="flex items-center gap-2 hover:text-red-500 transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a1 1 0 011 1v12.59l3.3-3.3a1 1 0 111.4 1.42l-5 5a1 1 0 01-1.4 0l-5-5A1 1 0 017.7 12.3l3.3 3.3V3a1 1 0 011-1z"/></svg>
              Catalogue
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-3 bg-white">
        <div className="flex items-center justify-between" role="navigation" aria-label="Primary">
          {/* Brand */}
          <Link
            to="/"
            aria-label="Go to home"
            className="flex items-center space-x-4 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-lg p-2 -m-2"
            onClick={() => {
              // If we're already on the home page, scroll to top
              if (window.location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg ring-2 ring-red-100">
                <img 
                  src={logo} 
                  alt="Stones Gallery Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -inset-1 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm"></div>
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl font-extrabold tracking-wide text-red-600 leading-tight">Stones Gallery</h1>
              <p className="text-sm text-zinc-500 tracking-wide">Premium Marble Artistry</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6" aria-label="Primary">
            {[
              { name: 'HOME', href: '/', id: 'home' },
              { name: 'ABOUT US ▾', href: '/#about', id: 'about' },
              { name: 'PRODUCTS ▾', href: '/#products', id: 'products' },
              { name: 'GALLERY', href: '/gallery', id: 'gallery' },
              { name: 'BLOG', href: '/blog', id: 'blog' },
              { name: "FAQ'S", href: '/faqs', id: 'faqs' },
              { name: 'CONTACT', href: '/#contact', id: 'contact' }
            ].map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`relative transition-colors duration-200 font-extrabold rounded cursor-pointer uppercase tracking-wide text-[13px] ${
                  active === item.id ? 'text-red-600' : 'text-red-600/80 hover:text-red-700'
                }`}
                aria-current={active === item.id ? 'page' : undefined}
              >
                {item.name}
              </Link>
            ))}
            {/* Search button */}
            <button aria-label="Search" type="button" className="ml-2 p-2 rounded bg-red-600 hover:bg-red-700 text-white" onClick={() => setSearchOpen(true)}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M10 2a8 8 0 105.293 14.293l3.707 3.707a1 1 0 001.414-1.414l-3.707-3.707A8 8 0 0010 2zm-6 8a6 6 0 1112 0 6 6 0 01-12 0z" clipRule="evenodd" />
              </svg>
            </button>
          </nav>

          {/* CTA + Theme toggle (kept minimal to match reference) */}
          <div className="flex items-center space-x-2 md:space-x-3">
            <div className="hidden xl:flex items-center space-x-2">
              <div className="text-xs">
                <div className="text-zinc-500">Contact</div>
                <div className="font-semibold text-red-600">stonesgallery@gmail.com</div>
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
              className="px-6 py-3 rounded bg-red-600 hover:bg-red-700 text-white border-0 shadow-lg transition-colors font-semibold"
              aria-label="Get quote"
            >
              Get Quote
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
          <div id="mobile-menu" className="md:hidden mt-3 glass-effect rounded-2xl p-4 motion-safe:animate-fade-in bg-white">
            <nav className="space-y-3" aria-label="Mobile Primary">
              {[
                { name: 'HOME', href: '/', id: 'home' },
                { name: 'ABOUT US', href: '/#about', id: 'about' },
                { name: 'PRODUCTS', href: '/#products', id: 'products' },
                { name: 'GALLERY', href: '/gallery', id: 'gallery' },
                { name: 'BLOG', href: '/blog', id: 'blog' },
                { name: "FAQ'S", href: '/faqs', id: 'faqs' },
                { name: 'CONTACT', href: '/#contact', id: 'contact' }
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block transition-colors duration-300 font-semibold py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded uppercase tracking-wide text-[12px] ${
                    active === item.id ? 'text-red-600' : 'text-zinc-800 hover:text-red-600'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={active === item.id ? 'page' : undefined}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-2 border-t border-border/50">
                <button className="p-2 rounded bg-red-600 text-white" aria-label="Search" type="button" onClick={() => setSearchOpen(true)}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path fillRule="evenodd" d="M10 2a8 8 0 105.293 14.293l3.707 3.707a1 1 0 001.414-1.414l-3.707-3.707A8 8 0 0010 2zm-6 8a6 6 0 1112 0 6 6 0 01-12 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
      {/* Search modal */}
      <SearchModal open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
};

export default Header;
