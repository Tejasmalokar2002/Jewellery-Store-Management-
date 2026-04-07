import { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { User, Package, MapPin, Heart, LogOut, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', name: 'My Profile', icon: <User size={18} /> },
    { id: 'orders', name: 'Order History', icon: <Package size={18} /> },
    { id: 'addresses', name: 'Saved Addresses', icon: <MapPin size={18} /> },
    { id: 'wishlist', name: 'My Wishlist', icon: <Heart size={18} /> },
  ];

  return (
    <div className="bg-background min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold mb-12 text-secondary uppercase tracking-widest text-center">My Account</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between px-6 py-4 transition-all duration-300 ${activeTab === tab.id ? 'bg-secondary text-white shadow-xl' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
              >
                <div className="flex items-center gap-4">
                  {tab.icon}
                  <span className="text-xs font-bold uppercase tracking-widest">{tab.name}</span>
                </div>
                <ChevronRight size={14} className={activeTab === tab.id ? 'opacity-100' : 'opacity-0'} />
              </button>
            ))}
            <button 
              onClick={logout}
              className="w-full flex items-center gap-4 px-6 py-4 bg-red-50 text-red-600 hover:bg-red-100 transition-colors mt-8"
            >
              <LogOut size={18} />
              <span className="text-xs font-bold uppercase tracking-widest">Logout</span>
            </button>
          </aside>

          {/* Content */}
          <div className="flex-grow bg-white p-10 shadow-sm min-h-[500px]">
            {activeTab === 'profile' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                <h2 className="text-2xl font-serif font-bold text-secondary border-b pb-4">Personal Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Full Name</p>
                    <p className="text-lg font-medium text-secondary">{user?.name || 'Customer'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Email Address</p>
                    <p className="text-lg font-medium text-secondary">{user?.email}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Phone Number</p>
                    <p className="text-lg font-medium text-secondary">+1 (555) 000-0000</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Member Since</p>
                    <p className="text-lg font-medium text-secondary">March 2026</p>
                  </div>
                </div>
                <button className="btn-outline mt-8">Edit Profile</button>
              </motion.div>
            )}

            {activeTab === 'orders' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                <h2 className="text-2xl font-serif font-bold text-secondary border-b pb-4">Order History</h2>
                <div className="text-center py-20">
                  <Package size={48} className="mx-auto text-gray-200 mb-4" />
                  <p className="text-gray-500 italic">No orders placed yet.</p>
                  <button className="text-primary font-bold underline mt-4">Start Shopping</button>
                </div>
              </motion.div>
            )}

            {activeTab === 'addresses' && (activeTab === 'addresses' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                <div className="flex justify-between items-center border-b pb-4">
                  <h2 className="text-2xl font-serif font-bold text-secondary">Saved Addresses</h2>
                  <button className="text-primary text-xs font-bold uppercase tracking-widest hover:underline">+ Add New</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border-2 border-primary p-6 bg-primary/5 relative">
                    <span className="absolute top-4 right-4 bg-primary text-white text-[8px] px-2 py-1 uppercase font-bold tracking-widest">Default</span>
                    <h4 className="font-bold text-secondary mb-2 uppercase tracking-widest text-sm">Home</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      123 Luxury Lane<br />
                      Beverly Hills, CA 90210<br />
                      United States
                    </p>
                    <div className="flex gap-4 mt-4">
                      <button className="text-[10px] font-bold text-primary uppercase">Edit</button>
                      <button className="text-[10px] font-bold text-red-500 uppercase">Delete</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {activeTab === 'wishlist' && (
              <div className="text-center py-20">
                <Heart size={48} className="mx-auto text-gray-200 mb-4" />
                <p className="text-gray-500">Redirecting to your saved pieces...</p>
                <button onClick={() => window.location.href = '/wishlist'} className="btn-primary mt-6">Go to Wishlist</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
