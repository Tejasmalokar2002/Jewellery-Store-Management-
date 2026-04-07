import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';

// Lazy load pages
const Home = lazy(() => import('./pages/Home/Home'));
const ProductList = lazy(() => import('./pages/Products/ProductList'));
const ProductDetails = lazy(() => import('./pages/Products/ProductDetails'));
const Categories = lazy(() => import('./pages/Products/Categories'));
const Cart = lazy(() => import('./pages/Cart/Cart'));
const Wishlist = lazy(() => import('./pages/Wishlist/Wishlist'));
const Profile = lazy(() => import('./pages/Profile/Profile'));
const Login = lazy(() => import('./pages/Auth/Login'));
const Register = lazy(() => import('./pages/Auth/Register'));
const Checkout = lazy(() => import('./pages/Cart/Checkout'));
const OrderConfirmation = lazy(() => import('./pages/Cart/OrderConfirmation'));

// Admin Pages
const AdminDashboard = lazy(() => import('./pages/Admin/Dashboard'));
const ProductManager = lazy(() => import('./pages/Admin/ProductManager'));
const CategoryManager = lazy(() => import('./pages/Admin/CategoryManager'));
const OrderManager = lazy(() => import('./pages/Admin/OrderManager'));
const CustomerList = lazy(() => import('./pages/Admin/CustomerList'));
const OfferManager = lazy(() => import('./pages/Admin/OfferManager'));

const App = () => {
  return (
    <Router>
      <Suspense fallback={
        <div className="h-screen w-screen flex items-center justify-center bg-white">
          <div className="flex flex-col items-center gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold">Trae Jewels</span>
          </div>
        </div>
      }>
        <Routes>
          {/* Main Website Routes */}
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="categories" element={<Categories />} />
            <Route path="products" element={<ProductList />} />
            <Route path="products/:id" element={<ProductDetails />} />
            <Route path="cart" element={<Cart />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="profile" element={<Profile />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="order-confirmation" element={<OrderConfirmation />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="products" element={<ProductManager />} />
            <Route path="categories" element={<CategoryManager />} />
            <Route path="orders" element={<OrderManager />} />
            <Route path="customers" element={<CustomerList />} />
            <Route path="offers" element={<OfferManager />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
};

export default App;
