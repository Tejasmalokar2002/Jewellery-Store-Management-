import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, User, Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Categories', path: '/categories' },
    { name: 'Collections', path: '/products' },
    { name: 'Gold', path: '/products?metalType=GOLD' },
    { name: 'Diamond', path: '/products?metalType=DIAMOND' },
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-serif font-bold text-secondary tracking-tighter">
                TRAE<span className="text-primary italic">JEWELS</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-secondary hover:text-primary transition-colors duration-300 text-sm font-medium uppercase tracking-widest"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="text-secondary hover:text-primary transition-colors">
              <Search size={20} />
            </button>
            <Link to="/wishlist" className="text-secondary hover:text-primary transition-colors">
              <Heart size={20} />
            </Link>
            <Link to="/cart" className="text-secondary hover:text-primary transition-colors relative">
              <ShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-bold">
                0
              </span>
            </Link>
            <Link to="/profile" className="text-secondary hover:text-primary transition-colors">
              <User size={20} />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-secondary hover:text-primary transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-secondary hover:text-primary border-b border-gray-50"
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex justify-around py-6">
                <Link to="/wishlist" onClick={() => setIsOpen(false)} className="text-secondary">
                  <Heart size={24} />
                </Link>
                <Link to="/cart" onClick={() => setIsOpen(false)} className="text-secondary relative">
                  <ShoppingCart size={24} />
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">0</span>
                </Link>
                <Link to="/profile" onClick={() => setIsOpen(false)} className="text-secondary">
                  <User size={24} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
