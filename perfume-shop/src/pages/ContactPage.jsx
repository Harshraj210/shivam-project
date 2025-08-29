import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-brand-light-gray py-20"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-serif font-bold text-brand-deep-blue">Get In Touch</h1>
          <p className="text-gray-600 mt-4 font-sans">We'd love to hear from you. Please fill out the form below.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-8 rounded-xl shadow-lg">
          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <form>
              <div className="mb-4">
                <label htmlFor="name" className="block text-gray-700 font-sans mb-2">Full Name</label>
                <input type="text" id="name" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold" />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 font-sans mb-2">Email Address</label>
                <input type="email" id="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold" />
              </div>
              <div className="mb-4">
                <label htmlFor="message" className="block text-gray-700 font-sans mb-2">Message</label>
                <textarea id="message" rows="5" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold"></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-brand-gold text-white font-bold py-3 px-6 rounded-lg shadow-md hover:bg-opacity-90 transition-all"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
          
          {/* Contact Info */}
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="text-brand-gold mt-1" size={24} />
                <div>
                  <h3 className="text-lg font-semibold text-brand-deep-blue">Our Studio</h3>
                  <p className="text-gray-600">Fraser Road Area, Patna, Bihar, 800001</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Mail className="text-brand-gold mt-1" size={24} />
                <div>
                  <h3 className="text-lg font-semibold text-brand-deep-blue">Email Us</h3>
                  <p className="text-gray-600">contact@aura.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone className="text-brand-gold mt-1" size={24} />
                <div>
                  <h3 className="text-lg font-semibold text-brand-deep-blue">Call Us</h3>
                  <p className="text-gray-600">+91 123 456 7890</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactPage;