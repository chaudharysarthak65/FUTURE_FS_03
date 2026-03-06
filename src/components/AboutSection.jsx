import React from 'react';
import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <section className="py-24 bg-brand-cream text-brand-brown overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.8 }}
             className="space-y-6"
          >
            <h2 className="text-sm font-bold tracking-widest text-brand-red uppercase">Our Heritage</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-brown leading-tight">
              A Legacy of Taste in the Heart of Morinda
            </h3>
            
            <p className="text-lg leading-relaxed text-brand-brown/80 pt-4">
              Welcome to Tanya Sweets, where every bite tells a story of tradition and quality. 
              Nestled in the vibrant town of Morinda, we pride ourselves on crafting the most authentic 
              and fresh Indian sweets and delicacies.
            </p>
            
            <p className="text-lg leading-relaxed text-brand-brown/80">
              Our recipes have been perfected over years, ensuring that traditional flavors 
              remain untouched while using only the highest quality ingredients. Whether it's our 
              signature sweets or our hearty snacks, we prepare everything with pure devotion.
            </p>

            <div className="pt-8 grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-sm border-l-4 border-brand-orange shadow-sm">
                <span className="block text-3xl font-serif font-bold text-brand-red mb-2">100%</span>
                <span className="font-bold text-sm uppercase tracking-wider text-brand-brown/80">Fresh Ingredients</span>
              </div>
              <div className="bg-white p-6 rounded-sm border-l-4 border-brand-red shadow-sm">
                <span className="block text-3xl font-serif font-bold text-brand-orange mb-2">Daily</span>
                <span className="font-bold text-sm uppercase tracking-wider text-brand-brown/80">Crafted Sweets</span>
              </div>
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="relative"
          >
            <div className="absolute -inset-4 border-2 border-brand-orange/30 -z-10 transform translate-x-4 translate-y-4 rounded-sm"></div>
            <img 
              src="https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Traditional Indian Sweets" 
              className="w-full h-[500px] object-cover rounded-sm shadow-2xl"
            />
            
            <div className="absolute -bottom-8 -left-8 bg-brand-red text-brand-cream p-6 rounded-sm shadow-xl hidden md:block">
              <p className="text-4xl font-bold font-serif">15+</p>
              <p className="text-sm uppercase tracking-wider font-medium">Years of<br/>Tradition</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
