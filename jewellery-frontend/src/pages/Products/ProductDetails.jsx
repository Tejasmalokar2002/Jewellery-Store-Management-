import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, ShieldCheck, Truck, RotateCcw, Plus, Minus, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { productService } from '../../services/apiService';
import { CartContext } from '../../context/CartContext';
import { WishlistContext } from '../../context/WishlistContext';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const { addToCart } = useContext(CartContext);
  const { toggleWishlist, isInWishlist } = useContext(WishlistContext);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const data = await productService.getProductById(id);
      setProduct(data);
      if (data.variants && data.variants.length > 0) {
        setSelectedVariant(data.variants[0]);
      }
    } catch (error) {
      console.error("Error fetching product", error);
      // Fallback mock
      const mockProduct = {
        id: id,
        name: 'Royal Diamond Solitaire Ring',
        description: 'A masterpiece of elegance, this 18K white gold ring features a stunning ethically sourced solitaire diamond. Hand-crafted to perfection, it represents the timeless beauty of pure love.',
        price: 4599,
        metalType: 'DIAMOND',
        stock: 10,
        images: [
          { imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800' },
          { imageUrl: 'https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?q=80&w=800' },
          { imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800' },
        ],
        variants: [
          { id: 1, weight: 2.5, price: 4599, makingCharges: 500, stoneCharges: 2000 },
          { id: 2, weight: 3.5, price: 5899, makingCharges: 700, stoneCharges: 2500 },
        ]
      };
      setProduct(mockProduct);
      setSelectedVariant(mockProduct.variants[0]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="h-screen flex items-center justify-center animate-pulse">Loading Luxury...</div>;
  if (!product) return <div className="h-screen flex items-center justify-center">Product Not Found</div>;

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-background py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs uppercase tracking-widest text-gray-500">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link to="/products" className="hover:text-primary transition-colors">Collections</Link>
          <ChevronRight size={12} />
          <span className="text-secondary font-bold">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-square bg-background overflow-hidden relative group"
            >
              <img 
                src={product.images?.[activeImage]?.imageUrl || 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800'} 
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {product.images?.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-square border-2 transition-all ${activeImage === idx ? 'border-primary' : 'border-transparent hover:border-primary/50'}`}
                >
                  <img src={img.imageUrl} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-[0.2em] mb-2">
                <Star size={14} fill="currentColor" />
                <span>Top Rated Piece</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-4">{product.name}</h1>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex text-yellow-500">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                </div>
                <span className="text-sm text-gray-500 font-medium">4.9 (128 Customer Reviews)</span>
              </div>
              <p className="text-gray-600 leading-relaxed font-light text-lg italic">
                "{product.description}"
              </p>
            </div>

            {/* Price & Variants */}
            <div className="bg-background p-8 border-l-4 border-primary">
              <div className="flex items-end gap-4 mb-6">
                <span className="text-4xl font-serif font-bold text-secondary">
                  ${(selectedVariant?.price || product.price).toLocaleString()}
                </span>
                <span className="text-sm text-gray-400 line-through mb-1">
                  ${((selectedVariant?.price || product.price) * 1.2).toLocaleString()}
                </span>
                <span className="bg-primary/10 text-primary text-[10px] px-2 py-1 rounded font-bold uppercase mb-1">Save 20%</span>
              </div>

              {/* Variant Selection */}
              <div className="space-y-4 mb-8">
                <h3 className="text-sm font-bold uppercase tracking-widest text-secondary">Select Weight Option</h3>
                <div className="flex flex-wrap gap-3">
                  {product.variants?.map(variant => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-6 py-3 border-2 transition-all text-sm font-medium ${selectedVariant?.id === variant.id ? 'border-primary bg-primary text-white shadow-lg' : 'border-gray-200 hover:border-primary/50'}`}
                    >
                      {variant.weight}g
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 pt-4 border-t border-gray-200">
                <div className="flex justify-between text-xs uppercase tracking-widest text-gray-500 font-bold">
                  <span>Gold/Base Value:</span>
                  <span>${(selectedVariant?.price - (selectedVariant?.makingCharges || 0) - (selectedVariant?.stoneCharges || 0)).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs uppercase tracking-widest text-gray-500">
                  <span>Making Charges:</span>
                  <span>${selectedVariant?.makingCharges?.toLocaleString() || '500'}</span>
                </div>
                <div className="flex justify-between text-xs uppercase tracking-widest text-gray-500">
                  <span>Stone Charges:</span>
                  <span>${selectedVariant?.stoneCharges?.toLocaleString() || '2,000'}</span>
                </div>
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center border-2 border-secondary">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-4 hover:bg-gray-100 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-bold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-4 hover:bg-gray-100 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button 
                onClick={() => addToCart(product, selectedVariant, quantity)}
                className="flex-grow btn-primary flex items-center justify-center gap-3 py-4 shadow-xl"
              >
                <ShoppingCart size={20} /> Add to Bag
              </button>
              <button 
                onClick={() => toggleWishlist(product)}
                className={`p-4 border-2 transition-all ${isInWishlist(product.id) ? 'bg-primary border-primary text-white' : 'border-secondary text-secondary hover:bg-secondary hover:text-white'}`}
              >
                <Heart size={20} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 py-8 border-y border-gray-100">
              <div className="flex flex-col items-center text-center gap-2">
                <ShieldCheck size={24} className="text-primary" />
                <span className="text-[10px] uppercase tracking-tighter font-bold">Lifetime Warranty</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Truck size={24} className="text-primary" />
                <span className="text-[10px] uppercase tracking-tighter font-bold">Insured Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RotateCcw size={24} className="text-primary" />
                <span className="text-[10px] uppercase tracking-tighter font-bold">100% Refund</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
