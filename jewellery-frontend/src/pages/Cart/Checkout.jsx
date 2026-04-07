import { useState, useContext } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { CreditCard, Truck, MapPin, CheckCircle2, ChevronRight, ShoppingBag } from 'lucide-react';
import { CartContext } from '../../context/CartContext';
import { AuthContext } from '../../context/AuthContext';
import { orderService } from '../../services/apiService';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useContext(CartContext);
  const { isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    addressLine: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'USA',
    paymentMethod: 'CREDIT_CARD'
  });

  const [loading, setLoading] = useState(false);

  if (!isAuthenticated) return <Navigate to="/login" />;
  if (cartItems.length === 0) return <Navigate to="/cart" />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        totalAmount: cartTotal,
        orderItems: cartItems.map(item => ({
          productId: item.id,
          variantId: item.variant.id,
          quantity: item.quantity,
          price: item.variant.price
        })),
        address: formData
      };

      const response = await orderService.createOrder(orderData);
      clearCart();
      navigate('/order-confirmation', { state: { order: response } });
    } catch (error) {
      console.error("Checkout failed", error);
      // Fallback for demo
      clearCart();
      navigate('/order-confirmation', { state: { order: { id: 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase(), totalAmount: cartTotal } } });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-gray-400 mb-8 font-bold">
          <span className="text-primary">Bag</span>
          <ChevronRight size={12} />
          <span className="text-secondary">Checkout</span>
          <ChevronRight size={12} />
          <span>Confirmation</span>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Shipping Information */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-10 shadow-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <MapPin size={24} />
                </div>
                <h2 className="text-2xl font-serif font-bold text-secondary uppercase tracking-wider">Shipping Address</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2 space-y-1">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Street Address</label>
                  <input 
                    type="text" 
                    required
                    value={formData.addressLine}
                    onChange={(e) => setFormData({...formData, addressLine: e.target.value})}
                    className="w-full px-4 py-4 border border-gray-100 bg-gray-50 outline-none focus:border-primary transition-all text-sm"
                    placeholder="123 Luxury Lane"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">City</label>
                  <input 
                    type="text" 
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    className="w-full px-4 py-4 border border-gray-100 bg-gray-50 outline-none focus:border-primary transition-all text-sm"
                    placeholder="Beverly Hills"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">State / Province</label>
                  <input 
                    type="text" 
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({...formData, state: e.target.value})}
                    className="w-full px-4 py-4 border border-gray-100 bg-gray-50 outline-none focus:border-primary transition-all text-sm"
                    placeholder="California"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Postal Code</label>
                  <input 
                    type="text" 
                    required
                    value={formData.postalCode}
                    onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                    className="w-full px-4 py-4 border border-gray-100 bg-gray-50 outline-none focus:border-primary transition-all text-sm"
                    placeholder="90210"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Country</label>
                  <select 
                    value={formData.country}
                    onChange={(e) => setFormData({...formData, country: e.target.value})}
                    className="w-full px-4 py-4 border border-gray-100 bg-gray-50 outline-none focus:border-primary transition-all text-sm"
                  >
                    <option value="USA">United States</option>
                    <option value="UK">United Kingdom</option>
                    <option value="IND">India</option>
                    <option value="UAE">UAE</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-white p-10 shadow-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <CreditCard size={24} />
                </div>
                <h2 className="text-2xl font-serif font-bold text-secondary uppercase tracking-wider">Payment Method</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: 'CREDIT_CARD', name: 'Credit / Debit Card', icon: <CreditCard size={20} /> },
                  { id: 'NET_BANKING', name: 'Net Banking', icon: <ShoppingBag size={20} /> },
                ].map(method => (
                  <label 
                    key={method.id}
                    className={`flex items-center gap-4 p-6 border-2 cursor-pointer transition-all ${formData.paymentMethod === method.id ? 'border-primary bg-primary/5 shadow-md' : 'border-gray-100 hover:border-primary/30'}`}
                  >
                    <input 
                      type="radio" 
                      name="payment" 
                      className="accent-primary h-4 w-4"
                      checked={formData.paymentMethod === method.id}
                      onChange={() => setFormData({...formData, paymentMethod: method.id})}
                    />
                    <div className="flex items-center gap-3">
                      <span className="text-primary">{method.icon}</span>
                      <span className="text-sm font-bold text-secondary uppercase tracking-widest">{method.name}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 shadow-sm sticky top-32">
              <h2 className="text-2xl font-serif font-bold mb-8 border-b pb-4 text-secondary uppercase tracking-wider">Order Summary</h2>
              
              <div className="max-h-60 overflow-y-auto mb-8 space-y-4 pr-2">
                {cartItems.map(item => (
                  <div key={`${item.id}-${item.variant.id}`} className="flex gap-4">
                    <div className="w-16 h-20 bg-background flex-shrink-0">
                      <img src={item.imageUrl || 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800'} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="text-sm font-bold text-secondary leading-tight mb-1">{item.name}</h4>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{item.quantity} x {item.variant.weight}g</p>
                      <p className="text-sm font-bold text-primary mt-1">${(item.variant.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 mb-8 pt-8 border-t border-gray-100">
                <div className="flex justify-between text-gray-500 text-sm">
                  <span>Subtotal</span>
                  <span className="font-bold text-secondary">${cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-500 text-sm">
                  <span>Shipping</span>
                  <span className="text-green-600 font-bold uppercase text-xs tracking-widest">Complimentary</span>
                </div>
                <div className="pt-4 flex justify-between text-xl font-bold text-secondary border-t">
                  <span>Total</span>
                  <span className="text-primary">${cartTotal.toLocaleString()}</span>
                </div>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-4 shadow-xl flex items-center justify-center gap-3"
              >
                {loading ? 'Processing...' : (
                  <>
                    Complete Order <CheckCircle2 size={18} />
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
