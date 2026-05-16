import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ChevronLeft, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/utils';

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, getItemCount } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 bg-[#FDFCF0]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="bg-white p-10 rounded-full inline-block shadow-sm border border-gray-100 mb-8">
            <ShoppingBag className="h-20 w-20 text-gray-200" />
          </div>
          <h2 className="text-3xl font-bold text-[#2D1B14] mb-4 text-underline">Your cart is empty.</h2>
          <p className="text-gray-500 mb-10 max-w-md mx-auto">Looks like you haven&apos;t added any delicious beverages yet. Head back to the menu to find your perfect cup.</p>
          <Link to="/products" className="bg-[#2D1B14] text-white px-10 py-4 rounded-full font-bold hover:scale-105 transition-all inline-flex items-center space-x-2">
            <ArrowRight className="h-5 w-5" />
            <span>Browse Products</span>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#FDFCF0] min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Cart Items */}
          <div className="flex-grow">
            <div className="flex items-center justify-between mb-10 pb-6 border-b border-gray-200">
               <h1 className="text-4xl font-bold text-[#2D1B14]">Your Selection</h1>
               <span className="text-gray-400 font-bold uppercase tracking-widest text-xs">{getItemCount()} Items</span>
            </div>

            <div className="space-y-6">
              <AnimatePresence>
                {cartItems.map((item) => (
                  <motion.div 
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex flex-col sm:flex-row items-center bg-white p-6 rounded-[32px] gap-6 border border-gray-50 hover:border-gray-200 transition-all group"
                  >
                    <div className="w-full sm:w-32 h-32 rounded-2xl overflow-hidden shadow-sm flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    
                    <div className="flex-grow text-center sm:text-left">
                      <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest">{item.category}</span>
                      <h3 className="text-xl font-bold text-[#2D1B14] mb-1">{item.name}</h3>
                      <p className="text-lg font-bold text-[#4B2C20]">{formatPrice(item.price)}</p>
                    </div>

                    <div className="flex items-center bg-[#F5F5DC]/40 rounded-full p-1 border border-gray-100">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-white rounded-full transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-10 text-center font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-white rounded-full transition-colors text-[#4B2C20]"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="text-right sm:w-24">
                      <p className="font-bold text-lg text-[#2D1B14]">{formatPrice(item.price * item.quantity)}</p>
                    </div>

                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="p-3 text-red-100 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            <button 
               onClick={() => navigate('/products')}
               className="mt-12 flex items-center text-gray-400 hover:text-[#4B2C20] font-bold transition-colors group"
            >
              <ChevronLeft className="h-5 w-5 mr-1 group-hover:-translate-x-1 transition-transform" />
              <span>Continue Shopping</span>
            </button>
          </div>

          {/* Summary */}
          <div className="lg:w-96">
            <div className="bg-[#2D1B14] text-[#F5F5DC] p-10 rounded-[40px] shadow-2xl sticky top-24 border-4 border-[#D4AF37]/20">
              <h2 className="text-2xl font-bold mb-8">Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm text-gray-400 font-medium">
                  <span>Subtotal</span>
                  <span className="text-white">{formatPrice(getCartTotal())}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-400 font-medium">
                  <span>Pick-up Tax</span>
                  <span className="text-white">{formatPrice(getCartTotal() * 0.05)}</span>
                </div>
              </div>
              
              <div className="pt-6 border-t border-[#4B2C20] mb-10 flex justify-between items-end">
                <div>
                  <span className="text-xs text-gray-400 uppercase tracking-widest font-bold">Total Price</span>
                  <p className="text-4xl font-bold text-[#D4AF37]">{formatPrice(getCartTotal() * 1.05)}</p>
                </div>
              </div>

              <Link 
                to="/checkout" 
                className="w-full bg-[#D4AF37] text-[#2D1B14] py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:scale-[1.02] active:scale-100 transition-all shadow-lg shadow-[#D4AF37]/10"
              >
                <CreditCard className="h-6 w-6" />
                <span>Go to Checkout</span>
              </Link>
              
              <div className="mt-8 flex items-center justify-center space-x-2 text-[10px] text-gray-500 uppercase tracking-widest font-bold text-center">
                <span>Safe Payment</span>
                <span className="h-1 w-1 bg-gray-700 rounded-full"></span>
                <span>Verified Fresh</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
