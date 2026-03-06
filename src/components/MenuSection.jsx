import React from 'react';
import { menuData, categoryNames } from '../data/menuData';
import MenuCategory from './MenuCategory';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const MenuSection = ({ preview = false }) => {
  // If preview, only show first 3 categories
  const categoriesToShow = preview 
    ? Object.keys(menuData).slice(0, 3) 
    : Object.keys(menuData);

  return (
    <section className="py-24 bg-[url('https://www.transparenttextures.com/patterns/rice-paper-2.png')] bg-brand-cream/95 text-brand-brown">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-brand-red uppercase mb-2"
          >
            Discover
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-brand-brown"
          >
            Our Masterpieces
          </motion.h3>
        </div>

        <div className="max-w-5xl mx-auto">
          {categoriesToShow.map((categoryKey, index) => {
            const items = menuData[categoryKey];
            if (!items || items.length === 0) return null;
            
            return (
              <MenuCategory 
                key={categoryKey}
                title={categoryNames[categoryKey]}
                items={items}
                index={index}
              />
            );
          })}
        </div>

        {preview && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link 
              to="/menu"
              className="inline-block border-b-2 border-brand-orange text-brand-orange hover:text-brand-red hover:border-brand-red pb-1 font-bold text-lg uppercase tracking-wider transition-colors"
            >
              View Full Menu
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default MenuSection;
