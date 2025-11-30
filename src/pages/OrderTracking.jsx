import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../api';
import Loader from '../components/Loader';
import toast from 'react-hot-toast';

export default function OrderTracking() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const res = await api.get(`orders/${id}/`);
      setOrder(res.data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load order details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (!order) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4">📦</div>
        <h2 className="text-2xl font-bold mb-4">Order not found</h2>
        <Link to="/profile" className="px-6 py-3 bg-primary text-white rounded-full hover:bg-accent transition-colors">
          View All Orders
        </Link>
      </div>
    </div>
  );

  const steps = [
    { key: 'pending', label: 'Order Placed', icon: '📝', description: 'Your order has been received' },
    { key: 'processing', label: 'Processing', icon: '⚙️', description: 'We are preparing your items' },
    { key: 'shipped', label: 'Shipped', icon: '🚚', description: 'Your order is on the way' },
    { key: 'delivered', label: 'Delivered', icon: '✅', description: 'Order delivered successfully' },
  ];

  const currentStepIndex = steps.findIndex(step => step.key === order.status);
  const isCanceled = order.status === 'canceled';

  const getEstimatedDelivery = () => {
    const orderDate = new Date(order.created_at);
    const deliveryDate = new Date(orderDate);
    deliveryDate.setDate(deliveryDate.getDate() + 5);
    return deliveryDate.toLocaleDateString('en-IN', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-secondary py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-heading font-bold mb-2">Order Tracking</h1>
          <p className="text-muted">Track your order status in real-time</p>
        </motion.div>

        {/* Order Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow-xl p-8 mb-8"
        >
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center md:text-left">
              <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">Order ID</p>
              <p className="text-2xl font-bold text-primary">#{order.id}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">Order Date</p>
              <p className="text-lg font-semibold">
                {new Date(order.created_at).toLocaleDateString('en-IN', { 
                  year: 'numeric', 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">Estimated Delivery</p>
              <p className="text-lg font-semibold text-accent">{getEstimatedDelivery()}</p>
            </div>
          </div>

          {/* Progress Tracker */}
          {!isCanceled ? (
            <div className="mb-8">
              <div className="relative">
                {/* Progress Line */}
                <div className="absolute top-8 left-0 w-full h-1 bg-gray-200">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                    style={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
                  />
                </div>

                {/* Steps */}
                <div className="relative grid grid-cols-4 gap-4">
                  {steps.map((step, idx) => {
                    const isCompleted = idx <= currentStepIndex;
                    const isCurrent = idx === currentStepIndex;

                    return (
                      <motion.div
                        key={step.key}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex flex-col items-center"
                      >
                        <div 
                          className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-3 transition-all duration-500 ${
                            isCompleted 
                              ? 'bg-gradient-to-br from-primary to-accent text-white shadow-lg scale-110' 
                              : 'bg-gray-200 text-gray-400'
                          } ${isCurrent ? 'ring-4 ring-accent/30 animate-pulse' : ''}`}
                        >
                          {step.icon}
                        </div>
                        <p className={`text-sm font-bold text-center mb-1 ${isCompleted ? 'text-primary' : 'text-gray-400'}`}>
                          {step.label}
                        </p>
                        <p className={`text-xs text-center ${isCompleted ? 'text-gray-600' : 'text-gray-400'}`}>
                          {step.description}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 mb-8 text-center">
              <div className="text-4xl mb-2">❌</div>
              <p className="text-xl font-bold text-red-800 mb-1">Order Canceled</p>
              <p className="text-sm text-red-600">This order has been canceled</p>
            </div>
          )}

          {/* Current Status Message */}
          {!isCanceled && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-6 text-center"
            >
              <p className="text-lg font-semibold mb-2">
                {currentStepIndex === 0 && "🎉 Your order has been placed successfully!"}
                {currentStepIndex === 1 && "⚡ We're preparing your items with care"}
                {currentStepIndex === 2 && "🚀 Your order is on its way to you"}
                {currentStepIndex === 3 && "🎊 Your order has been delivered!"}
              </p>
              <p className="text-sm text-gray-600">
                {currentStepIndex < 3 
                  ? `Expected delivery by ${getEstimatedDelivery()}`
                  : 'Thank you for shopping with UrbanFashion!'
                }
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Order Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-xl p-8 mb-8"
        >
          <h2 className="text-2xl font-heading font-bold mb-6">Order Items</h2>
          <div className="space-y-4">
            {order.items.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                className="flex items-center justify-between border-b pb-4 last:border-b-0"
              >
                <div className="flex items-center space-x-4">
                  {item.product.image && (
                    <img 
                      src={item.product.image} 
                      alt={item.product.title} 
                      className="w-24 h-24 object-cover rounded-lg shadow"
                    />
                  )}
                  <div>
                    <p className="font-bold text-lg">{item.product.title}</p>
                    <p className="text-sm text-gray-500">Size: {item.size}</p>
                    <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-primary">₹{item.price}</p>
                  <p className="text-xs text-gray-500">per item</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Total */}
          <div className="mt-6 pt-6 border-t">
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold">Total Amount</span>
              <span className="text-3xl font-bold text-primary">₹{order.total_amount}</span>
            </div>
            {order.payment_method && (
              <p className="text-sm text-gray-500 mt-2">
                Payment Method: <span className="font-semibold">{order.payment_method}</span>
              </p>
            )}
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link 
            to="/profile" 
            className="flex-1 text-center px-6 py-4 border-2 border-primary text-primary rounded-full font-bold hover:bg-primary hover:text-white transition-all duration-300"
          >
            View All Orders
          </Link>
          <Link 
            to="/" 
            className="flex-1 text-center px-6 py-4 bg-primary text-white rounded-full font-bold hover:bg-accent transition-all duration-300 shadow-lg"
          >
            Continue Shopping
          </Link>
        </motion.div>

        {/* Support */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-gray-500 mb-2">Need help with your order?</p>
          <Link 
            to="/contact" 
            className="text-primary font-bold hover:text-accent transition-colors"
          >
            Contact Support →
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
