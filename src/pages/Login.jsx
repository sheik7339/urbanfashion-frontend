import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import toast from 'react-hot-toast';

export default function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('token/', formData);
      localStorage.setItem('access_token', res.data.access);
      localStorage.setItem('refresh_token', res.data.refresh);

      // Luxury success notification
      toast.custom((t) => (
        <div
          className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-md w-full bg-[#1a1a1a] shadow-lg rounded-none pointer-events-auto flex ring-1 ring-[#D4AF37]`}
        >
          <div className="flex-1 w-0 p-4">
            <div className="flex items-start">
              <div className="flex-shrink-0 pt-0.5">
                <span className="text-2xl">✨</span>
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-[#D4AF37] uppercase tracking-widest">
                  Welcome Back
                </p>
                <p className="mt-1 text-sm text-gray-300">
                  You have successfully logged in to your account.
                </p>
              </div>
            </div>
          </div>
        </div>
      ), { duration: 3000 });

      setTimeout(() => navigate('/'), 1000);
    } catch (err) {
      console.error(err);

      // Luxury error notification
      toast.custom((t) => (
        <div
          className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-md w-full bg-[#1a1a1a] shadow-lg rounded-none pointer-events-auto flex ring-1 ring-red-500`}
        >
          <div className="flex-1 w-0 p-4">
            <div className="flex items-start">
              <div className="flex-shrink-0 pt-0.5">
                <span className="text-2xl">❌</span>
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-red-400 uppercase tracking-widest">
                  Login Failed
                </p>
                <p className="mt-1 text-sm text-gray-300">
                  Invalid username or password. Please try again.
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
        <h2 className="text-3xl font-heading text-center mb-6">Login</h2>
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
            Sign In
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-cta font-bold hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
