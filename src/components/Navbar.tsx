import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingBag, Phone } from 'lucide-react';
import { NAVIGATION_LINKS, BUSINESS_INFO } from '../constants';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-md py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-bakery-orange rounded-full flex items-center justify-center text-white shadow-lg">
            <ShoppingBag size={20} />
          </div>
          <span className="font-heading font-bold text-xl tracking-tight text-bakery-brown">
            CITY <span className="text-bakery-orange">BAKERY</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {NAVIGATION_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-bakery-brown/80 hover:text-bakery-orange font-medium transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="bg-bakery-orange text-white px-5 py-2 rounded-full font-semibold shadow-lg hover:bg-bakery-orange/90 transition-all flex items-center gap-2"
          >
            <Phone size={16} />
            Order Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-bakery-brown"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 md:hidden flex flex-col gap-4"
          >
            {NAVIGATION_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-bakery-brown hover:text-bakery-orange"
              >
                {link.name}
              </a>
            ))}
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="bg-bakery-orange text-white w-full py-3 rounded-xl font-bold text-center shadow-lg"
            >
              Call to Order
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
