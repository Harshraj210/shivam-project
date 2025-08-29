import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch product details.");
        setLoading(false);
        console.error("Error fetching product:", err);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="text-center py-20 text-xl font-sans text-brand-dark-gray">Loading product details...</div>;
  }

  if (error) {
    return <div className="text-center py-20 text-xl font-sans text-red-600">Error: {error}</div>;
  }

  if (!product) {
    return <div className="text-center py-20 text-xl font-sans text-gray-500">Product not found.</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-6 py-12 bg-brand-light-gray font-sans"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image Gallery */}
        <div className="space-y-4">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover rounded-lg shadow-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
          {product.gallery && product.gallery.length > 0 && (
            <div className="grid grid-cols-4 gap-3">
              {product.gallery.map((img, index) => (
                <motion.img
                  key={index}
                  src={img}
                  alt={`${product.name} gallery image ${index + 1}`}
                  className="w-full h-24 object-cover rounded-md cursor-pointer hover:border-2 hover:border-brand-gold transition-all"
                  whileHover={{ scale: 1.05 }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-5xl font-serif font-bold text-brand-deep-blue mb-4">{product.name}</h1>
          <p className="text-2xl font-sans font-semibold text-brand-gold mb-6">${product.price.toFixed(2)}</p>
          
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Description</h2>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Sizes</h2>
            <div className="flex space-x-3">
              {product.sizes && product.sizes.map((size, index) => (
                <span key={index} className="bg-white border border-gray-300 px-4 py-2 rounded-full text-sm hover:bg-brand-gold hover:text-white transition-colors cursor-pointer">
                  {size}ml
                </span>
              ))}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-brand-gold hover:bg-opacity-90 text-white font-bold py-4 px-6 rounded-full text-lg shadow-xl transition-all duration-300"
          >
            Add to Bag
          </motion.button>

          {/* Review Section */}
          <div className="mt-10 pt-8 border-t border-gray-200">
            <h2 className="text-2xl font-serif font-bold text-brand-deep-blue mb-6">Customer Reviews</h2>
            {product.reviews && product.reviews.length > 0 ? (
              product.reviews.map((review, index) => (
                <motion.div
                  key={index}
                  className="bg-white p-6 rounded-lg shadow-md mb-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <p className="font-semibold text-brand-dark-gray">{review.user}</p>
                  <div className="text-yellow-500 my-1">{'⭐'.repeat(review.rating)}</div>
                  <p className="text-gray-700 italic">"{review.comment}"</p>
                  <p className="text-gray-500 text-sm mt-2">{new Date(review.createdAt).toLocaleDateString()}</p>
                </motion.div>
              ))
            ) : (
              <p className="text-gray-600">No reviews yet. Be the first to review this product!</p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetailPage;