import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Rahul Sharma",
    content: "The Cholle Bhature took me straight back to my childhood. Tanya Sweets has absolutely authentic flavors and the freshest ingredients. A true gem in Morinda.",
    rating: 5,
  },
  {
    name: "Priya Verma",
    content: "We celebrate all our family events with sweets from here. The Rasmalai is always perfect, and the staff treats us like family every time we walk through the doors.",
    rating: 5,
  },
  {
    name: "Aman Singh",
    content: "Finding consistently good Indian sweets is hard, but Tanya Sweets nails it perfectly. Their quality never drops, and the atmosphere is very welcoming.",
    rating: 4,
  },
  {
    name: "Neha Gupta",
    content: "The Masala Dosa is crispy, golden, and packed with flavor. The chutneys are fresh daily. Highly recommend giving it a try if you're in town.",
    rating: 5,
  },
  {
    name: "Arjun Patel",
    content: "Exceptional service and mouthwatering delicacies. The attention to detail in their traditional recipes truly places Tanya Sweets a cut above the rest.",
    rating: 5,
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-brand-cream text-brand-brown border-t border-brand-brown/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-brand-red uppercase mb-2"
          >
            Community Voices
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-brand-brown"
          >
            What Our Guests Say
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-8 rounded-sm shadow-lg border border-brand-brown/5 relative mt-6"
            >
              {/* Initial Circle Avatar */}
              <div className="absolute -top-6 left-8 bg-brand-orange text-white w-12 h-12 rounded-full flex items-center justify-center font-serif font-bold text-xl shadow-md border-2 border-white">
                {testimonial.name.charAt(0)}
              </div>
              
              <div className="text-brand-orange/20 absolute top-4 right-6">
                <Quote size={40} />
              </div>

              <div className="pt-6">
                <div className="flex gap-1 mb-4 text-brand-orange">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-4 w-4 ${i < testimonial.rating ? 'fill-current' : 'opacity-30 text-brand-brown'}`} 
                    />
                  ))}
                </div>
                
                <p className="text-brand-brown/80 italic mb-6 leading-loose text-sm relative z-10">
                  "{testimonial.content}"
                </p>
                
                <h4 className="font-bold font-serif text-lg text-brand-brown">{testimonial.name}</h4>
                <p className="text-xs text-brand-red uppercase tracking-wider font-medium mt-1">Verified Guest</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
