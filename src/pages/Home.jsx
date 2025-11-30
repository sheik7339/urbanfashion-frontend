import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import axios from '../api';
import { ArrowRightIcon } from '@heroicons/react/outline';
import toast from 'react-hot-toast';

export default function Home() {
  const [featured, setFeatured] = React.useState([]);
  const [bestSellers, setBestSellers] = React.useState([]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const email = e.target.elements.email.value;
    if (!email) return;
    
    toast.custom((t) => (
      <div
        className={`${
          t.visible ? 'animate-enter' : 'animate-leave'
        } max-w-md w-full bg-[#1a1a1a] shadow-lg rounded-none pointer-events-auto flex ring-1 ring-[#D4AF37]`}
      >
        <div className="flex-1 w-0 p-4">
          <div className="flex items-start">
            <div className="flex-shrink-0 pt-0.5">
              <span className="text-2xl">👑</span>
            </div>
            <div className="ml-3 flex-1">
              <p className="text-sm font-medium text-[#D4AF37] uppercase tracking-widest">
                Welcome to the Elite
              </p>
              <p className="mt-1 text-sm text-gray-300">
                You have successfully joined our exclusive circle. Prepare for a world of unparalleled style.
              </p>
            </div>
          </div>
        </div>
      </div>
    ), { duration: 5000 });
    
    e.target.reset();
  };

  React.useEffect(() => {
    // fetch featured products
    axios.get('products/featured/').then((res) => setFeatured(res.data));
    // fetch best sellers (simple first 8 products)
    axios.get('products/', { params: { limit: 8 } }).then((res) => setBestSellers(res.data.results || res.data));
  }, []);

  const categories = [
    { 
      name: 'Men', 
      image: 'https://plus.unsplash.com/premium_photo-1727942419945-1908baae3c8e?q=80&w=800&auto=format&fit=crop',
      link: '/men' 
    },
    { 
      name: 'Women', 
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop', 
      link: '/women' 
    },
    { 
      name: 'Kids', 
      image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=800&auto=format&fit=crop',
      link: '/kids' 
    },
  ];

  return (
    <div className="bg-secondary">
      <HeroSection />
      
      {/* Marquee Section */}
      <div className="bg-primary text-white py-4 overflow-hidden relative z-20">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="whitespace-nowrap flex space-x-12 items-center"
        >
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-sm font-bold tracking-[0.2em] uppercase flex items-center">
              Premium Quality <span className="mx-6 text-accent">•</span> 
              Sustainable Fashion <span className="mx-6 text-accent">•</span> 
              Urban Design
            </span>
          ))}
        </motion.div>
      </div>

      {/* Categories Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent font-bold tracking-widest uppercase text-xs mb-2 block">Collections</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">Curated Categories</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Link to={cat.link} className="group relative block h-[500px] overflow-hidden">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/800x1000?text=' + cat.name; }} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 w-full p-8 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-4xl font-heading font-bold mb-2">{cat.name}</h3>
                  <div className="flex items-center text-sm font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    Shop Now <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-24 bg-surface overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-sm">
                <img 
                  src="https://images.unsplash.com/photo-1507120410856-1f35574c3b45?q=80&w=1000&auto=format&fit=crop" 
                  alt="Brand Story" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-accent/10 -z-10 rounded-full blur-3xl" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-accent font-bold tracking-widest uppercase text-xs mb-4 block">Our Philosophy</span>
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 leading-tight">
                Crafting the Future of <br />
                <span className="italic font-serif text-gray-500">Urban Elegance.</span>
              </h2>
              <p className="text-muted text-lg mb-8 leading-relaxed">
                We believe that style is a form of self-expression. Our collections are designed for those who dare to stand out, blending contemporary aesthetics with timeless comfort. Every piece tells a story of quality, sustainability, and passion.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                  <h4 className="text-3xl font-bold text-primary mb-1">100%</h4>
                  <p className="text-sm text-muted uppercase tracking-wider">Sustainable Cotton</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-primary mb-1">50k+</h4>
                  <p className="text-sm text-muted uppercase tracking-wider">Happy Customers</p>
                </div>
              </div>
              <Link to="/about" className="inline-block border-b border-primary pb-1 font-bold hover:text-accent hover:border-accent transition-colors">
                Read Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-accent font-bold tracking-widest uppercase text-xs mb-2 block">Selected for You</span>
              <h2 className="text-4xl font-heading font-bold">Featured Drops</h2>
            </div>
            <Link to="/new-arrivals" className="hidden md:flex items-center text-primary font-bold hover:text-accent transition-colors group">
              View All <ArrowRightIcon className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12">
            {featured.length > 0 ? featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            )) : (
              <p className="col-span-full text-center text-muted">Loading featured products...</p>
            )}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <span className="text-accent font-bold tracking-widest uppercase text-xs mb-6 block">Testimonials</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-12">"The quality is unmatched. UrbanFashion has completely redefined my wardrobe."</h2>
          <div className="flex items-center justify-center space-x-4">
            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80" alt="User" className="w-12 h-12 rounded-full border-2 border-accent" />
            <div className="text-left">
              <p className="font-bold text-lg">Alex Morgan</p>
              <p className="text-gray-400 text-sm">Verified Buyer</p>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-bold tracking-widest uppercase text-xs mb-2 block">Community Favorites</span>
          <h2 className="text-4xl font-heading font-bold">Best Sellers</h2>
        </div>
        
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          {bestSellers.length > 0 ? bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          )) : (
            <p className="col-span-full text-center text-muted">Loading best sellers...</p>
          )}
        </div>
        
        <div className="mt-20 text-center">
          <Link to="/new-arrivals" className="inline-flex items-center justify-center px-10 py-4 bg-primary text-white font-bold rounded-full hover:bg-accent transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Shop All Best Sellers
          </Link>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-primary text-white px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Join the Movement</h2>
          <p className="text-gray-400 mb-8 text-lg">Sign up for exclusive offers, early access to new collections, and style tips.</p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input 
              name="email"
              type="email" 
              required
              placeholder="Enter your email" 
              className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors"
            />
            <button type="submit" className="px-8 py-4 bg-accent text-white font-bold rounded-full hover:bg-accent/90 transition-colors shadow-lg shadow-accent/25">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
