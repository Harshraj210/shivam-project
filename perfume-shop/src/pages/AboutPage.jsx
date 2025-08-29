import React from 'react';
import { motion } from 'framer-motion';

const AboutPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white"
    >
      {/* Hero Section */}
      <div className="relative h-96 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1594035932296-3d4ac8afca58?q=80&w=1932&auto=format&fit=crop')" }}>
        <div className="absolute inset-0 bg-brand-deep-blue/60 flex items-center justify-center">
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-6xl font-serif text-white font-bold"
          >
            The Essence of Aura
          </motion.h1>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl font-serif text-brand-deep-blue mb-6">Our Story</h2>
            <p className="font-sans text-gray-700 leading-relaxed mb-4">
              Aura was born from a simple desire: to capture moments, memories, and emotions in a bottle. We believe that a fragrance is more than just a scent; it's a personal signature, an invisible aura that speaks volumes.
            </p>
            <p className="font-sans text-gray-700 leading-relaxed">
              Our journey began in a small workshop in Patna, inspired by the rich tapestry of scents from local gardens and spice markets. We are dedicated to the art of perfumery, blending traditional techniques with modern innovation to create unique and unforgettable fragrances.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
            className="rounded-lg overflow-hidden shadow-xl"
          >
            <img src="https://images.unsplash.com/photo-1598454449082-2682b4a35f83?q=80&w=1887&auto=format&fit=crop" alt="Perfume ingredients" className="w-full h-full object-cover" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default AboutPage;