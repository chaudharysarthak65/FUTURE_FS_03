import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Colors and Gradients */}
      <div className="absolute inset-0 bg-brand-cream z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-orange/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-red/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 tracking-tight text-brand-brown drop-shadow-sm">
            TANYA SWEETS
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex items-center gap-4 mb-4"
        >
          <div className="h-px w-16 bg-brand-orange/50"></div>
          <div className="flex gap-1 text-brand-orange">
            <Star className="h-5 w-5 fill-current" />
            <Star className="h-5 w-5 fill-current" />
            <Star className="h-5 w-5 fill-current" />
          </div>
          <div className="h-px w-16 bg-brand-orange/50"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="text-xl md:text-2xl text-brand-brown/80 mb-10 max-w-2xl mx-auto font-light tracking-wide uppercase">
            Fresh &bull; Authentic &bull; Delicious
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link 
            to="/menu" 
            className="bg-brand-orange hover:bg-orange-600 text-white px-8 py-4 rounded-md font-bold transition-all shadow-lg hover:shadow-orange-500/30 text-lg uppercase tracking-wider"
          >
            Explore Menu
          </Link>
          <Link 
            to="/reservation" 
            className="bg-transparent border-2 border-brand-brown text-brand-brown hover:bg-brand-brown hover:text-brand-cream px-8 py-4 rounded-md font-bold transition-all shadow-lg text-lg uppercase tracking-wider"
          >
            Reserve Table
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator down */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-brand-cream z-10 hidden md:flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="text-xs uppercase font-bold tracking-widest text-brand-brown/60">Scroll</span>
        <div className="w-6 h-10 border-2 border-brand-brown/40 rounded-full flex justify-center p-1 shadow-lg">
          <div className="w-1 h-2 bg-brand-brown rounded-full"></div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
