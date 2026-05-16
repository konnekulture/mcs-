import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, ChevronRight, Package, Clock, Coffee, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import { formatPrice, formatDate } from '../lib/utils';
import { Link } from 'react-router-dom';

export default function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*, products(*))')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (data) {
      setOrders(data);
    } else {
      // Mock orders for demo
      setOrders([
        {
          id: 'ORD-1234',
          created_at: new Date(Date.now() - 86400000 * 1).toISOString(),
          total: 12.50,
          status: 'pending',
          order_items: [
            { id: 1, quantity: 2, products: { name: 'Velvet Espresso', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&auto=format&fit=crop&q=60' } }
          ]
        },
        {
          id: 'ORD-5678',
          created_at: new Date(Date.now() - 86400000 * 4).toISOString(),
          total: 24.75,
          status: 'completed',
          order_items: [
            { id: 2, quantity: 1, products: { name: 'Golden Latte', image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?w=800&auto=format&fit=crop&q=60' } },
            { id: 3, quantity: 3, products: { name: 'Cold Brew Mist', image: 'https://images.unsplash.com/photo-1517701604599-bb29b5650947?w=800&auto=format&fit=crop&q=60' } }
          ]
        }
      ]);
    }
    setLoading(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'processing': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="bg-[#FDFCF0] min-h-screen py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-bold text-[#2D1B14] mb-2 font-display">My Orders</h1>
          <p className="text-gray-500">Track your current brews and past favorites.</p>
        </header>

        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#4B2C20]"></div>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white p-20 rounded-[40px] text-center shadow-sm border border-gray-100">
             <div className="bg-gray-50 p-6 rounded-full inline-block mb-6">
               <Package className="h-12 w-12 text-gray-200" />
             </div>
             <h2 className="text-2xl font-bold text-[#2D1B14] mb-4">No Orders Yet</h2>
             <p className="text-gray-400 mb-8 max-w-sm mx-auto">It looks like you haven&apos;t placed any orders. Start your coffee journey today!</p>
             <Link to="/products" className="bg-[#2D1B14] text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition-all inline-block">
               Order Now
             </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order, idx) => (
              <motion.div 
                key={order.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100 group"
              >
                <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-50 bg-gray-50/50">
                  <div className="flex items-center space-x-6">
                    <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100">
                      <ShoppingBag className="h-6 w-6 text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#2D1B14] mb-1">Order #{order.id.toString().slice(0, 8).toUpperCase()}</h3>
                      <div className="flex items-center space-x-3 text-xs text-gray-400 font-bold uppercase tracking-wider">
                        <span className="flex items-center space-x-1">
                          <Clock className="h-3 w-3" />
                          <span>{formatDate(order.created_at)}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                    <p className="text-2xl font-bold text-[#4B2C20]">{formatPrice(order.total)}</p>
                  </div>
                </div>

                <div className="p-6 md:p-8 space-y-4">
                  <div className="flex items-center space-x-2 text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                    <Coffee className="h-3 w-3" />
                    <span>Brewing Details</span>
                  </div>
                  <div className="flex overflow-x-auto pb-2 space-x-4 no-scrollbar">
                    {order.order_items?.map((item) => (
                      <div key={item.id} className="flex-shrink-0 flex items-center space-x-4 bg-gray-50 p-4 rounded-2xl min-w-[200px]">
                        <img 
                          src={item.products?.image || 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=100'} 
                          alt={item.products?.name} 
                          className="h-12 w-12 rounded-xl object-cover shadow-sm bg-white" 
                        />
                        <div>
                          <p className="text-sm font-bold text-[#2D1B14] leading-tight line-clamp-1">{item.products?.name}</p>
                          <p className="text-xs text-[#D4AF37] font-bold">Qty: {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="px-6 md:px-8 py-4 bg-gray-50/30 flex items-center justify-between text-xs text-gray-400 font-medium">
                   <div className="flex items-center space-x-1">
                     <AlertCircle className="h-4 w-4 text-blue-400" />
                     <span>Pickup order at your designated location.</span>
                   </div>
                   <button className="flex items-center text-[#4B2C20] font-bold hover:text-[#D4AF37] transition-colors">
                     <span>Re-order Items</span>
                     <ChevronRight className="h-4 w-4 ml-1" />
                   </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
