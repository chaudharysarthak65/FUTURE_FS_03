import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, UtensilsCrossed, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-brown text-brand-cream/90 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-brand-cream/20 pb-12">
          
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6 text-brand-orange">
              <UtensilsCrossed className="h-8 w-8" />
              <span className="font-serif text-2xl font-bold tracking-wider text-brand-cream">TANYA SWEETS</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Experience the finest culinary journey with our exquisite dishes and traditional sweets, crafted with passion and the freshest ingredients.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-brand-orange transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:text-brand-orange transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-brand-orange transition-colors"><Twitter className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-bold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="hover:text-brand-orange transition-colors">Home</Link></li>
              <li><Link to="/menu" className="hover:text-brand-orange transition-colors">Our Menu</Link></li>
              <li><Link to="/about" className="hover:text-brand-orange transition-colors">About Us</Link></li>
              <li><Link to="/gallery" className="hover:text-brand-orange transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-brand-orange transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-serif font-bold text-white mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-brand-orange flex-shrink-0 mt-0.5" />
                <span>Morinda<br />Punjab, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-brand-orange flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-brand-orange flex-shrink-0" />
                <span>hello@spiceandherb.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-serif font-bold text-white mb-6">Newsletter</h3>
            <p className="text-sm mb-4">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <form className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-brand-brown border border-brand-cream/30 text-brand-cream rounded-md px-4 py-2 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors placeholder-brand-cream/50"
              />
              <button 
                type="submit" 
                className="bg-brand-red hover:bg-red-800 text-white font-medium py-2 rounded-md transition-colors w-full"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-sm md:text-base">
          <p>&copy; {new Date().getFullYear()} TANYA SWEETS. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-orange transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-orange transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
