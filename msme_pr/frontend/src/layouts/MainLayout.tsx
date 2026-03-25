import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { 
  Home as HomeIcon,
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Truck, 
  Factory, 
  Bell,
  ShieldCheck,
  Menu,
  X
} from 'lucide-react';
import { clsx } from 'clsx';

const MainLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: HomeIcon },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Inventory', path: '/inventory', icon: Package },
    { name: 'Orders', path: '/orders', icon: ShoppingCart },
    { name: 'Suppliers', path: '/suppliers', icon: Truck },
    { name: 'Capacity', path: '/capacity', icon: Factory },
    { name: 'Alerts', path: '/alerts', icon: Bell },
    { name: 'Verification', path: '/verification', icon: ShieldCheck },
  ];

  const getPageTitle = () => {
    const current = navItems.find(item => item.path === location.pathname);
    return current ? current.name : 'Operational Control Tower';
  };

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900 w-full">
      {/* Sidebar */}
      <aside className={clsx(
        "bg-white border-r border-gray-200 transition-all duration-300 flex flex-col",
        isSidebarOpen ? "w-64" : "w-20"
      )}>
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          {isSidebarOpen && <h1 className="font-bold text-xl text-blue-600">Escrow Edge</h1>}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => clsx(
                "flex items-center p-3 rounded-lg transition-colors",
                isActive ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-100"
              )}
            >
              <item.icon size={20} />
              {isSidebarOpen && <span className="ml-3 font-medium">{item.name}</span>}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 p-4 lg:px-10 h-16 flex items-center justify-between">
          <div className="max-w-[1600px] mx-auto w-full flex justify-between items-center">
            <h2 className="text-xl font-black text-gray-800 tracking-tight">{getPageTitle()}</h2>
            <div className="flex items-center gap-4">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">System Live</span>
            </div>
          </div>
        </header>
        
        <div className="flex-1 overflow-auto p-6 lg:p-10 bg-[#f8f9fb]">
          <div className="max-w-[1600px] mx-auto w-full">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
