import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Coffee, 
  ShoppingBag, 
  Newspaper, 
  Users, 
  LogOut, 
  Home,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../lib/utils';

export default function AdminLayout() {
  const { signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Products', path: '/admin/products', icon: Coffee },
    { name: 'Orders', path: '/admin/orders', icon: ShoppingBag },
    { name: 'News', path: '/admin/news', icon: Newspaper },
    { name: 'Users', path: '/admin/users', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#2D1B14] text-[#F5F5DC] flex flex-col shadow-xl fixed h-screen z-10">
        <div className="p-6 border-b border-[#4B2C20] flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Coffee className="h-6 w-6 text-[#D4AF37]" />
            <span className="font-bold tracking-tight">MCS ADMIN</span>
          </Link>
        </div>

        <nav className="flex-grow py-6 px-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "flex items-center justify-between px-4 py-3 rounded-lg transition-all group",
                  isActive 
                    ? "bg-[#D4AF37] text-[#2D1B14] font-bold" 
                    : "hover:bg-[#4B2C20] text-gray-300 hover:text-white"
                )}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className={cn("h-5 w-5", isActive ? "text-[#2D1B14]" : "text-gray-400 group-hover:text-[#D4AF37]")} />
                  <span>{item.name}</span>
                </div>
                {isActive && <ChevronRight className="h-4 w-4" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#4B2C20]">
          <Link to="/" className="flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-white transition-colors mb-2">
            <Home className="h-5 w-5" />
            <span>Store Front</span>
          </Link>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-red-400 hover:bg-red-900/20 rounded-lg transition-all"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow ml-64 p-8">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
