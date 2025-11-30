import React from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import { motion } from 'framer-motion';

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    api.get(`products/${id}/`).then((res) => {
      setProduct(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="flex justify-center py-12 text-cta">Loading…</div>;
  if (!product) return <div className="flex justify-center py-12 text-cta">Product not found.</div>;

  return (
    <motion.div
      className="max-w-5xl mx-auto py-12 px-4 grid md:grid-cols-2 gap-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <img
        src={product.image || 'https://via.placeholder.com/600'}
        alt={product.title}
        className="w-full h-auto object-cover rounded"
      />
      <div className="flex flex-col">
        <h1 className="text-3xl font-heading text-primary mb-4">{product.title}</h1>
        <p className="text-cta font-bold text-2xl mb-4">${product.price}</p>
        <p className="text-primary mb-6">{product.description}</p>
        {/* Size selector */}
        <div className="flex space-x-2 mb-4">
          {['S', 'M', 'L', 'XL'].map((size) => (
            <button key={size} className="px-3 py-1 border border-primary rounded hover:bg-accent transition-colors">
              {size}
            </button>
          ))}
        </div>
        {/* Quantity selector */}
        <div className="flex items-center space-x-2 mb-6">
          <label className="text-primary">Qty:</label>
          <input type="number" min="1" defaultValue="1" className="w-16 border border-primary rounded text-center" />
        </div>
        <button className="bg-cta text-secondary px-6 py-3 rounded-full font-bold hover:bg-primary transition-colors">
          Add to Cart
        </button>
        <p className="mt-4 text-sm text-primary">Tirupur fast shipping – 48‑hour delivery.</p>
      </div>
    </motion.div>
  );
}
