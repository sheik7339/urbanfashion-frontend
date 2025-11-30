import React, { useEffect, useState } from 'react';
import api from '../api';
import Loader from '../components/Loader';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [prodRes, ordRes] = await Promise.all([
        api.get('products/'),
        api.get('orders/')
      ]);
      setProducts(prodRes.data);
      setOrders(ordRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await api.delete(`products/${id}/`);
      setProducts(products.filter(p => p.id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete product');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-heading mb-6">Admin Dashboard</h1>
      
      <div className="flex space-x-4 mb-6 border-b">
        <button
          className={`pb-2 ${activeTab === 'products' ? 'border-b-2 border-cta font-bold' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          Products
        </button>
        <button
          className={`pb-2 ${activeTab === 'orders' ? 'border-b-2 border-cta font-bold' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          Orders
        </button>
      </div>

      {activeTab === 'products' && (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-secondary border">
            <thead>
              <tr className="border-b">
                <th className="p-3 text-left">ID</th>
                <th className="p-3 text-left">Title</th>
                <th className="p-3 text-left">Price</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id} className="border-b hover:bg-accent/10">
                  <td className="p-3">{product.id}</td>
                  <td className="p-3">{product.title}</td>
                  <td className="p-3">${product.price}</td>
                  <td className="p-3">
                    <button 
                      onClick={() => handleDeleteProduct(product.id)}
                      className="text-red-500 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-secondary border">
            <thead>
              <tr className="border-b">
                <th className="p-3 text-left">ID</th>
                <th className="p-3 text-left">User</th>
                <th className="p-3 text-left">Total</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id} className="border-b hover:bg-accent/10">
                  <td className="p-3">{order.id}</td>
                  <td className="p-3">{order.user?.email || 'N/A'}</td>
                  <td className="p-3">${order.total_amount}</td>
                  <td className="p-3 capitalize">{order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
