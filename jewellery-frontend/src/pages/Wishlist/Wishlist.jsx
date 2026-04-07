import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingCart, HeartOff, ArrowRight } from 'lucide-react';
import { WishlistContext } from '../../context/WishlistContext';
import { CartContext } from '../../context/CartContext';

const Wishlist = () => {
  const { wishlistItems, toggleWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <div className="bg-primary/10 p-8 rounded-full mb-6">
          <HeartOff size={64} className="text-primary" />
        </div>
        <h2 className="text-3xl font-serif font-bold mb-4 text-secondary text-center">Your Wishlist is Empty</h2>
        <p className="text-gray-500 mb-8 text-center max-w-md">
          Keep track of pieces you love by adding them to your wishlist.
        </p>
        <Link to="/products" className="btn-primary">
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 uppercase tracking-widest text-secondary">Saved Pieces</h1>
          <div className="h-1 w-20 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlistItems.map((item) => (
            <div key={item.id} className="bg-white group overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img src={item.imageUrl || 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800'} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <button 
                  onClick={() => toggleWishlist(item)}
                  className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-red-500 hover:text-white rounded-full transition-all duration-300 shadow-md"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-serif font-bold text-lg text-secondary mb-1">{item.name}</h3>
                  <p className="text-primary font-bold">${item.price?.toLocaleString() || '1,299'}</p>
                </div>
                
                <div className="flex flex-col gap-2">
                  <Link to={`/products/${item.id}`} className="w-full text-center text-xs font-bold uppercase tracking-widest py-3 border border-secondary hover:bg-secondary hover:text-white transition-all flex items-center justify-center gap-2">
                    View Details <ArrowRight size={14} />
                  </Link>
                  <button 
                    onClick={() => addToCart(item, item.variants?.[0] || { id: 1, price: item.price || 1299, weight: 2.5 }, 1)}
                    className="w-full text-center text-xs font-bold uppercase tracking-widest py-3 bg-primary text-white hover:bg-primary-dark transition-all flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={14} /> Add to Bag
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
