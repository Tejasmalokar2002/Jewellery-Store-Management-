import { useLocation, Link, Navigate } from 'react-router-dom';
import { CheckCircle2, Package, Truck, ArrowRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';

const OrderConfirmation = () => {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) return <Navigate to="/" />;

  return (
    <div className="bg-background min-h-screen py-20">
      <div className="max-w-3xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 shadow-2xl text-center"
        >
          <div className="flex justify-center mb-8">
            <div className="bg-green-100 p-6 rounded-full text-green-600">
              <CheckCircle2 size={64} />
            </div>
          </div>
          
          <h1 className="text-4xl font-serif font-bold text-secondary mb-4 uppercase tracking-widest">Order Confirmed</h1>
          <p className="text-gray-500 mb-8 font-light text-lg">
            Thank you for choosing <span className="text-primary font-bold tracking-tighter">TRAE JEWELS</span>. Your order has been successfully placed and is being prepared for delivery.
          </p>

          <div className="bg-background p-8 mb-12 grid grid-cols-2 gap-8 text-left">
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2">Order Number</p>
              <p className="text-lg font-bold text-secondary tracking-widest">#{order.id}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2">Total Amount</p>
              <p className="text-lg font-bold text-primary">${order.totalAmount.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2">Estimated Delivery</p>
              <p className="text-sm font-medium text-secondary">3-5 Business Days</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2">Payment Status</p>
              <p className="text-sm font-bold text-green-600 uppercase tracking-widest">Verified</p>
            </div>
          </div>

          <div className="space-y-4 mb-12">
            <div className="flex items-center gap-4 text-left p-4 border border-gray-100 hover:border-primary/50 transition-all">
              <div className="bg-primary/10 p-3 rounded-full text-primary">
                <Package size={20} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-secondary uppercase tracking-widest">Order Preparation</h4>
                <p className="text-xs text-gray-500 font-light italic">Your exquisite pieces are being carefully packed.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-left p-4 border border-gray-100 hover:border-primary/50 transition-all">
              <div className="bg-primary/10 p-3 rounded-full text-primary">
                <Truck size={20} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-secondary uppercase tracking-widest">Complimentary Shipping</h4>
                <p className="text-xs text-gray-500 font-light italic">Insured delivery via our premium logistics partner.</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/profile" className="btn-primary flex items-center justify-center gap-2">
              View Order History <ArrowRight size={18} />
            </Link>
            <button className="btn-outline flex items-center justify-center gap-2">
              Download Invoice <Download size={18} />
            </button>
          </div>
        </motion.div>
        
        <div className="mt-12 text-center">
          <Link to="/" className="text-primary font-bold uppercase tracking-widest text-sm hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
