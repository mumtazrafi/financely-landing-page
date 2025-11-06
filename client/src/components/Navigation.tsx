import { useState } from 'react';
import { handleAnchorClick } from '@/lib/scrollUtils';

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    handleAnchorClick(e);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-[var(--bg-gray-900)] sticky top-0 z-50 border-b border-[var(--border-gray-800)]">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">F</span>
          </div>
          <span className="text-xl font-bold text-[var(--text-primary)] hidden sm:inline">Financely</span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8">
          <a 
            href="#products" 
            className="text-[var(--text-gray-300)] hover:text-[var(--text-primary)] transition-colors duration-200"
            onClick={handleLinkClick}
          >
            Products
          </a>
          <a 
            href="#solutions" 
            className="text-[var(--text-gray-300)] hover:text-[var(--text-primary)] transition-colors duration-200"
            onClick={handleLinkClick}
          >
            Solutions
          </a>
          <a 
            href="#developers" 
            className="text-[var(--text-gray-300)] hover:text-[var(--text-primary)] transition-colors duration-200"
            onClick={handleLinkClick}
          >
            Developers
          </a>
          <a 
            href="#pricing" 
            className="text-[var(--text-gray-300)] hover:text-[var(--text-primary)] transition-colors duration-200"
            onClick={handleLinkClick}
          >
            Pricing
          </a>
        </div>

        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden focus:outline-none text-[var(--text-primary)] relative z-50" 
          aria-label="Toggle menu"
          onClick={toggleMenu}
        >
          <div className="w-6 h-6 flex flex-col justify-center items-center">
            <span 
              className={`bg-current block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
                isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'
              }`}
            ></span>
            <span 
              className={`bg-current block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${
                isMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            ></span>
            <span 
              className={`bg-current block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
                isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'
              }`}
            ></span>
          </div>
        </button>
      </nav>
      
        {/* CTA Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <button className="text-[var(--text-gray-300)] hover:text-[var(--text-primary)] transition-colors duration-200 font-medium">
            Contact Sales
          </button>
          <button className="bg-[var(--primary-color)] hover:bg-[var(--primary-hover)] text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200">
            Start Free Trial
          </button>
        </div>

        {/* Mobile Navigation */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[var(--bg-gray-800)] border-t border-[var(--border-gray-700)] backdrop-blur-md bg-opacity-95">
          <div className="container mx-auto px-6 py-6">
            <div className="flex flex-col space-y-1">
              <a 
                href="#products" 
                className="text-[var(--text-gray-300)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-gray-700)] py-3 px-4 rounded-lg transition-all duration-200 text-lg font-medium"
                onClick={handleLinkClick}
              >
                Products
              </a>
              <a 
                href="#solutions" 
                className="text-[var(--text-gray-300)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-gray-700)] py-3 px-4 rounded-lg transition-all duration-200 text-lg font-medium"
                onClick={handleLinkClick}
              >
                Solutions
              </a>
              <a 
                href="#developers" 
                className="text-[var(--text-gray-300)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-gray-700)] py-3 px-4 rounded-lg transition-all duration-200 text-lg font-medium"
                onClick={handleLinkClick}
              >
                Developers
              </a>
              <a 
                href="#pricing" 
                className="text-[var(--text-gray-300)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-gray-700)] py-3 px-4 rounded-lg transition-all duration-200 text-lg font-medium"
                onClick={handleLinkClick}
              >
                Pricing
              </a>
              <div className="border-t border-[var(--border-gray-700)] pt-4 mt-4 space-y-2">
                <button className="w-full text-[var(--text-gray-300)] hover:text-[var(--text-primary)] py-3 px-4 rounded-lg transition-all duration-200 text-lg font-medium">
                  Contact Sales
                </button>
                <button className="w-full bg-[var(--primary-color)] hover:bg-[var(--primary-hover)] text-white py-3 px-4 rounded-lg font-semibold transition-colors duration-200 text-lg">
                  Start Free Trial
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navigation;

