import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="bg-brand-cream min-h-screen pt-16">
      {/* Header */}
      <div className="bg-brand-brown py-20 text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-brand-cream mb-4"
        >
          Contact Us
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0, w: 0 }}
          animate={{ opacity: 1, w: "100px" }}
          transition={{ delay: 0.2 }}
          className="h-1 bg-brand-orange w-24 mx-auto"
        ></motion.div>
      </div>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-serif font-bold text-brand-brown mb-8">Get in Touch</h2>
            <p className="text-brand-brown/80 mb-12 text-lg">
              We'd love to hear from you. Whether you have a question about our menu, 
              want to host an event, or just want to say hello, our team is ready to answer all your questions.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-brand-brown/10 p-3 rounded-full text-brand-orange">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-brand-brown mb-1">Our Location</h3>
                  <p className="text-brand-brown/70">123 Culinary Hub, Food Street<br/>New Delhi, ND 110001</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-brown/10 p-3 rounded-full text-brand-orange">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-brand-brown mb-1">Phone Number</h3>
                  <p className="text-brand-brown/70">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-brown/10 p-3 rounded-full text-brand-orange">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-brand-brown mb-1">Email Address</h3>
                  <p className="text-brand-brown/70">hello@spiceandherb.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-brown/10 p-3 rounded-full text-brand-orange">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-brand-brown mb-1">Opening Hours</h3>
                  <p className="text-brand-brown/70">Mon - Sun: 11:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white p-8 rounded-sm shadow-xl border border-brand-brown/5"
          >
            <h3 className="text-2xl font-serif font-bold text-brand-brown mb-6">Send us a Message</h3>
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Message sent!"); }}>
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-brand-brown mb-2">Name</label>
                <input 
                  type="text" 
                  id="contact-name" 
                  className="w-full border border-brand-brown/20 rounded-md px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors bg-brand-cream/30"
                  required
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-brand-brown mb-2">Email</label>
                <input 
                  type="email" 
                  id="contact-email" 
                  className="w-full border border-brand-brown/20 rounded-md px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors bg-brand-cream/30"
                  required
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-brand-brown mb-2">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  className="w-full border border-brand-brown/20 rounded-md px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors bg-brand-cream/30"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-brand-brown mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows="4" 
                  className="w-full border border-brand-brown/20 rounded-md px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors bg-brand-cream/30 resize-none"
                  required
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full bg-brand-orange hover:bg-orange-600 text-white font-bold py-4 rounded-md transition-colors shadow-lg"
              >
                Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </section>

      {/* Map */}
      <div className="h-[500px] w-full bg-brand-brown/10 relative">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27409.529124430932!2d76.47854619478442!3d30.79630650950346!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390553733dc6ebcb%3A0xe5a20af536e2f170!2sMorinda%2C%20Punjab!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Tanya Sweets Location in Morinda, Punjab"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactPage;
