import { Link } from "react-router-dom";

const TopBar = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-black text-white text-sm">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
        {/* Socials */}
        <div className="flex items-center gap-4 opacity-90">
          <a href="#" aria-label="Facebook" className="hover:text-accent transition-colors"></a>
          <a href="#" aria-label="YouTube" className="hover:text-accent transition-colors"></a>
          <a href="#" aria-label="Instagram" className="hover:text-accent transition-colors"></a>
        </div>
        {/* Contact + catalogue */}
        <div className="flex items-center gap-5">
          <a href="tel:+919876543210" className="hover:text-accent transition-colors">+91 98765 43210</a>
          <a href="mailto:stonesgallery@gmail.com" className="hover:text-accent transition-colors">stonesgallery@gmail.com</a>
          <Link to="#" className="hover:text-accent transition-colors">Catalogue</Link>
        </div>
      </div>
    </div>
  );
};

export default TopBar;

