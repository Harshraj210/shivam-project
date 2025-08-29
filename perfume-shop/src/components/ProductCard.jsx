import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.03, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }} // Elevated shadow on hover
      className="bg-white rounded-xl shadow-md overflow-hidden group border border-gray-200 cursor-pointer"
    >
      <Link to={`/product/${product._id}`} className="block">
        <div className="relative h-72 overflow-hidden"> {/* Increased height for better visual */}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" // Zoom effect
          />
          <div className="absolute inset-0 bg-black bg-opacity-10 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
            <span className="text-white text-lg font-sans font-semibold border-2 border-white rounded-full px-6 py-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white hover:text-brand-deep-blue">
              View Product
            </span>
          </div>
        </div>
        <div className="p-5 text-center">
          <h3 className="text-xl font-serif font-semibold text-brand-deep-blue truncate">{product.name}</h3>
          <p className="text-gray-600 text-sm mb-3 font-sans">{product.brand}</p>
          <p className="font-sans font-bold text-brand-gold text-2xl">${product.price.toFixed(2)}</p>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;