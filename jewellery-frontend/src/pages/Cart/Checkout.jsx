import { useState, useContext, useEffect } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { CreditCard, Truck, MapPin, CheckCircle2, ChevronRight, ShoppingBag, Plus, ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { CartContext } from '../../context/CartContext';
import { AuthContext } from '../../context/AuthContext';
import { orderService, addressService, paymentService } from '../../services/apiService';
import { motion, AnimatePresence } from 'framer-motion';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useContext(CartContext);
  const { isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1); // 1: Shipping, 2: Payment, 3: Review
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    addressLine: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'USA'
  });
  
  const [paymentMethod, setPaymentMethod] = useState('CREDIT_CARD');
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingAddresses, setFetchingAddresses] = useState(true);

  useEffect(() => {
    if (isAuthenticated) {
      fetchAddresses();
      fetchPaymentMethods();
    }
  }, [isAuthenticated]);

  const fetchAddresses = async () => {
    try {
      const data = await addressService.getAddresses();
      setAddresses(data);
      if (data.length > 0) {
        const defaultAddr = data.find(a => a.isDefault) || data[0];
        setSelectedAddressId(defaultAddr.id);
      } else {
        setShowNewAddressForm(true);
      }
    } catch (error) {
      console.error("Failed to fetch addresses", error);
    } finally {
      setFetchingAddresses(false);
    }
  };

  const fetchPaymentMethods = async () => {
    try {
      const data = await paymentService.getPaymentMethods();
      setPaymentMethods(data);
    } catch (error) {
      console.error("Failed to fetch payment methods", error);
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const added = await addressService.createAddress(newAddress);
      setAddresses([...addresses, added]);
      setSelectedAddressId(added.id);
      setShowNewAddressForm(false);
      setNewAddress({ addressLine: '', city: '', state: '', postalCode: '', country: 'USA' });
    } catch (error) {
      console.error("Failed to add address", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const selectedAddress = addresses.find(a => a.id === selectedAddressId);
      const orderData = {
        totalAmount: cartTotal,
        orderItems: cartItems.map(item => ({
          productId: item.id,
          variantId: item.variant.id,
          quantity: item.quantity,
          price: item.variant.price
        })),
        address: selectedAddress,
        paymentMethod: paymentMethod
      };

      const response = await orderService.createOrder(orderData);
      
      // Process dummy payment
      await paymentService.processPayment({
        orderId: response.id,
        paymentMethod: paymentMethod,
        amount: cartTotal,
        transactionId: 'TXN-' + Math.random().toString(36).substr(2, 9).toUpperCase()
      });

      clearCart();
      navigate('/order-confirmation', { state: { order: response } });
    } catch (error) {
      console.error("Checkout failed", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) return <Navigate to="/login" />;
  if (cartItems.length === 0) return <Navigate to="/cart" />;

  const steps = [
    { id: 1, name: 'Shipping', icon: <MapPin size={18} /> },
    { id: 2, name: 'Payment', icon: <CreditCard size={18} /> },
    { id: 3, name: 'Review', icon: <CheckCircle2 size={18} /> },
  ];

  return (
    <div className="bg-background min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stepper */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {steps.map((step, idx) => (
            <div key={step.id} className="flex items-center">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${currentStep === step.id ? 'bg-primary text-white shadow-lg' : currentStep > step.id ? 'bg-green-100 text-green-600' : 'bg-white text-gray-400'}`}>
                {currentStep > step.id ? <CheckCircle2 size={18} /> : step.icon}
                <span className="text-xs font-bold uppercase tracking-widest hidden sm:inline">{step.name}</span>
              </div>
              {idx < steps.length - 1 && (
                <div className={`w-8 h-[2px] mx-2 ${currentStep > step.id ? 'bg-green-200' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* Step 1: Shipping */}
              {currentStep === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <div className="bg-white p-10 shadow-sm">
                    <h2 className="text-2xl font-serif font-bold text-secondary uppercase tracking-wider mb-8">Shipping Address</h2>
                    
                    {fetchingAddresses ? (
                      <div className="flex justify-center py-12">
                        <Loader2 className="animate-spin text-primary" size={32} />
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {addresses.map(addr => (
                            <label 
                              key={addr.id}
                              className={`p-6 border-2 cursor-pointer transition-all relative ${selectedAddressId === addr.id ? 'border-primary bg-primary/5' : 'border-gray-100 hover:border-primary/30'}`}
                            >
                              <input 
                                type="radio" 
                                name="address" 
                                className="absolute top-4 right-4 accent-primary"
                                checked={selectedAddressId === addr.id}
                                onChange={() => setSelectedAddressId(addr.id)}
                              />
                              <div className="space-y-1">
                                <p className="text-sm font-bold text-secondary">{addr.addressLine}</p>
                                <p className="text-xs text-gray-500">{addr.city}, {addr.state} {addr.postalCode}</p>
                                <p className="text-xs text-gray-500">{addr.country}</p>
                                {addr.isDefault && (
                                  <span className="inline-block mt-2 px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-tighter">Default</span>
                                )}
                              </div>
                            </label>
                          ))}
                          <button 
                            onClick={() => setShowNewAddressForm(true)}
                            className="p-6 border-2 border-dashed border-gray-200 hover:border-primary/50 flex flex-col items-center justify-center gap-2 text-gray-400 hover:text-primary transition-all"
                          >
                            <Plus size={24} />
                            <span className="text-xs font-bold uppercase tracking-widest">Add New Address</span>
                          </button>
                        </div>

                        {showNewAddressForm && (
                          <div className="mt-8 pt-8 border-t border-gray-100">
                            <form onSubmit={handleAddAddress} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div className="md:col-span-2 space-y-1">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Street Address</label>
                                <input 
                                  type="text" required
                                  value={newAddress.addressLine}
                                  onChange={(e) => setNewAddress({...newAddress, addressLine: e.target.value})}
                                  className="w-full px-4 py-4 border border-gray-100 bg-gray-50 outline-none focus:border-primary transition-all text-sm"
                                  placeholder="123 Luxury Lane"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">City</label>
                                <input 
                                  type="text" required
                                  value={newAddress.city}
                                  onChange={(e) => setNewAddress({...newAddress, city: e.target.value})}
                                  className="w-full px-4 py-4 border border-gray-100 bg-gray-50 outline-none focus:border-primary transition-all text-sm"
                                  placeholder="Beverly Hills"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">State</label>
                                <input 
                                  type="text" required
                                  value={newAddress.state}
                                  onChange={(e) => setNewAddress({...newAddress, state: e.target.value})}
                                  className="w-full px-4 py-4 border border-gray-100 bg-gray-50 outline-none focus:border-primary transition-all text-sm"
                                  placeholder="California"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Postal Code</label>
                                <input 
                                  type="text" required
                                  value={newAddress.postalCode}
                                  onChange={(e) => setNewAddress({...newAddress, postalCode: e.target.value})}
                                  className="w-full px-4 py-4 border border-gray-100 bg-gray-50 outline-none focus:border-primary transition-all text-sm"
                                  placeholder="90210"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Country</label>
                                <select 
                                  value={newAddress.country}
                                  onChange={(e) => setNewAddress({...newAddress, country: e.target.value})}
                                  className="w-full px-4 py-4 border border-gray-100 bg-gray-50 outline-none focus:border-primary transition-all text-sm"
                                >
                                  <option value="USA">United States</option>
                                  <option value="UK">United Kingdom</option>
                                  <option value="IND">India</option>
                                  <option value="UAE">UAE</option>
                                </select>
                              </div>
                              <div className="md:col-span-2 flex gap-4">
                                <button type="submit" disabled={loading} className="btn-primary py-3 px-8 flex-1">
                                  {loading ? <Loader2 className="animate-spin mx-auto" size={20} /> : 'Save Address'}
                                </button>
                                <button type="button" onClick={() => setShowNewAddressForm(false)} className="btn-outline py-3 px-8 flex-1">Cancel</button>
                              </div>
                            </form>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="mt-12 flex justify-end">
                      <button 
                        onClick={() => setCurrentStep(2)}
                        disabled={!selectedAddressId}
                        className="btn-primary py-4 px-12 flex items-center gap-2 disabled:opacity-50"
                      >
                        Continue to Payment <ArrowRight size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Payment */}
              {currentStep === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white p-10 shadow-sm"
                >
                  <h2 className="text-2xl font-serif font-bold text-secondary uppercase tracking-wider mb-8">Payment Method</h2>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {paymentMethods.map(method => (
                      <label 
                        key={method}
                        className={`flex items-center gap-4 p-6 border-2 cursor-pointer transition-all ${paymentMethod === method ? 'border-primary bg-primary/5 shadow-md' : 'border-gray-100 hover:border-primary/30'}`}
                      >
                        <input 
                          type="radio" 
                          name="payment" 
                          className="accent-primary h-4 w-4"
                          checked={paymentMethod === method}
                          onChange={() => setPaymentMethod(method)}
                        />
                        <div className="flex items-center gap-3">
                          <span className="text-primary">
                            {method === 'CREDIT_CARD' ? <CreditCard size={20} /> : <ShoppingBag size={20} />}
                          </span>
                          <span className="text-sm font-bold text-secondary uppercase tracking-widest">{method.replace('_', ' ')}</span>
                        </div>
                      </label>
                    ))}
                  </div>

                  <div className="mt-12 flex justify-between">
                    <button onClick={() => setCurrentStep(1)} className="btn-outline py-4 px-10 flex items-center gap-2">
                      <ArrowLeft size={18} /> Back
                    </button>
                    <button onClick={() => setCurrentStep(3)} className="btn-primary py-4 px-12 flex items-center gap-2">
                      Review Order <ArrowRight size={18} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Review */}
              {currentStep === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <div className="bg-white p-10 shadow-sm">
                    <h2 className="text-2xl font-serif font-bold text-secondary uppercase tracking-wider mb-8">Review Order</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                      <div className="space-y-4">
                        <h4 className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Shipping To</h4>
                        <div className="p-6 bg-background rounded-lg border border-gray-100">
                          {addresses.find(a => a.id === selectedAddressId)?.addressLine}<br />
                          {addresses.find(a => a.id === selectedAddressId)?.city}, {addresses.find(a => a.id === selectedAddressId)?.state} {addresses.find(a => a.id === selectedAddressId)?.postalCode}<br />
                          {addresses.find(a => a.id === selectedAddressId)?.country}
                        </div>
                      </div>
                      <div className="space-y-4">
                        <h4 className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Payment Method</h4>
                        <div className="p-6 bg-background rounded-lg border border-gray-100 flex items-center gap-3">
                          <CreditCard size={20} className="text-primary" />
                          <span className="font-bold text-secondary uppercase tracking-widest text-sm">{paymentMethod.replace('_', ' ')}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-8 border-t border-gray-100">
                      <button onClick={() => setCurrentStep(2)} className="btn-outline py-4 px-10 flex items-center gap-2">
                        <ArrowLeft size={18} /> Back
                      </button>
                      <button 
                        onClick={handlePlaceOrder}
                        disabled={loading}
                        className="btn-primary py-4 px-16 flex items-center gap-2 shadow-xl shadow-primary/20"
                      >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : (
                          <>Place Order & Pay <CheckCircle2 size={18} /></>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar Summary */}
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
                <div className="flex justify-between text-xl font-serif font-bold text-secondary pt-4 border-t border-gray-50">
                  <span>Total</span>
                  <span className="text-primary">${cartTotal.toLocaleString()}</span>
                </div>
              </div>
              
              <div className="bg-primary/5 p-4 rounded text-center">
                <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Secure Checkout Guaranteed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
