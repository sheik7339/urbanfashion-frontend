import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="bg-secondary min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=2000&auto=format&fit=crop" 
          alt="About UrbanFashion" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-4">Our Story</h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">Redefining urban style through sustainability and innovation.</p>
          </motion.div>
        </div>
      </div>

      {/* The Story Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent font-bold tracking-widest uppercase text-xs mb-4 block">Since 2023</span>
            <h2 className="text-4xl font-heading font-bold mb-6">More Than Just a Brand</h2>
            <p className="text-muted text-lg mb-6 leading-relaxed">
              In the heart of the concrete jungle, where the rhythm of the city never sleeps, UrbanFashion emerged. We are not just a brand; we are a movement born from the streets, inspired by the raw energy of urban life.
            </p>
            <p className="text-muted text-lg mb-6 leading-relaxed">
              From the graffiti-covered alleyways to the high-rise skylines, our designs reflect the duality of modern city living—bold yet functional, chaotic yet structured. We craft gear for the dreamers, the hustlers, and the creators who see the streets as their runway. This is fashion for those who dare to own their narrative.
            </p>
            <div className="h-1 w-20 bg-accent"></div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1000&auto=format&fit=crop" 
              alt="Fashion Design" 
              className="rounded-sm shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 w-full h-full border-2 border-primary -z-10 rounded-sm"></div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold mb-4">Our Core Values</h2>
            <p className="text-muted max-w-2xl mx-auto">The principles that guide every stitch, every design, and every decision we make.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Sustainability First",
                desc: "We use 100% organic cotton and recycled materials. Our packaging is biodegradable, and we offset our carbon footprint.",
                icon: "🌿"
              },
              {
                title: "Uncompromised Quality",
                desc: "Fast fashion isn't our style. We create durable, timeless pieces designed to last for years, not just a season.",
                icon: "💎"
              },
              {
                title: "Community Driven",
                desc: "We collaborate with local artists and designers, giving a platform to new voices in the urban fashion scene.",
                icon: "🤝"
              }
            ].map((val, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="text-4xl mb-4">{val.icon}</div>
                <h3 className="text-xl font-bold mb-3">{val.title}</h3>
                <p className="text-muted leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <h2 className="text-3xl font-bold mb-8">Ready to upgrade your style?</h2>
        <Link to="/" className="inline-block px-10 py-4 bg-primary text-white font-bold rounded-full hover:bg-accent transition-colors shadow-lg">
          Explore the Collection
        </Link>
      </section>
    </div>
  );
}
