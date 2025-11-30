import React, { useEffect, useState } from 'react';
import Loader from '../components/Loader';
import api from '../api';
import { Link } from 'react-router-dom';

export default function Cart() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleRemove = async (id) => {
    try {
      await api.delete(`cart/${id}/`);
      setItems(items.filter((i) => i.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleQuantityChange = async (id, qty) => {
    if (qty < 1) return;
    try {
      await api.patch(`cart/${id}/`, { quantity: qty });
      setItems(items.map((i) => (i.id === id ? { ...i, quantity: qty } : i)));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await api.get('cart/');
      setItems(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal > 0 ? 5 : 0;
  const total = subtotal + shipping;

  if (loading) return <Loader />;

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-heading mb-6">Your Cart</h1>
      {items.length === 0 ? (
        <p className="text-primary">Your cart is empty. <Link to="/" className="text-cta underline">Continue shopping</Link></p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between border-b pb-2">
              <div className="flex items-center space-x-4">
                <img src={item.product.image || 'https://via.placeholder.com/80'} alt={item.product.title} className="w-20 h-20 object-cover rounded" />
                <div>
                  <p className="font-heading text-primary">{item.product.title}</p>
                  <p className="text-sm text-primary">Size: {item.size}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <input type="number" min="1" value={item.quantity} className="w-12 border border-primary rounded text-center" onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value, 10))} />
                <p className="font-bold text-cta">${item.price * item.quantity}</p>
                <button className="text-red-500 hover:underline" onClick={() => handleRemove(item.id)}>Remove</button>
              </div>
            </div>
          ))}
          <div className="text-right mt-6">
            <p className="text-primary">Subtotal: <span className="font-bold text-cta">${subtotal.toFixed(2)}</span></p>
            <p className="text-primary">Shipping: <span className="font-bold text-cta">${shipping.toFixed(2)}</span></p>
            <p className="text-primary text-xl">Total: <span className="font-bold text-cta">${total.toFixed(2)}</span></p>
            <Link to="/checkout" className="inline-block mt-4 bg-cta text-secondary px-6 py-2 rounded-full font-bold hover:bg-primary transition-colors">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  );
}
