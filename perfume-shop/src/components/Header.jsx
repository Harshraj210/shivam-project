import React from 'react';
import { Link, NavLink } from 'react-router-dom'; // Use NavLink for active styling
import { ShoppingBag, Search } from 'lucide-react'; // Added Search icon
import { motion } from 'framer-motion';

const Header = () => {
  const navLinkClasses = ({ isActive }) =>
    `text-lg font-sans transition-colors duration-300 ${
      isActive ? 'text-brand-gold font-semibold' : 'text-brand-dark-gray hover:text-brand-gold'
    }`;

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-100"
    >
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-4xl font-serif font-bold text-brand-deep-blue tracking-wide">
          Aura.
        </Link>
        <div className="flex items-center space-x-8">
          <NavLink to="/" className={navLinkClasses}>Home</NavLink>
          <NavLink to="/shop" className={navLinkClasses}>Shop</NavLink>
          <NavLink to="/about" className={navLinkClasses}>About</NavLink>
          <NavLink to="/contact" className={navLinkClasses}>Contact</NavLink>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200">
            <Search className="text-brand-dark-gray hover:text-brand-gold" size={20} />
          </button>
          <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors duration-200">
            <ShoppingBag className="text-brand-dark-gray hover:text-brand-gold" size={20} />
            <span className="absolute -top-1 -right-1 bg-brand-gold text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-sans">0</span>
          </button>
        </div>
      </nav>
    </motion.header>
  );
};

export default Header;