import React, { useState, useEffect } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  Users as UsersIcon, 
  ShoppingBag, 
  Coffee, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { formatPrice } from '../lib/utils';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    revenue: 12540.50,
    orders: 450,
    customers: 1205,
    products: 24
  });

  const chartData = [
    { name: 'Mon', revenue: 400, orders: 15 },
    { name: 'Tue', revenue: 300, orders: 10 },
    { name: 'Wed', revenue: 600, orders: 25 },
    { name: 'Thu', revenue: 800, orders: 30 },
    { name: 'Fri', revenue: 500, orders: 20 },
    { name: 'Sat', revenue: 900, orders: 45 },
    { name: 'Sun', revenue: 1100, orders: 55 },
  ];

  const recentOrders = [
    { id: '1234', user: 'Alex Johnson', status: 'completed', total: 15.50, time: '2 mins ago' },
    { id: '1235', user: 'Sarah Miller', status: 'pending', total: 8.25, time: '15 mins ago' },
    { id: '1236', user: 'Mike Ross', status: 'processing', total: 22.00, time: '1 hour ago' },
    { id: '1237', user: 'Emma Stone', status: 'completed', total: 5.50, time: '3 hours ago' },
  ];

  const StatCard = ({ title, value, icon: Icon, trend, trendValue, color }) => (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-4 rounded-2xl ${color} bg-opacity-10 text-opacity-100`}>
          <Icon className={`h-6 w-6 ${color.replace('bg-', 'text-')}`} />
        </div>
        <div className={`flex items-center text-xs font-bold ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
          {trend === 'up' ? <ArrowUpRight className="h-4 w-4 mr-1" /> : <ArrowDownRight className="h-4 w-4 mr-1" />}
          {trendValue}%
        </div>
      </div>
      <div>
        <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-[#2D1B14]">{value}</h3>
      </div>
    </div>
  );

  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#2D1B14] mb-1">Store Overview</h1>
          <p className="text-gray-400 font-medium">Monitoring MCS Coffee Shop performance.</p>
        </div>
        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-100">
           <button className="px-4 py-2 bg-[#2D1B14] text-white rounded-lg text-sm font-bold">Weekly</button>
           <button className="px-4 py-2 text-gray-400 hover:text-[#2D1B14] rounded-lg text-sm font-bold transition-colors">Monthly</button>
           <button className="px-4 py-2 text-gray-400 hover:text-[#2D1B14] rounded-lg text-sm font-bold transition-colors">Yearly</button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard 
          title="Total Revenue" 
          value={formatPrice(stats.revenue)} 
          icon={TrendingUp} 
          trend="up" 
          trendValue="12.5"
          color="bg-[#4B2C20]"
        />
        <StatCard 
          title="Total Orders" 
          value={stats.orders} 
          icon={ShoppingBag} 
          trend="up" 
          trendValue="8.2"
          color="bg-[#D4AF37]"
        />
        <StatCard 
          title="Active Customers" 
          value={stats.customers} 
          icon={UsersIcon} 
          trend="down" 
          trendValue="3.1"
          color="bg-blue-500"
        />
        <StatCard 
          title="Products Sold" 
          value={stats.products} 
          icon={Coffee} 
          trend="up" 
          trendValue="15.0"
          color="bg-purple-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[40px] shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl font-bold text-[#2D1B14]">Revenue Growth</h3>
            <div className="flex items-center space-x-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
              <span className="h-2 w-2 bg-[#D4AF37] rounded-full"></span>
              <span>USD ($)</span>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                  cursor={{stroke: '#D4AF37', strokeWidth: 2}}
                />
                <Area type="monotone" dataKey="revenue" stroke="#D4AF37" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-[#2D1B14]">Live Orders</h3>
            <button className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest hover:underline">View All</button>
          </div>
          <div className="space-y-6 flex-grow overflow-y-auto pr-2">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center space-x-4">
                  <div className="bg-gray-50 h-12 w-12 rounded-2xl flex items-center justify-center text-xs font-bold text-[#2D1B14] group-hover:bg-[#F5F5DC] transition-colors">
                    {order.id}
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-[#2D1B14] group-hover:text-[#D4AF37] transition-colors">{order.user}</h5>
                    <div className="flex items-center space-x-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                       <Clock className="h-3 w-3" />
                       <span>{order.time}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[#2D1B14] mb-1">{formatPrice(order.total)}</p>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-widest border ${
                    order.status === 'completed' ? 'bg-green-100 text-green-700 border-green-200' : 
                    order.status === 'pending' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' : 
                    'bg-blue-100 text-blue-700 border-blue-200'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-8 border-t border-gray-50 text-center">
             <Link to="/admin/orders" className="text-sm font-bold text-[#4B2C20] hover:text-[#D4AF37] transition-colors">
               Handle All Orders
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
