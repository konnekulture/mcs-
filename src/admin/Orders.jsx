import React, { useState, useEffect } from 'react';
import { 
  Search, 
  ExternalLink, 
  Clock, 
  ShoppingBag, 
  User, 
  Filter,
  CheckCircle2,
  XCircle,
  MoreVertical,
  ChevronDown
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { formatPrice, formatDate, cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    const { data } = await supabase.from('orders').select('*, profiles(email)').order('created_at', { ascending: false });
    if (data) setOrders(data);
    else {
        // Mock
        setOrders([
            { id: 'ORD-A1B2', profiles: { email: 'alex@example.com' }, status: 'completed', total: 15.50, created_at: new Date().toISOString() },
            { id: 'ORD-C3D4', profiles: { email: 'sarah@test.com' }, status: 'pending', total: 8.25, created_at: new Date().toISOString() },
            { id: 'ORD-E5F6', profiles: { email: 'mike@coffee.org' }, status: 'processing', total: 22.00, created_at: new Date().toISOString() }
        ]);
    }
    setLoading(false);
  };

  const updateStatus = async (id, status) => {
    await supabase.from('orders').update({ status }).eq('id', id);
    fetchOrders();
  };

  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold text-[#2D1B14] mb-1">Queue Management</h1>
          <p className="text-gray-400 font-medium">Handle real-time customer orders.</p>
        </div>
        <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-gray-100">
           <button className="px-6 py-3 bg-[#D4AF37] text-[#2D1B14] rounded-xl font-bold text-sm shadow-sm">All Orders</button>
           <button className="px-6 py-3 text-gray-400 font-bold text-sm hover:text-[#2D1B14] transition-colors">Pending</button>
           <button className="px-6 py-3 text-gray-400 font-bold text-sm hover:text-[#2D1B14] transition-colors">Completed</button>
        </div>
      </header>

      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by ID or Email..." 
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-[#D4AF37]/30 focus:outline-none transition-all text-sm font-medium"
            />
          </div>
          <button className="flex items-center space-x-2 text-gray-400 font-bold text-xs uppercase tracking-widest hover:text-[#2D1B14] transition-colors">
            <Filter className="h-4 w-4" />
            <span>Filter List</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-[10px] font-bold uppercase tracking-widest border-b border-gray-100">
                <th className="px-8 py-5">Order Reference</th>
                <th className="px-8 py-5">Customer Email</th>
                <th className="px-8 py-5">Value</th>
                <th className="px-8 py-5">Created At</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orders.map((order, idx) => (
                <motion.tr 
                    key={order.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="hover:bg-gray-50/50 transition-colors group"
                >
                  <td className="px-8 py-6 font-bold text-[#2D1B14] font-mono tracking-tighter uppercase">{order.id.toString().slice(0, 8)}</td>
                  <td className="px-8 py-6 text-gray-600 font-medium">{order.profiles?.email || 'Guest User'}</td>
                  <td className="px-8 py-6">
                    <span className="font-bold text-[#4B2C20]">{formatPrice(order.total)}</span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-2 text-xs text-gray-400 font-medium">
                        <Clock className="h-3.5 w-3.5" />
                        <span>{formatDate(order.created_at).split(',')[0]}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center">
                        <span className={cn(
                            "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border flex items-center space-x-1.5",
                            order.status === 'completed' ? 'bg-green-50 text-green-600 border-green-100' : 
                            order.status === 'pending' ? 'bg-yellow-50 text-yellow-600 border-yellow-100' : 
                            'bg-blue-50 text-blue-600 border-blue-100'
                        )}>
                            <div className={cn("h-1 w-1 rounded-full", 
                                order.status === 'completed' ? "bg-green-600" : 
                                order.status === 'pending' ? "bg-yellow-600" : "bg-blue-600"
                            )} />
                            <span>{order.status}</span>
                        </span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end space-x-2">
                        {order.status !== 'completed' && (
                            <button 
                                onClick={() => updateStatus(order.id, 'completed')}
                                className="p-2 bg-green-50 text-green-600 rounded-xl hover:bg-green-600 hover:text-white transition-all shadow-sm"
                                title="Mark as Completed"
                            >
                                <CheckCircle2 className="h-4 w-4" />
                            </button>
                        )}
                        <button 
                            onClick={() => updateStatus(order.id, 'cancelled')}
                            className="p-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm"
                            title="Cancel Order"
                        >
                            <XCircle className="h-4 w-4" />
                        </button>
                        <button className="p-2 bg-gray-50 text-gray-400 rounded-xl hover:text-[#2D1B14] transition-colors">
                            <MoreVertical className="h-4 w-4" />
                        </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
