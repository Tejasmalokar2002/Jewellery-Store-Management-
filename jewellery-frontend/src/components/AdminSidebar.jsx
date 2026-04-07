import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ListTree, ShoppingCart, Users, Tag, LogOut, ExternalLink } from 'lucide-react';

const AdminSidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Overview', path: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Products', path: '/admin/products', icon: <Package size={20} /> },
    { name: 'Categories', path: '/admin/categories', icon: <ListTree size={20} /> },
    { name: 'Orders', path: '/admin/orders', icon: <ShoppingCart size={20} /> },
    { name: 'Customers', path: '/admin/customers', icon: <Users size={20} /> },
    { name: 'Offers', path: '/admin/offers', icon: <Tag size={20} /> },
  ];

  return (
    <div className="w-64 bg-secondary text-white min-h-screen flex flex-col">
      <div className="p-8 border-b border-white/10">
        <span className="text-xl font-serif font-bold tracking-tighter">
          TRAE<span className="text-primary italic">ADMIN</span>
        </span>
      </div>

      <nav className="flex-grow py-8 px-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center gap-4 px-4 py-3 rounded-none transition-all duration-300 text-sm font-medium uppercase tracking-widest ${location.pathname === item.path ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            {item.icon}
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-2">
        <Link to="/" className="flex items-center gap-4 px-4 py-3 text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-widest font-bold">
          <ExternalLink size={20} />
          View Site
        </Link>
        <button className="w-full flex items-center gap-4 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-400/5 transition-colors text-sm uppercase tracking-widest font-bold">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
