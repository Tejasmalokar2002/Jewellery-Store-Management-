import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import { CartContext } from '../../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, cartCount } = useContext(CartContext);
  const navigate = useNavigate();

  if (cartCount === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <div className="bg-primary/10 p-8 rounded-full mb-6">
          <ShoppingBag size={64} className="text-primary" />
        </div>
        <h2 className="text-3xl font-serif font-bold mb-4 text-secondary text-center">Your Bag is Empty</h2>
        <p className="text-gray-500 mb-8 text-center max-w-md">
          Looks like you haven't added any exquisite pieces to your collection yet.
        </p>
        <Link to="/products" className="btn-primary">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold mb-12 text-secondary">Your Shopping Bag</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div key={`${item.id}-${item.variant.id}`} className="bg-white p-6 shadow-sm flex flex-col sm:flex-row gap-6">
                <div className="w-full sm:w-32 h-40 bg-background flex-shrink-0">
                  <img src={item.imageUrl || 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800'} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-grow flex flex-col justify-between py-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-serif font-bold text-secondary mb-1">{item.name}</h3>
                      <p className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-2">
                        {item.metalType} • {item.variant.weight}g Option
                      </p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id, item.variant.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  <div className="flex flex-wrap justify-between items-end gap-4">
                    <div className="flex items-center border border-gray-200">
                      <button 
                        onClick={() => updateQuantity(item.id, item.variant.id, Math.max(1, item.quantity - 1))}
                        className="p-2 hover:bg-gray-50 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center font-bold text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.variant.id, item.quantity + 1)}
                        className="p-2 hover:bg-gray-50 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400 mb-1">Price per item: ${item.variant.price.toLocaleString()}</p>
                      <p className="text-xl font-bold text-primary">${(item.variant.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Link to="/products" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
              <ArrowLeft size={18} /> Continue Shopping
            </Link>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 shadow-sm sticky top-32">
              <h2 className="text-2xl font-serif font-bold mb-8 border-b pb-4 text-secondary">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold">${cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Estimated Shipping</span>
                  <span className="text-green-600 font-bold uppercase text-xs">Free</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (Estimated)</span>
                  <span className="font-bold">$0.00</span>
                </div>
                <div className="pt-4 border-t flex justify-between text-xl font-bold text-secondary">
                  <span>Total</span>
                  <span className="text-primary">${cartTotal.toLocaleString()}</span>
                </div>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="w-full btn-primary py-4 shadow-xl mb-4"
              >
                Proceed to Checkout
              </button>
              
              <p className="text-[10px] text-gray-400 text-center uppercase tracking-widest leading-relaxed">
                Secure checkout powered by Stripe. All transactions are encrypted and 100% secure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
