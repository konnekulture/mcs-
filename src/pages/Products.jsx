import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingCart, Search, Filter, Coffee, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/utils';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    let result = products;
    if (category !== 'All') {
      result = result.filter(p => p.category === category);
    }
    if (search) {
      result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    }
    setFilteredProducts(result);
  }, [category, search, products]);

  const fetchProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('products').select('*');
    if (data) {
      setProducts(data);
      setFilteredProducts(data);
    } else {
      // Mock data if database is empty for demo
      const mockData = [
        { id: 1, name: 'Velvet Espresso', description: 'A smooth, rich espresso with notes of chocolate and caramel.', price: 4.50, category: 'Espresso', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&auto=format&fit=crop&q=60' },
        { id: 2, name: 'Golden Latte', description: 'Handcrafted latte with silky microfoam and a touch of gold leaf.', price: 5.25, category: 'Latte', image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?w=800&auto=format&fit=crop&q=60' },
        { id: 3, name: 'Cold Brew Mist', description: '12-hour cold steeped coffee, served over crystal clear ice.', price: 4.75, category: 'Cold Brew', image: 'https://images.unsplash.com/photo-1517701604599-bb29b5650947?w=800&auto=format&fit=crop&q=60' },
        { id: 4, name: 'Flat White Platinum', description: 'Strong double shot with velvet milk, the connoisseur choice.', price: 5.50, category: 'Espresso', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=60' },
        { id: 5, name: 'Mocha Dream', description: 'Premium cocoa mixed with our signature roast.', price: 5.75, category: 'Latte', image: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=800&auto=format&fit=crop&q=60' },
        { id: 6, name: 'Caramel Macchiato', description: 'Layers of espresso and milk with vanilla and caramel drizzle.', price: 6.00, category: 'Latte', image: 'https://images.unsplash.com/photo-1485808191679-5f6333f37ca8?w=800&auto=format&fit=crop&q=60' },
      ];
      setProducts(mockData);
      setFilteredProducts(mockData);
    }
    setLoading(false);
  };

  const categories = ['All', 'Espresso', 'Latte', 'Cold Brew', 'Pastry'];

  return (
    <div className="bg-[#FDFCF0] min-h-screen py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#2D1B14] mb-4">Our Curated Menu</h1>
          <p className="text-gray-500 max-w-lg mx-auto">Discover our range of handcrafted beverages, sourced from the world&apos;s finest coffee regions.</p>
        </header>

        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
          <div className="flex items-center bg-white p-1 rounded-full shadow-sm border border-gray-100 overflow-x-auto max-w-full no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                  category === cat 
                    ? 'bg-[#2D1B14] text-white' 
                    : 'text-gray-400 hover:text-[#2D1B14]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search coffee..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full bg-white border border-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/20"
            />
          </div>
        </div>

        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#4B2C20]"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.length === 0 ? (
              <div className="col-span-full py-20 text-center text-gray-500">
                <Coffee className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p className="text-xl">No beverages matched your search.</p>
              </div>
            ) : (
              filteredProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-50 group flex flex-col"
                >
                  <Link to={`/products/${product.id}`} className="relative h-64 overflow-hidden block">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded-full flex items-center space-x-1 border border-gray-100 shadow-sm">
                      <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                      <span className="text-[10px] font-bold text-gray-800">4.9</span>
                    </div>
                    {product.stock === 0 && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <span className="text-white font-bold tracking-widest uppercase text-sm border-2 border-white px-4 py-1">Sold Out</span>
                      </div>
                    )}
                  </Link>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2">
                       <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-wider">{product.category}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#2D1B14] mb-2">{product.name}</h3>
                    <p className="text-gray-400 text-xs line-clamp-2 mb-6 leading-relaxed flex-grow">{product.description}</p>
                    <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                      <span className="text-xl font-bold text-[#4B2C20]">
                        {formatPrice(product.price)}
                      </span>
                      <button
                        onClick={() => addToCart(product)}
                        disabled={product.stock === 0}
                        className="p-3 bg-[#4B2C20] text-[#F5F5DC] rounded-full hover:bg-[#2D1B14] transition-all disabled:opacity-50 disabled:cursor-not-allowed group-hover:rotate-12"
                        title="Add to cart"
                      >
                        <ShoppingCart className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
