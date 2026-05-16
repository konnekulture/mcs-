import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ChevronLeft, 
  ShoppingCart, 
  Plus, 
  Minus, 
  Star, 
  Clock, 
  Truck, 
  ShieldCheck,
  Coffee
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/utils';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (data) {
      setProduct(data);
    } else {
      // Mock fallback
      const mockProducts = [
        { id: 1, name: 'Velvet Espresso', description: 'A smooth, rich espresso with notes of chocolate and caramel. Our Velvet Espresso is sourced from the volcanic soils of Guatemala, roasted slowly to bring out a naturally sweet profile with zero bitterness.', price: 4.50, category: 'Espresso', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&auto=format&fit=crop&q=60', stock: 15 },
        { id: 2, name: 'Golden Latte', description: 'Handcrafted latte with silky microfoam and a touch of gold leaf. Experience the luxury of real edible gold combined with our signature house blend and cream-rich milk.', price: 5.25, category: 'Latte', image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?w=800&auto=format&fit=crop&q=60', stock: 10 },
        { id: 3, name: 'Cold Brew Mist', description: '12-hour cold steeped coffee, served over crystal clear ice. Crisp, refreshing, and surprisingly strong. Notes of citrus and floral jasmine.', price: 4.75, category: 'Cold Brew', image: 'https://images.unsplash.com/photo-1517701604599-bb29b5650947?w=800&auto=format&fit=crop&q=60', stock: 20 },
      ];
      const found = mockProducts.find(p => p.id === parseInt(id));
      if (found) setProduct(found);
    }
    setLoading(false);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    // Visual feedback
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-[#FDFCF0]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#4B2C20]"></div>
    </div>
  );

  if (!product) return (
    <div className="h-screen flex flex-col items-center justify-center bg-[#FDFCF0]">
      <Coffee className="h-16 w-16 text-gray-300 mb-4" />
      <h2 className="text-2xl font-bold text-[#2D1B14] mb-4">Product Not Found</h2>
      <Link to="/products" className="text-[#4B2C20] underline font-bold underline-offset-4">Back to Menu</Link>
    </div>
  );

  return (
    <div className="bg-[#FDFCF0] min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-gray-500 hover:text-[#2D1B14] mb-12 group transition-colors"
        >
          <ChevronLeft className="h-5 w-5 mr-1 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to Shop</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="aspect-square bg-white rounded-[40px] overflow-hidden shadow-xl border border-gray-100">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-[#2D1B14] text-white p-6 rounded-3xl shadow-lg border-4 border-[#FDFCF0] hidden md:block">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-[#D4AF37]" />
                <span className="text-sm font-bold tracking-wide">Ready in 5-10 min</span>
              </div>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="mb-8">
              <div className="flex items-center space-x-2 mb-4">
                <span className="px-3 py-1 bg-[#F5F5DC] text-[#4B2C20] rounded-full text-xs font-bold uppercase tracking-widest border border-[#4B2C20]/10">
                  {product.category}
                </span>
                <div className="flex items-center bg-white px-2 py-1 rounded-full shadow-sm border border-gray-100">
                  <Star className="h-3 w-3 text-yellow-500 fill-yellow-500 mr-1" />
                  <span className="text-xs font-bold">4.9 (124 reviews)</span>
                </div>
              </div>
              <h1 className="text-5xl font-bold text-[#2D1B14] mb-6 leading-tight">{product.name}</h1>
              <p className="text-3xl font-bold text-[#4B2C20] md:text-4xl underline decoration-[#D4AF37] decoration-4 underline-offset-8">
                {formatPrice(product.price)}
              </p>
            </div>

            <div className="bg-white/50 rounded-3xl p-8 mb-10 border border-white">
              <h3 className="text-[#2D1B14] font-bold mb-4 uppercase tracking-wider text-sm">Description</h3>
              <p className="text-gray-500 leading-relaxed font-light text-lg">
                {product.description}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-6 mb-12">
              <div className="flex items-center bg-white rounded-full p-2 border border-gray-100 shadow-sm self-start">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-[#F5F5DC] rounded-full transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:bg-[#F5F5DC] rounded-full transition-colors text-[#4B2C20]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button 
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="bg-[#2D1B14] text-white px-10 py-5 rounded-full font-bold text-lg flex-grow flex items-center justify-center space-x-3 hover:scale-[1.02] active:scale-100 transition-all shadow-lg hover:shadow-[#2D1B14]/20 disabled:opacity-50"
              >
                <ShoppingCart className="h-6 w-6" />
                <span>Add to Cart — {formatPrice(product.price * quantity)}</span>
              </button>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-2 gap-4 border-t border-gray-200 pt-10">
              <div className="flex items-center space-x-3">
                <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100">
                  <Truck className="h-5 w-5 text-[#4B2C20]" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-[#2D1B14]">Free Pickup</h5>
                  <p className="text-xs text-gray-500">Available at any store</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100">
                  <ShieldCheck className="h-5 w-5 text-[#4B2C20]" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-[#2D1B14]">Quality Brew</h5>
                  <p className="text-xs text-gray-500">Sourced ethically</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
