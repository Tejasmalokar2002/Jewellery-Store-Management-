import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { WishlistContext } from '../context/WishlistContext';

const ProductCard = ({ product }) => {
  const { toggleWishlist, isInWishlist } = useContext(WishlistContext);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[4/5] bg-white overflow-hidden mb-4 shadow-sm">
        <Link to={`/products/${product.id}`}>
          <img 
            src={product.imageUrl || 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800'} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.status === 'ACTIVE' && (
            <span className="bg-primary text-white text-[10px] px-2 py-1 uppercase tracking-widest font-bold">New</span>
          )}
          {product.stock <= 5 && product.stock > 0 && (
            <span className="bg-red-500 text-white text-[10px] px-2 py-1 uppercase tracking-widest font-bold">Low Stock</span>
          )}
        </div>

        {/* Actions */}
        <div className="absolute bottom-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
          <button 
            onClick={() => toggleWishlist(product)}
            className={`p-3 rounded-full shadow-lg transition-colors ${isInWishlist(product.id) ? 'bg-primary text-white' : 'bg-white text-secondary hover:bg-primary hover:text-white'}`}
          >
            <Heart size={18} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
          </button>
          <button className="p-3 bg-white text-secondary rounded-full shadow-lg hover:bg-primary hover:text-white transition-colors">
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex justify-between items-start">
          <Link to={`/products/${product.id}`} className="hover:text-primary transition-colors">
            <h3 className="font-serif font-bold text-lg leading-tight">{product.name}</h3>
          </Link>
        </div>
        <div className="flex items-center gap-1 text-yellow-500 mb-1">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star key={s} size={12} fill="currentColor" />
          ))}
          <span className="text-gray-400 text-[10px] ml-1">(24 Reviews)</span>
        </div>
        <p className="text-primary font-bold text-lg">
          ${product.price ? product.price.toLocaleString() : '1,299.00'}
        </p>
        <p className="text-gray-400 text-[10px] uppercase tracking-widest">{product.metalType} Jewellery</p>
      </div>
    </motion.div>
  );
};

export default ProductCard;
