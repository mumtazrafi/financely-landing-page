import { Linkedin } from 'lucide-react';
import { handleAnchorClick } from '@/lib/scrollUtils';

function Footer() {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    handleAnchorClick(e);
  };

  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo and Description */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">F</span>
              </div>
              <h3 className="text-xl font-bold text-white">Financely</h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Financial infrastructure for Southeast Asia. Seamless payments, compliance, and growth across all ASEAN markets.
            </p>
          </div>
          
          {/* Company Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-[var(--primary-color)] transition-colors duration-200"
                >
                  About Us
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-[var(--primary-color)] transition-colors duration-200"
                >
                  Careers
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-[var(--primary-color)] transition-colors duration-200"
                >
                  Newsroom
                </a>
              </li>
            </ul>
          </div>
          
          {/* Resources Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-[var(--primary-color)] transition-colors duration-200"
                >
                  Documentation
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-[var(--primary-color)] transition-colors duration-200"
                >
                  Support
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-[var(--primary-color)] transition-colors duration-200"
                >
                  API Reference
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Financely. All rights reserved.
          </p>
          
          {/* Social Media */}
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <a 
              href="#" 
              aria-label="LinkedIn" 
              className="text-gray-400 hover:text-orange-500 transition-colors duration-200"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

