import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, UtensilsCrossed } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-brand-brown text-brand-cream shadow-lg py-3' : 'bg-brand-cream/90 backdrop-blur-md text-brand-brown py-5 shadow-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <UtensilsCrossed className={`h-8 w-8 ${scrolled ? 'text-brand-orange' : 'text-brand-red'} transition-colors group-hover:rotate-12 duration-300`} />
            <span className="font-serif text-2xl font-bold tracking-wider">TANYA SWEETS</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink 
                key={link.name} 
                to={link.path}
                className={({isActive}) => `text-sm font-medium tracking-wide uppercase hover:text-brand-orange transition-colors ${isActive ? 'text-brand-orange font-bold' : ''}`}
              >
                {link.name}
              </NavLink>
            ))}
            <Link to="/reservation" className="bg-brand-red hover:bg-red-800 text-white px-5 py-2 rounded-full font-medium transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200">
              Reserve Table
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="hover:text-brand-orange focus:outline-none transition-colors p-2"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-brown text-brand-cream overflow-hidden shadow-xl"
          >
            <div className="px-4 py-6 space-y-4 flex flex-col">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({isActive}) => `block px-3 py-2 text-base font-medium rounded-md hover:bg-brand-red/20 hover:text-brand-orange transition-colors ${isActive ? 'text-brand-orange bg-brand-red/10' : ''}`}
                >
                  {link.name}
                </NavLink>
              ))}
              <Link 
                to="/reservation" 
                className="block w-full text-center mt-4 bg-brand-orange hover:bg-orange-600 text-white px-5 py-3 rounded-md font-bold transition-colors shadow-md"
              >
                Reserve a Table
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
