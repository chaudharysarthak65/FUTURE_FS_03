import React from 'react';
import { motion } from 'framer-motion';
import MenuItem from './MenuItem';

const MenuCategory = ({ title, items, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="mb-16"
    >
      <div className="flex items-center gap-4 mb-8">
        <h3 className="text-3xl font-serif font-bold text-brand-brown whitespace-nowrap">
          {title}
        </h3>
        <div className="h-px bg-brand-orange w-full"></div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-2">
        {items.map((item, idx) => (
          <MenuItem 
            key={`${item.name}-${idx}`}
            name={item.name}
            price={item.price}
            description={item.description}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default MenuCategory;
