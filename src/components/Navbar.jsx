import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCartIcon, UserIcon, MenuIcon, XIcon, SearchIcon } from '@heroicons/react/outline';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to search page (placeholder for now)
      console.log('Searching for:', searchQuery);
      // navigate(`/search?q=${searchQuery}`); 
      setSearchQuery('');
      setIsSearchOpen(false);
    }
  };

  const navLinks = [
    { name: 'Home', to: '/' },
    { name: 'Men', to: '/men' },
    { name: 'Women', to: '/women' },
    { name: 'Kids', to: '/kids' },
    { name: 'Contact Us', to: '/contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'glass py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-heading font-bold tracking-tighter text-black">
              URBAN<span className="text-accent">FASHION</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                className={`text-sm font-medium transition-colors uppercase tracking-wide ${
                  location.pathname === link.to ? 'text-accent font-bold' : 'text-primary hover:text-accent'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Icons & Search */}
          <div className="hidden md:flex items-center space-x-6 h-full">
            {/* Search Bar */}
            <div className="relative flex items-center">
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.form
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 200, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    onSubmit={handleSearch}
                    className="absolute right-8 top-1/2 -translate-y-1/2"
                  >
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search..."
                      className="w-full bg-white/80 border border-gray-200 rounded-full py-1 px-4 text-sm focus:outline-none focus:border-accent backdrop-blur-sm"
                      autoFocus
                    />
                  </motion.form>
                )}
              </AnimatePresence>
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="text-primary hover:text-accent transition-colors flex items-center justify-center"
              >
                <SearchIcon className="h-6 w-6" />
              </button>
            </div>

            <Link to="/login" className="text-primary hover:text-accent transition-colors flex items-center" title="Login">
              <UserIcon className="h-6 w-6" />
            </Link>
            
            <Link to="/cart" className="relative text-primary hover:text-accent transition-colors flex items-center" title="Cart">
              <ShoppingCartIcon className="h-6 w-6" />
              {/* Only show badge if cart has items (logic to be connected to state later) */}
              {/* <span className="absolute -top-1 -right-1 bg-accent text-white text-xs w-4 h-4 flex items-center justify-center rounded-full animate-bounce">
                0
              </span> */}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setOpen(!open)} className="text-primary">
              {open ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="mb-4">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full bg-surface border-none rounded-lg py-3 px-4 text-sm focus:ring-1 focus:ring-accent"
                  />
                  <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <SearchIcon className="h-5 w-5" />
                  </button>
                </div>
              </form>

              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  className="block px-3 py-3 text-base font-medium text-primary hover:bg-surface rounded-lg"
                  onClick={() => setOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="border-t border-gray-100 my-2 pt-2">
                <Link
                  to="/login"
                  className="block px-3 py-3 text-base font-medium text-primary hover:bg-surface rounded-lg"
                  onClick={() => setOpen(false)}
                >
                  Account
                </Link>
                <Link
                  to="/cart"
                  className="block px-3 py-3 text-base font-medium text-primary hover:bg-surface rounded-lg"
                  onClick={() => setOpen(false)}
                >
                  Cart (2)
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
