import { Outlet, Navigate } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const AdminLayout = () => {
  const { user, isAuthenticated } = useContext(AuthContext);

  // In a real app, you'd check if user has ADMIN role
  // if (!isAuthenticated || user?.role !== 'ADMIN') return <Navigate to="/admin/login" />;

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <AdminSidebar />
      <div className="flex-grow">
        <header className="bg-white h-20 shadow-sm flex items-center justify-between px-8 border-b">
          <h2 className="text-xl font-serif font-bold text-secondary uppercase tracking-widest">Control Panel</h2>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-bold text-secondary">Administrator</p>
              <p className="text-[10px] text-primary font-bold uppercase tracking-widest">Super Admin</p>
            </div>
            <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
              A
            </div>
          </div>
        </header>
        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
