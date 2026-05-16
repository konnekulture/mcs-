import React, { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { Coffee, ShoppingCart, User, LogOut, Menu, X, Bell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';

export default function UserLayout() {
  const { user, signOut, isAdmin } = useAuth();
  const { getItemCount } = useCart();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCF0]">
      {/* Navbar */}
      <nav className="bg-[#2D1B14] text-[#F5F5DC] sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Coffee className="h-8 w-8 text-[#D4AF37]" />
              <span className="text-xl font-bold tracking-tight">MCS COFFEE</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="hover:text-[#D4AF37] transition-colors">Home</Link>
              <Link to="/products" className="hover:text-[#D4AF37] transition-colors">Menu</Link>
              <Link to="/news" className="hover:text-[#D4AF37] transition-colors">News</Link>
              {isAdmin && (
                <Link to="/admin" className="text-[#D4AF37] font-medium border-b border-[#D4AF37]">Admin Panel</Link>
              )}
            </div>

            <div className="hidden md:flex items-center space-x-5">
              <Link to="/cart" className="relative p-2 hover:bg-[#4B2C20] rounded-full transition-colors">
                <ShoppingCart className="h-6 w-6" />
                {getItemCount() > 0 && (
                  <span className="absolute top-0 right-0 h-5 w-5 bg-[#D4AF37] text-[#2D1B14] text-xs font-bold rounded-full flex items-center justify-center border-2 border-[#2D1B14]">
                    {getItemCount()}
                  </span>
                )}
              </Link>

              {user ? (
                <div className="flex items-center space-x-4">
                  <Link to="/orders" className="hover:text-[#D4AF37] transition-colors flex items-center space-x-1">
                    <User className="h-5 w-5" />
                    <span className="text-sm font-medium">Orders</span>
                  </Link>
                  <button onClick={handleLogout} className="p-2 hover:bg-[#4B2C20] rounded-full text-[#D4AF37]">
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <Link to="/login" className="bg-[#D4AF37] text-[#2D1B14] px-4 py-2 rounded-full font-bold hover:bg-opacity-90 transition-all">
                  Login
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-4">
               <Link to="/cart" className="relative p-2">
                <ShoppingCart className="h-6 w-6" />
                {getItemCount() > 0 && (
                  <span className="absolute top-0 right-0 h-4 w-4 bg-[#D4AF37] text-[#2D1B14] text-[10px] font-bold rounded-full flex items-center justify-center">
                    {getItemCount()}
                  </span>
                )}
              </Link>
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-md text-[#F5F5DC]"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#4B2C20] overflow-hidden"
            >
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-[#2D1B14]">
                <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md hover:bg-[#2D1B14]">Home</Link>
                <Link to="/products" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md hover:bg-[#2D1B14]">Menu</Link>
                <Link to="/news" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md hover:bg-[#2D1B14]">News</Link>
                {user ? (
                  <>
                    <Link to="/orders" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md hover:bg-[#2D1B14]">My Orders</Link>
                    {isAdmin && <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 font-bold text-[#D4AF37]">Admin Panel</Link>}
                    <button onClick={handleLogout} className="block w-full text-left px-3 py-2 rounded-md hover:bg-[#2D1B14] text-[#D4AF37]">Logout</button>
                  </>
                ) : (
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md bg-[#D4AF37] text-[#2D1B14] font-bold text-center">Login</Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#2D1B14] text-[#F5F5DC] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Coffee className="h-6 w-6 text-[#D4AF37]" />
                <span className="text-xl font-bold tracking-tight">MCS COFFEE</span>
              </div>
              <p className="text-sm text-gray-400">
                Brewing happiness since 2024. Your daily dose of premium coffee and comfort.
              </p>
            </div>
            <div>
              <h3 className="text-[#D4AF37] font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/products" className="hover:text-white transition-colors">Our Menu</Link></li>
                <li><Link to="/news" className="hover:text-white transition-colors">Latest News</Link></li>
                <li><Link to="/" className="hover:text-white transition-colors">About Us</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-[#D4AF37] font-bold mb-4 uppercase tracking-wider text-sm">Contact</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>123 Coffee Lane, Brew City</li>
                <li>hello@mcscoffee.com</li>
                <li>+1 (555) 123-4567</li>
              </ul>
            </div>
            <div>
              <h3 className="text-[#D4AF37] font-bold mb-4 uppercase tracking-wider text-sm">Newsletter</h3>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="bg-[#1a100b] border border-[#4B2C20] px-3 py-2 rounded-l-md w-full focus:outline-none focus:border-[#D4AF37]" 
                />
                <button className="bg-[#D4AF37] text-[#2D1B14] px-4 py-2 rounded-r-md font-bold hover:bg-opacity-90 transition-all">
                  Join
                </button>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-[#4B2C20] text-center text-xs text-gray-500">
            &copy; {new Date().getFullYear()} MCS Coffee Shop. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
