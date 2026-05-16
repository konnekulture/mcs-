import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Coffee, Star, Clock, MapPin, ChevronRight, ArrowRight } from 'lucide-react';

export default function Home() {
  const featuredProducts = [
    { id: 1, name: 'Velvet Espresso', price: 4.50, category: 'Espresso', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&auto=format&fit=crop&q=60' },
    { id: 2, name: 'Golden Latte', price: 5.25, category: 'Latte', image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?w=800&auto=format&fit=crop&q=60' },
    { id: 3, name: 'Cold Brew Mist', price: 4.75, category: 'Cold Brew', image: 'https://images.unsplash.com/photo-1517701604599-bb29b5650947?w=800&auto=format&fit=crop&q=60' },
  ];

  const news = [
    { id: 1, title: 'Morning Joy: New Pastries Arriving!', date: 'May 15, 2024', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=60' },
    { id: 2, title: 'Summer Special: Ice Brew Festival', date: 'May 10, 2024', image: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=800&auto=format&fit=crop&q=60' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[#000] opacity-40 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&auto=format&fit=crop&q=80" 
          alt="Coffee Shop Background" 
          className="absolute inset-0 object-cover w-full h-full scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="container mx-auto px-6 relative z-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-[#F5F5DC]"
          >
            <span className="inline-block px-3 py-1 bg-[#D4AF37] text-[#2D1B14] rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              Now Open in Downtown
            </span>
            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              Crafting <span className="text-[#D4AF37]">Perfect</span> Moments In Every Cup.
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed font-light">
              Experience the art of premium coffee brewing. From single-origin beans to handcrafted lattes, we bring you the finest coffee experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/products" className="bg-[#D4AF37] text-[#2D1B14] px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center space-x-2">
                <span>View Menu</span>
                <ChevronRight className="h-5 w-5" />
              </Link>
              <Link to="/register" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-black transition-all flex items-center justify-center">
                Order Online
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-[#FDFCF0]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-[#4B2C20] text-sm font-bold uppercase tracking-widest mb-4">Our Classics</h2>
              <h3 className="text-4xl font-bold text-[#2D1B14]">Customer Favorites</h3>
            </div>
            <Link to="/products" className="group flex items-center text-[#4B2C20] font-bold hover:text-[#D4AF37] transition-colors">
              <span>View Full Menu</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredProducts.map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100"
              >
                <div className="h-72 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full flex items-center space-x-1 border border-gray-100">
                    <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-bold text-gray-800">4.9</span>
                  </div>
                </div>
                <div className="p-8">
                  <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-wider">{product.category}</span>
                  <h4 className="text-xl font-bold text-[#2D1B14] mb-2">{product.name}</h4>
                  <div className="flex justify-between items-center mt-6">
                    <span className="text-2xl font-bold text-[#4B2C20] underline decoration-[#D4AF37] decoration-2 underline-offset-4">
                      ${product.price.toFixed(2)}
                    </span>
                    <Link to={`/products/${product.id}`} className="p-3 bg-[#2D1B14] text-white rounded-full hover:bg-[#4B2C20] transition-colors">
                      <ChevronRight className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-[#2D1B14] text-[#F5F5DC] py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#4B2C20]/20 -skew-x-12 transform translate-x-20"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden border-8 border-[#4B2C20]">
                <img 
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&auto=format&fit=crop&q=80" 
                  alt="Brewing" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-[#D4AF37] text-[#2D1B14] p-10 rounded-3xl hidden md:block">
                <p className="text-4xl font-bold mb-1">10+</p>
                <p className="text-sm font-medium uppercase tracking-widest text-opacity-80">Years Excellence</p>
              </div>
            </div>
            <div className="space-y-8">
              <h2 className="text-[#D4AF37] text-sm font-bold uppercase tracking-widest">Our Philosophy</h2>
              <h3 className="text-5xl font-bold leading-tight">Mastering The Bean, Celebrating The Cup.</h3>
              <p className="text-gray-400 leading-relaxed text-lg font-light">
                We believe that great coffee is more than just a drink—it&apos;s a ritual. We source our beans ethically from sustainable farms and roast them in small batches to ensure maximum flavor profile.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-[#D4AF37]" />
                  <div>
                    <h5 className="font-bold text-white mb-1">Slow Roasting</h5>
                    <p className="text-sm text-gray-500">Perfecting flavor profiles</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-[#D4AF37]" />
                  <div>
                    <h5 className="font-bold text-white mb-1">Global Sourcing</h5>
                    <p className="text-sm text-gray-500">Single-origin beans</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-24 bg-[#FDFCF0]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-[#4B2C20] text-sm font-bold uppercase tracking-widest mb-4">Journal</h2>
            <h3 className="text-4xl font-bold text-[#2D1B14]">Latest Stories</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {news.map((item) => (
              <div key={item.id} className="group flex flex-col md:flex-row bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-100">
                <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
                   <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="md:w-1/2 p-8 flex flex-col justify-center">
                  <span className="text-gray-400 text-xs font-medium mb-2">{item.date}</span>
                  <h4 className="text-xl font-bold text-[#2D1B14] mb-4 group-hover:text-[#D4AF37] transition-colors leading-snug">
                    {item.title}
                  </h4>
                  <Link to="/news" className="text-sm font-bold text-[#4B2C20] flex items-center">
                    Read Story <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#D4AF37]">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-[#2D1B14] text-4xl md:text-5xl font-bold mb-8 transition-colors">Join The Coffee Culture.</h2>
          <p className="text-[#4B2C20] text-lg mb-10 font-medium">Get exclusive access to new roast releases, secret menu items, and brewing events.</p>
          <form className="flex flex-col sm:flex-row gap-4 justify-center">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-white px-8 py-4 rounded-full w-full sm:w-auto min-w-[300px] focus:outline-none placeholder-gray-400"
            />
            <button className="bg-[#2D1B14] text-white px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
