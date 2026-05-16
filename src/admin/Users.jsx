import React, { useState, useEffect } from 'react';
import { 
  Users as UsersIcon, 
  Search, 
  Shield, 
  Trash2, 
  MoreVertical,
  ChevronDown,
  UserCheck,
  Mail,
  Filter,
  ArrowRight
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { cn } from '../lib/utils';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    const { data } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
    if (data) setUsers(data);
    else {
        // Mock
        setUsers([
            { id: 1, email: 'admin@mcscoffee.com', is_admin: true, created_at: new Date().toISOString() },
            { id: 2, email: 'customer1@gmail.com', is_admin: false, created_at: new Date().toISOString() },
            { id: 3, email: 'coffee_lover@test.io', is_admin: false, created_at: new Date().toISOString() }
        ]);
    }
    setLoading(false);
  };

  const toggleAdmin = async (id, currentStatus) => {
    await supabase.from('profiles').update({ is_admin: !currentStatus }).eq('id', id);
    fetchUsers();
  };

  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold text-[#2D1B14] mb-1">User Directory</h1>
          <p className="text-gray-400 font-medium">Manage customer accounts and access privileges.</p>
        </div>
        <div className="bg-[#D4AF37]/10 px-6 py-3 rounded-2xl border border-[#D4AF37]/20 flex items-center space-x-4">
             <div className="p-2 bg-[#D4AF37] rounded-lg">
                <UsersIcon className="h-4 w-4 text-[#2D1B14]" />
             </div>
             <div>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest block leading-none mb-1">Total Community</span>
                <span className="text-xl font-bold text-[#2D1B14] leading-none">{users.length} Users</span>
             </div>
        </div>
      </header>

      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row justify-between gap-4">
           <div className="relative w-full md:w-96">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input 
                    type="text" 
                    placeholder="Search by email or name..." 
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-[#D4AF37]/30 focus:outline-none transition-all text-sm font-medium"
                />
            </div>
            <div className="flex items-center space-x-3">
                <button className="flex items-center space-x-2 px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-widest hover:text-[#2D1B14] transition-colors">
                    <Filter className="h-4 w-4" />
                    <span>Filter</span>
                </button>
            </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-[10px] font-bold uppercase tracking-widest border-b border-gray-100">
                <th className="px-8 py-5">User Account</th>
                <th className="px-8 py-5">Role</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-4">
                      <div className="h-12 w-12 rounded-full border-2 border-gray-100 shadow-sm flex-shrink-0 bg-[#F5F5DC] flex items-center justify-center font-bold text-[#4B2C20]">
                        {user.email.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-bold text-[#2D1B14] flex items-center space-x-2">
                            <span>{user.email}</span>
                            {user.is_admin && <Shield className="h-3 w-3 text-[#D4AF37]" />}
                        </h4>
                        <p className="text-xs text-gray-400">ID: {user.id.toString().slice(0, 10)}...</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border",
                        user.is_admin ? "bg-[#2D1B14] text-[#D4AF37] border-transparent shadow-sm" : "bg-gray-50 text-gray-400 border-gray-100"
                    )}>
                        {user.is_admin ? 'Store Administrator' : 'Loyal Customer'}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end space-x-2">
                        <button 
                            onClick={() => toggleAdmin(user.id, user.is_admin)}
                            className={cn(
                                "p-2 rounded-xl transition-all shadow-sm",
                                user.is_admin ? "bg-red-50 text-red-600 hover:bg-red-600 hover:text-white" : "bg-[#F5F5DC] text-[#4B2C20] hover:bg-[#2D1B14] hover:text-white"
                            )}
                            title={user.is_admin ? "Revoke Admin" : "Make Admin"}
                        >
                            <UserCheck className="h-4 w-4" />
                        </button>
                        <button className="p-2 bg-gray-50 text-gray-400 rounded-xl hover:text-[#2D1B14] transition-colors">
                            <Mail className="h-4 w-4" />
                        </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-10 bg-[#2D1B14] text-[#F5F5DC] rounded-t-[50px] mt-10 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full -ml-16 -mt-16 blur-2xl"></div>
           <div className="relative z-10 text-center md:text-left">
              <h4 className="text-2xl font-bold mb-2">Need a high-volume report?</h4>
              <p className="text-gray-400 text-sm font-medium">Download the full user database with order frequency analytics.</p>
           </div>
           <button className="relative z-10 bg-[#D4AF37] text-[#2D1B14] px-10 py-4 rounded-2xl font-bold flex items-center space-x-2 hover:scale-105 transition-all shadow-xl shadow-black/20">
              <span>Export CSV</span>
              <ArrowRight className="h-5 w-5" />
           </button>
        </div>
      </div>
    </div>
  );
}
