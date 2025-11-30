import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../api';
import Loader from '../components/Loader';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('orders');
  const [profileData, setProfileData] = useState({
    phone: '',
    address: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [userRes, ordersRes] = await Promise.all([
        api.get('users/'),
        api.get('orders/')
      ]);
      const userData = userRes.data[0];
      setUser(userData);
      setOrders(ordersRes.data);
      if (userData.profile) {
        setProfileData({
          phone: userData.profile.phone || '',
          address: userData.profile.address || '',
        });
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      if (!user.profile || !user.profile.id) {
        toast.error("Profile not found");
        return;
      }

      await api.patch(`profile/${user.profile.id}/`, profileData);
      
      toast.custom((t) => (
        <div
          className={`${
            t.visible ? 'animate-enter' : 'animate-leave'
          } max-w-md w-full bg-[#1a1a1a] shadow-lg rounded-none pointer-events-auto flex ring-1 ring-[#D4AF37]`}
        >
          <div className="flex-1 w-0 p-4">
            <div className="flex items-start">
              <div className="flex-shrink-0 pt-0.5">
                <span className="text-2xl">✓</span>
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-[#D4AF37] uppercase tracking-widest">
                  Profile Updated
                </p>
                <p className="mt-1 text-sm text-gray-300">
                  Your information has been saved successfully.
                </p>
              </div>
            </div>
          </div>
        </div>
      ), { duration: 3000 });

      setIsEditing(false);
      fetchData();
    } catch (err) {
      console.error(err);
      toast.error('Failed to update profile');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      processing: 'bg-blue-100 text-blue-800 border-blue-300',
      shipped: 'bg-purple-100 text-purple-800 border-purple-300',
      delivered: 'bg-green-100 text-green-800 border-green-300',
      canceled: 'bg-red-100 text-red-800 border-red-300',
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const getOrderStats = () => {
    const total = orders.length;
    const delivered = orders.filter(o => o.status === 'delivered').length;
    const pending = orders.filter(o => ['pending', 'processing', 'shipped'].includes(o.status)).length;
    const totalSpent = orders.reduce((sum, o) => sum + parseFloat(o.total_amount), 0);
    return { total, delivered, pending, totalSpent };
  };

  if (loading) return <Loader />;
  if (!user) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Please login to view profile</h2>
        <Link to="/login" className="px-6 py-3 bg-primary text-white rounded-full hover:bg-accent transition-colors">
          Go to Login
        </Link>
      </div>
    </div>
  );

  const stats = getOrderStats();

  return (
    <div className="min-h-screen bg-secondary py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-heading font-bold mb-2">My Account</h1>
          <p className="text-muted">Manage your profile and view your orders</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Orders', value: stats.total, icon: '📦', color: 'from-blue-500 to-blue-600' },
            { label: 'Delivered', value: stats.delivered, icon: '✅', color: 'from-green-500 to-green-600' },
            { label: 'In Progress', value: stats.pending, icon: '🚚', color: 'from-yellow-500 to-yellow-600' },
            { label: 'Total Spent', value: `₹${stats.totalSpent.toFixed(0)}`, icon: '💰', color: 'from-purple-500 to-purple-600' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-gradient-to-br ${stat.color} text-white rounded-lg p-6 shadow-lg`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl">{stat.icon}</span>
                <span className="text-3xl font-bold">{stat.value}</span>
              </div>
              <p className="text-sm opacity-90">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-4 flex items-center justify-center text-white text-4xl font-bold">
                  {user.username.charAt(0).toUpperCase()}
                </div>
                <h2 className="text-2xl font-bold mb-1">{user.username}</h2>
                <p className="text-gray-500 text-sm">{user.email}</p>
                {user.profile?.is_verified && (
                  <span className="inline-block bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full mt-2 border border-green-300">
                    ✓ Verified Account
                  </span>
                )}
              </div>

              <div className="border-t pt-6">
                {!isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Phone</p>
                      <p className="font-medium">{user.profile?.phone || 'Not provided'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Address</p>
                      <p className="font-medium">{user.profile?.address || 'Not provided'}</p>
                    </div>
                    <button 
                      onClick={() => setIsEditing(true)}
                      className="w-full mt-4 border-2 border-primary text-primary py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-all duration-300"
                    >
                      Edit Profile
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    <div>
                      <label className="block text-xs text-gray-500 uppercase tracking-wider mb-2">Phone</label>
                      <input
                        type="text"
                        className="w-full border-2 border-gray-200 rounded-lg p-3 focus:border-primary focus:outline-none transition-colors"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                        placeholder="Enter phone number"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 uppercase tracking-wider mb-2">Address</label>
                      <textarea
                        className="w-full border-2 border-gray-200 rounded-lg p-3 focus:border-primary focus:outline-none transition-colors"
                        value={profileData.address}
                        onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                        placeholder="Enter your address"
                        rows="3"
                      />
                    </div>
                    <div className="flex space-x-2">
                      <button 
                        type="submit"
                        className="flex-1 bg-primary text-white py-3 rounded-full font-bold hover:bg-accent transition-colors"
                      >
                        Save
                      </button>
                      <button 
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="flex-1 border-2 border-gray-300 py-3 rounded-full font-bold hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>

          {/* Orders Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-heading font-bold">Order History</h2>
                <span className="text-sm text-gray-500">{orders.length} total orders</span>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🛍️</div>
                  <p className="text-gray-500 mb-6">No orders yet</p>
                  <Link 
                    to="/" 
                    className="inline-block px-6 py-3 bg-primary text-white rounded-full font-bold hover:bg-accent transition-colors"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order, idx) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="border-2 border-gray-100 rounded-lg p-6 hover:border-primary transition-colors"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="font-bold text-lg">Order #{order.id}</p>
                          <p className="text-sm text-gray-500">
                            {new Date(order.created_at).toLocaleDateString('en-IN', { 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </p>
                        </div>
                        <span className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border-2 ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </div>

                      <div className="space-y-3 mb-4">
                        {order.items.map(item => (
                          <div key={item.id} className="flex items-center justify-between text-sm">
                            <div className="flex items-center space-x-3">
                              {item.product.image && (
                                <img 
                                  src={item.product.image} 
                                  alt={item.product.title} 
                                  className="w-12 h-12 object-cover rounded"
                                />
                              )}
                              <div>
                                <p className="font-medium">{item.product.title}</p>
                                <p className="text-gray-500 text-xs">Qty: {item.quantity} | Size: {item.size}</p>
                              </div>
                            </div>
                            <span className="font-bold">₹{item.price}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-4 border-t flex justify-between items-center">
                        <div>
                          <span className="text-sm text-gray-500">Total Amount</span>
                          <p className="font-bold text-xl text-primary">₹{order.total_amount}</p>
                        </div>
                        <Link 
                          to={`/order/${order.id}`} 
                          className="px-6 py-2 bg-primary text-white rounded-full font-bold hover:bg-accent transition-colors flex items-center space-x-2"
                        >
                          <span>Track Order</span>
                          <span>→</span>
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
