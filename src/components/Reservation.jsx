import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send data to a backend
    alert('Thank you for your reservation request! We will contact you shortly to confirm.');
    setFormData({
      name: '', email: '', phone: '', date: '', time: '', guests: '2'
    });
  };

  return (
    <section className="py-24 bg-brand-cream relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-brand-orange uppercase mb-2">Book a Table</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-brown mb-6">
              Reserve Your Experience
            </h3>
            <p className="text-lg leading-relaxed text-brand-brown/80 mb-8">
              Whether you're planning a romantic dinner, a corporate event, or a family gathering, 
              we ensure an unforgettable dining experience. Book your table online and let us take care of the rest.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-brown rounded-full flex justify-center items-center flex-shrink-0 text-brand-orange">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-brand-brown/70 font-medium">Reservation Hotline</p>
                  <p className="text-xl font-serif font-bold text-brand-brown">+91 98765 43210</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-brown rounded-full flex justify-center items-center flex-shrink-0 text-brand-orange">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-brand-brown/70 font-medium">Opening Hours</p>
                  <p className="text-lg font-serif font-bold text-brand-brown">Mon - Sun: 11:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white p-8 md:p-10 rounded-sm shadow-2xl relative border border-brand-brown/5"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-red to-brand-orange rounded-t-sm"></div>
            <form onSubmit={handleSubmit} className="space-y-6 mt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-brand-brown mb-2">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border-b-2 border-brand-brown/20 bg-transparent px-0 py-2 focus:outline-none focus:border-brand-orange transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-brand-brown mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border-b-2 border-brand-brown/20 bg-transparent px-0 py-2 focus:outline-none focus:border-brand-orange transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-brand-brown mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border-b-2 border-brand-brown/20 bg-transparent px-0 py-2 focus:outline-none focus:border-brand-orange transition-colors"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label htmlFor="guests" className="block text-sm font-medium text-brand-brown mb-2">Number of Guests</label>
                  <select 
                    id="guests" 
                    name="guests" 
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full border-b-2 border-brand-brown/20 bg-transparent px-0 py-2 focus:outline-none focus:border-brand-orange transition-colors appearance-none cursor-pointer"
                  >
                    {[1,2,3,4,5,6,7,8,9,10, '10+'].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-brand-brown mb-2">Date</label>
                  <input 
                    type="date" 
                    id="date" 
                    name="date" 
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full border-b-2 border-brand-brown/20 bg-transparent px-0 py-2 focus:outline-none focus:border-brand-orange transition-colors text-brand-brown"
                  />
                </div>
                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-brand-brown mb-2">Time</label>
                  <input 
                    type="time" 
                    id="time" 
                    name="time" 
                    required
                    value={formData.time}
                    onChange={handleChange}
                    min="11:00"
                    max="22:30"
                    className="w-full border-b-2 border-brand-brown/20 bg-transparent px-0 py-2 focus:outline-none focus:border-brand-orange transition-colors text-brand-brown"
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-brand-red hover:bg-red-800 text-white font-bold py-4 rounded-sm transition-colors shadow-lg mt-4 text-lg"
              >
                Confirm Reservation
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Reservation;
