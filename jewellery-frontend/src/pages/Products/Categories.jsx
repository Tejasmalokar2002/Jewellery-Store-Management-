import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { categoryService } from '../../services/apiService';
import { ChevronRight } from 'lucide-react';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const data = await categoryService.getAllCategories();
      setCategories(data || []);
    } catch (error) {
      console.error("Error fetching categories", error);
      // Mock data for demo
      setCategories([
        { id: 1, name: 'Gold Jewellery', slug: 'gold', description: 'Timeless pieces crafted in 22K and 18K gold.', image: 'https://images.unsplash.com/photo-1611085583191-a3b1a30a5a4a?q=80&w=800' },
        { id: 2, name: 'Diamond Collection', slug: 'diamond', description: 'Brilliant ethically sourced diamonds set in precious metals.', image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800' },
        { id: 3, name: 'Silver Elegance', slug: 'silver', description: 'Contemporary sterling silver designs for everyday luxury.', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800' },
        { id: 4, name: 'Antique Masterpieces', slug: 'antique', description: 'Heritage-inspired jewellery with intricate traditional details.', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800' },
        { id: 5, name: 'Bentex Fashion', slug: 'bentex', description: 'Stylish gold-plated jewellery for the modern fashionista.', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-primary font-bold tracking-[0.3em] uppercase mb-4 block text-xs">Curated Selections</span>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-secondary mb-6 uppercase tracking-widest">Our Categories</h1>
          <div className="h-1 w-24 bg-primary mx-auto"></div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map(i => <div key={i} className="h-80 bg-gray-200 animate-pulse"></div>)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative h-[500px] overflow-hidden shadow-2xl cursor-pointer"
              >
                <img 
                  src={cat.image || 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800'} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                
                <div className="absolute bottom-0 left-0 p-12 w-full">
                  <h3 className="text-3xl font-serif font-bold text-white mb-4 group-hover:text-primary transition-colors">{cat.name}</h3>
                  <p className="text-gray-300 text-sm font-light mb-8 max-w-md line-clamp-2">
                    {cat.description}
                  </p>
                  <Link 
                    to={`/products?category=${cat.slug}`} 
                    className="inline-flex items-center gap-3 text-white font-bold uppercase tracking-[0.2em] text-xs group-hover:gap-5 transition-all"
                  >
                    View Collection <ChevronRight size={16} className="text-primary" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Categories;
