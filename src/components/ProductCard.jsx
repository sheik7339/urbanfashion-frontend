import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBagIcon } from '@heroicons/react/outline';
import api from '../api';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const handleAddToCart = async (e) => {
    e.preventDefault(); // Prevent navigation if clicked on button
    try {
      await api.post('cart/', {
        product: product.id,
        size: 'M', 
        quantity: 1,
      });
      toast.success('Added to cart');
    } catch (err) {
      console.error(err);
      toast.error('Failed to add to cart');
    }
  };

  return (
    <motion.div
      className="group relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          <img
            src={product.image || 'https://via.placeholder.com/400'}
            alt={product.title}
            className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
          />
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Quick Add Button */}
          <button
            onClick={handleAddToCart}
            className="absolute bottom-4 right-4 bg-white text-primary p-3 rounded-full shadow-lg translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-accent hover:text-white"
            title="Add to Cart"
          >
            <ShoppingBagIcon className="h-5 w-5" />
          </button>
        </div>
        
        <div className="p-4">
          <h3 className="font-heading font-medium text-primary text-lg truncate mb-1 group-hover:text-accent transition-colors">
            {product.title}
          </h3>
          <div className="flex items-center justify-between">
            <p className="text-muted text-sm">{product.category || 'Urban Collection'}</p>
            <p className="font-bold text-primary">${product.price}</p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
