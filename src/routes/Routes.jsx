import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Category from '../pages/Category';
import Product from '../pages/Product';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Profile from '../pages/Profile';
import OrderTracking from '../pages/OrderTracking';
import AdminDashboard from '../pages/AdminDashboard';
import Contact from '../pages/Contact';
import About from '../pages/About';
import SearchResults from '../pages/SearchResults';
import Wishlist from '../pages/Wishlist';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/search" element={<SearchResults />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/men" element={<Category />} />
      <Route path="/women" element={<Category />} />
      <Route path="/kids" element={<Category />} />
      <Route path="/product/:id" element={<Product />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/order/:id" element={<OrderTracking />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}
