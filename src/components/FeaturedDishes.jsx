import React from 'react';
import { motion } from 'framer-motion';

const featuredItems = [
  {
    name: "Special Cholle Bhature",
    description: "Our signature fluffy bhature served with rich, traditionally spiced chickpea curry.",
    price: "₹80"
  },
  {
    name: "Kesar Rasmalai",
    description: "Soft cottage cheese dumplings soaked in rich, saffron-infused sweetened milk.",
    price: "₹100"
  },
  {
    name: "Masala Dosa",
    description: "Crispy golden crepe with a flavorful, traditional potato filling and chutney.",
    price: "₹100"
  }
];

const FeaturedDishes = () => {
  return (
    <section className="py-24 bg-brand-brown text-brand-cream relative overflow-hidden">
      {/* Decorative typography background */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full text-center opacity-[0.03] pointer-events-none select-none overflow-hidden flex flex-col gap-4 whitespace-nowrap z-0">
        <span className="text-9xl font-serif font-black tracking-tighter">SIGNATURE CHEF SPECIALS</span>
        <span className="text-9xl font-serif font-black tracking-tighter">AUTHENTIC INDIAN FLAVORS</span>
        <span className="text-9xl font-serif font-black tracking-tighter">TRADITIONAL SWEETS</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-brand-orange uppercase mb-2"
          >
            Chef's Selection
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-white mb-6"
          >
            Featured Dishes
          </motion.h3>
          <div className="h-1 w-24 bg-brand-red mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center pt-8">
          {featuredItems.map((item, index) => (
            <motion.div 
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-brand-cream/5 p-10 rounded-sm border border-brand-cream/10 hover:bg-brand-orange/10 hover:border-brand-orange/30 transition-all duration-300 relative group"
            >
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-brand-orange/0 group-hover:border-brand-orange/50 transition-colors"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-brand-orange/0 group-hover:border-brand-orange/50 transition-colors"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-brand-orange/0 group-hover:border-brand-orange/50 transition-colors"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-brand-orange/0 group-hover:border-brand-orange/50 transition-colors"></div>

              <div className="text-4xl font-serif font-bold text-brand-orange mb-6">
                0{index + 1}
              </div>
              <h4 className="text-2xl font-serif font-bold text-white mb-4 group-hover:text-brand-orange transition-colors">
                {item.name}
              </h4>
              <p className="text-brand-cream/70 text-sm leading-relaxed mb-6 font-light">
                {item.description}
              </p>
              <div className="text-xl font-bold text-brand-red">
                {item.price}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedDishes;
