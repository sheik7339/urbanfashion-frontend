import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Loader from '../components/Loader';
import api from '../api';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Checkout() {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const navigate = useNavigate();

  // Your UPI ID - You can change this to your actual UPI ID
  const MERCHANT_UPI_ID = 'sh1234567@slc'; // Your UPI ID

  useEffect(() => {
    const createOrder = async () => {
      try {
        const cartRes = await api.get('cart/');
        const cartItems = cartRes.data;
        
        if (cartItems.length === 0) {
          setLoading(false);
          toast.error('Your cart is empty');
          navigate('/cart');
          return;
        }

        const orderPayload = {
          items: cartItems.map(item => ({
            product_id: item.product.id,
            size: item.size,
            quantity: item.quantity
          }))
        };

        const orderRes = await api.post('orders/', orderPayload);
        setOrder(orderRes.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        toast.error('Failed to create order');
        setLoading(false);
      }
    };
    createOrder();
  }, [navigate]);

  useEffect(() => {
    if (order && showPayment) {
      generateUpiQrCode();
    }
  }, [order, showPayment]);

  const generateUpiQrCode = () => {
    if (!order) return;
    
    // UPI Payment URL Format
    const upiUrl = `upi://pay?pa=${MERCHANT_UPI_ID}&pn=UrbanFashion&am=${order.total_amount}&cu=INR&tn=Order%23${order.id}`;
    
    // Generate QR Code using Google Charts API
    const qrUrl = `https://chart.googleapis.com/chart?chs=300x300&cht=qr&chl=${encodeURIComponent(upiUrl)}&choe=UTF-8`;
    setQrCodeUrl(qrUrl);
    setUpiId(MERCHANT_UPI_ID);
  };

  const handlePaymentConfirmation = async () => {
    try {
      // In a real scenario, you would verify payment on backend
      // For now, we'll update the order status
      await api.patch(`orders/${order.id}/`, { 
        status: 'processing',
        payment_method: 'UPI'
      });
      
      setPaymentConfirmed(true);
      
      toast.custom((t) => (
        <div
          className={`${
            t.visible ? 'animate-enter' : 'animate-leave'
          } max-w-md w-full bg-[#1a1a1a] shadow-lg rounded-none pointer-events-auto flex ring-1 ring-[#D4AF37]`}
        >
          <div className="flex-1 w-0 p-4">
            <div className="flex items-start">
              <div className="flex-shrink-0 pt-0.5">
                <span className="text-2xl">✨</span>
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-[#D4AF37] uppercase tracking-widest">
                  Payment Received
                </p>
                <p className="mt-1 text-sm text-gray-300">
                  Your order has been confirmed. We'll start processing it immediately.
                </p>
              </div>
            </div>
          </div>
        </div>
      ), { duration: 5000 });

      // Clear cart
      const cartRes = await api.get('cart/');
      for (const item of cartRes.data) {
        await api.delete(`cart/${item.id}/`);
      }

      setTimeout(() => {
        navigate(`/order/${order.id}`);
      }, 2000);
    } catch (err) {
      console.error(err);
      toast.error('Failed to confirm payment. Please contact support.');
    }
  };

  if (loading) return <Loader />;
  if (!order) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Unable to create order</h2>
        <button 
          onClick={() => navigate('/cart')}
          className="px-6 py-3 bg-primary text-white rounded-full hover:bg-accent transition-colors"
        >
          Return to Cart
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-secondary py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-primary text-white p-8">
            <h1 className="text-3xl font-heading font-bold mb-2">Checkout</h1>
            <p className="text-gray-300">Complete your order</p>
          </div>

          {!showPayment ? (
            <div className="p-8">
              {/* Order Summary */}
              <div className="mb-8">
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                <div className="space-y-4">
                  {order.items.map(item => (
                    <div key={item.id} className="flex justify-between items-center border-b pb-4">
                      <div className="flex items-center space-x-4">
                        {item.product.image && (
                          <img 
                            src={item.product.image} 
                            alt={item.product.title} 
                            className="w-20 h-20 object-cover rounded"
                          />
                        )}
                        <div>
                          <p className="font-medium">{item.product.title}</p>
                          <p className="text-sm text-gray-500">Size: {item.size} | Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="font-bold">₹{item.price}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total */}
              <div className="bg-gray-50 p-6 rounded-lg mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold">Total Amount</span>
                  <span className="text-3xl font-bold text-primary">₹{order.total_amount.toFixed(2)}</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">Order ID: #{order.id}</p>
              </div>

              {/* Proceed to Payment */}
              <button
                onClick={() => setShowPayment(true)}
                className="w-full bg-primary text-white py-4 rounded-full font-bold text-lg hover:bg-accent transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Proceed to Payment
              </button>
            </div>
          ) : (
            <div className="p-8">
              {!paymentConfirmed ? (
                <>
                  {/* Payment Method Selection */}
                  <div className="mb-8">
                    <h2 className="text-xl font-bold mb-4">Select Payment Method</h2>
                    <div className="grid grid-cols-1 gap-4">
                      <div 
                        onClick={() => setPaymentMethod('upi')}
                        className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                          paymentMethod === 'upi' 
                            ? 'border-primary bg-primary/5' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="text-3xl">📱</div>
                            <div>
                              <p className="font-bold">UPI Payment</p>
                              <p className="text-sm text-gray-500">Pay using any UPI app</p>
                            </div>
                          </div>
                          {paymentMethod === 'upi' && (
                            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                              <span className="text-white text-sm">✓</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* UPI Payment Section */}
                  {paymentMethod === 'upi' && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg p-8 mb-8"
                    >
                      <h3 className="text-lg font-bold mb-6 text-center">Scan QR Code to Pay</h3>
                      
                      {/* QR Code */}
                      <div className="flex justify-center mb-6">
                        <div className="bg-white p-6 rounded-lg shadow-lg">
                          {qrCodeUrl ? (
                            <img 
                              src={qrCodeUrl} 
                              alt="UPI QR Code" 
                              className="w-64 h-64"
                            />
                          ) : (
                            <div className="w-64 h-64 flex items-center justify-center bg-gray-100">
                              <Loader />
                            </div>
                          )}
                        </div>
                      </div>

                      {/* UPI ID */}
                      <div className="text-center mb-6">
                        <p className="text-sm text-gray-600 mb-2">Or pay directly to UPI ID:</p>
                        <div className="bg-white rounded-lg p-4 inline-block shadow">
                          <p className="font-mono font-bold text-lg">{upiId}</p>
                        </div>
                      </div>

                      {/* Amount */}
                      <div className="text-center mb-6">
                        <p className="text-sm text-gray-600 mb-1">Amount to Pay</p>
                        <p className="text-3xl font-bold text-primary">₹{order.total_amount.toFixed(2)}</p>
                      </div>

                      {/* Instructions */}
                      <div className="bg-white rounded-lg p-6 mb-6">
                        <h4 className="font-bold mb-3">Payment Instructions:</h4>
                        <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
                          <li>Open any UPI app (Google Pay, PhonePe, Paytm, etc.)</li>
                          <li>Scan the QR code or enter the UPI ID manually</li>
                          <li>Verify the amount: ₹{order.total_amount.toFixed(2)}</li>
                          <li>Complete the payment</li>
                          <li>Click "I Have Paid" button below</li>
                        </ol>
                      </div>

                      {/* Confirm Payment Button */}
                      <button
                        onClick={handlePaymentConfirmation}
                        className="w-full bg-accent text-white py-4 rounded-full font-bold text-lg hover:bg-accent/90 transition-all duration-300 shadow-lg"
                      >
                        I Have Paid ₹{order.total_amount.toFixed(2)}
                      </button>

                      <p className="text-xs text-center text-gray-500 mt-4">
                        Note: Please ensure payment is completed before clicking the button
                      </p>
                    </motion.div>
                  )}

                  {/* Back Button */}
                  <button
                    onClick={() => setShowPayment(false)}
                    className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-full font-bold hover:bg-gray-50 transition-colors"
                  >
                    Back to Order Summary
                  </button>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="text-6xl mb-4">🎉</div>
                  <h2 className="text-3xl font-bold mb-4">Payment Confirmed!</h2>
                  <p className="text-gray-600 mb-8">Redirecting to order tracking...</p>
                  <Loader />
                </motion.div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
