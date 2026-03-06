import React from 'react';
import { motion } from 'framer-motion';
import Reservation from '../components/Reservation';

const ReservationPage = () => {
  return (
    <div className="bg-brand-cream min-h-screen pt-16">
      {/* Header */}
      <div className="bg-brand-brown py-20 text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-brand-cream mb-4"
        >
          Book Your Table
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0, w: 0 }}
          animate={{ opacity: 1, w: "100px" }}
          transition={{ delay: 0.2 }}
          className="h-1 bg-brand-orange w-24 mx-auto"
        ></motion.div>
      </div>
      
      <Reservation />
    </div>
  );
};

export default ReservationPage;
