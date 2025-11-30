import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import toast from 'react-hot-toast';

export default function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('register/', formData);
      
      // Luxury success notification
      toast.custom((t) => (
        <div
          className={`${
            t.visible ? 'animate-enter' : 'animate-leave'
          } max-w-md w-full bg-[#1a1a1a] shadow-lg rounded-none pointer-events-auto flex ring-1 ring-[#D4AF37]`}
        >
          <div className="flex-1 w-0 p-4">
            <div className="flex items-start">
              <div className="flex-shrink-0 pt-0.5">
                <span className="text-2xl">🎉</span>
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-[#D4AF37] uppercase tracking-widest">
                  Account Created Successfully
                </p>
                <p className="mt-1 text-sm text-gray-300">
                  Welcome to UrbanFashion! Please login to continue.
                </p>
              </div>
            </div>
          </div>
        </div>
      ), { duration: 3000 });
      
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      console.error(err);
      
      // Luxury error notification
      toast.custom((t) => (
        <div
          className={`${
            t.visible ? 'animate-enter' : 'animate-leave'
          } max-w-md w-full bg-[#1a1a1a] shadow-lg rounded-none pointer-events-auto flex ring-1 ring-red-500`}
        >
          <div className="flex-1 w-0 p-4">
            <div className="flex items-start">
              <div className="flex-shrink-0 pt-0.5">
                <span className="text-2xl">❌</span>
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-red-400 uppercase tracking-widest">
                  Registration Failed
                </p>
                <p className="mt-1 text-sm text-gray-300">
                  {err.response?.data?.username?.[0] || err.response?.data?.email?.[0] || 'Username or email already exists. Please try again.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      ), { duration: 4000 });
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-heading text-center mb-6">Register</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-primary">Username</label>
            <input
              type="text"
              name="username"
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-cta focus:border-cta"
              value={formData.username}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary">Email</label>
            <input
              type="email"
              name="email"
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-cta focus:border-cta"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary">Password</label>
            <input
              type="password"
              name="password"
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-cta focus:border-cta"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          <button
            type="submit"
            className="w-full bg-cta text-secondary py-2 rounded-md font-bold hover:bg-primary transition-colors"
          >
            Create Account
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-cta font-bold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
