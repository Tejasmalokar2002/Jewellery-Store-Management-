import { useState, useEffect } from 'react';
import { Package, ShoppingCart, Users, DollarSign, TrendingUp, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 124,
    totalOrders: 850,
    totalCustomers: 420,
    totalRevenue: 125400
  });

  const cards = [
    { title: 'Total Revenue', value: `$${stats.totalRevenue.toLocaleString()}`, icon: <DollarSign />, color: 'bg-green-500' },
    { title: 'Total Orders', value: stats.totalOrders, icon: <ShoppingCart />, color: 'bg-blue-500' },
    { title: 'Products', value: stats.totalProducts, icon: <Package />, color: 'bg-primary' },
    { title: 'Customers', value: stats.totalCustomers, icon: <Users />, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -5 }}
            className="bg-white p-6 shadow-sm border-b-4 border-transparent hover:border-primary transition-all"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-lg text-white ${card.color}`}>
                {card.icon}
              </div>
              <TrendingUp className="text-green-500" size={16} />
            </div>
            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">{card.title}</h3>
            <p className="text-2xl font-serif font-bold text-secondary">{card.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <div className="bg-white p-8 shadow-sm">
          <h3 className="text-lg font-serif font-bold text-secondary uppercase tracking-widest mb-6 border-b pb-4">Recent Orders</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-2 text-primary rounded">
                    <Clock size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-secondary">#ORD-2026-00{i}</p>
                    <p className="text-[10px] text-gray-400 uppercase font-bold">John Doe • 2 items</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-primary">$1,299</p>
                  <p className="text-[10px] text-blue-500 font-bold uppercase tracking-tighter">Processing</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory Status */}
        <div className="bg-white p-8 shadow-sm">
          <h3 className="text-lg font-serif font-bold text-secondary uppercase tracking-widest mb-6 border-b pb-4">Inventory Alerts</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-red-50 border-l-4 border-red-500">
                <div className="flex items-center gap-4">
                  <div className="bg-red-100 p-2 text-red-600 rounded">
                    <XCircle size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-secondary">Classic Gold Ring</p>
                    <p className="text-[10px] text-red-500 uppercase font-bold tracking-widest">Out of Stock</p>
                  </div>
                </div>
                <button className="text-[10px] bg-secondary text-white px-3 py-1 uppercase font-bold tracking-widest hover:bg-black transition-colors">
                  Restock
                </button>
              </div>
            ))}
            {[1, 2].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-yellow-50 border-l-4 border-yellow-500">
                <div className="flex items-center gap-4">
                  <div className="bg-yellow-100 p-2 text-yellow-600 rounded">
                    <Clock size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-secondary">Silver Bangle Set</p>
                    <p className="text-[10px] text-yellow-600 uppercase font-bold tracking-widest">Low Stock (2 remaining)</p>
                  </div>
                </div>
                <button className="text-[10px] bg-secondary text-white px-3 py-1 uppercase font-bold tracking-widest hover:bg-black transition-colors">
                  Restock
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
