import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-accent-foreground font-bold text-lg">D</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-charcoal">Dish Impex LLP</h1>
              <p className="text-xs text-muted-foreground">Marble Craftsmanship</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-charcoal hover:text-accent transition-colors">Home</a>
            <a href="#products" className="text-charcoal hover:text-accent transition-colors">Products</a>
            <a href="#about" className="text-charcoal hover:text-accent transition-colors">About</a>
            <a href="#contact" className="text-charcoal hover:text-accent transition-colors">Contact</a>
          </nav>

          {/* CTA Button */}
          <div className="flex items-center space-x-4">
            <span className="hidden sm:block text-sm text-muted-foreground">
              dishimpex@gmail.com
            </span>
            <Button variant="outline" size="sm">
              Get Quote
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;