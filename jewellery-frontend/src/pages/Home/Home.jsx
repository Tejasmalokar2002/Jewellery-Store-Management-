import { motion } from 'framer-motion';
import { ArrowRight, Star, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const categories = [
    { name: 'Gold Jewellery', image: 'https://images.unsplash.com/photo-1611085583191-a3b1a30a5a4a?q=80&w=800', slug: 'gold' },
    { name: 'Diamond Collection', image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800', slug: 'diamond' },
    { name: 'Silver Elegance', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800', slug: 'silver' },
    { name: 'Antique Masterpieces', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800', slug: 'antique' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?q=80&w=2000" 
            alt="Hero Jewellery" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-primary font-medium tracking-[0.3em] uppercase mb-4 block">New Collection 2026</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
              Crafting <span className="italic text-primary">Eternal</span> Moments
            </h1>
            <p className="text-lg text-gray-200 mb-10 leading-relaxed font-light">
              Experience the pinnacle of luxury with our hand-crafted jewellery collections, designed to tell your unique story.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/products" className="btn-primary text-center">Shop Now</Link>
              <Link to="/products?metalType=GOLD" className="btn-outline border-white text-white hover:bg-white hover:text-secondary text-center">View Gold Rates</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <ShieldCheck className="text-primary" />, title: 'Certified Quality', desc: '100% BIS Hallmarked' },
              { icon: <Truck className="text-primary" />, title: 'Free Shipping', desc: 'On orders over $500' },
              { icon: <RefreshCcw className="text-primary" />, title: 'Easy Returns', desc: '30-day money back' },
              { icon: <Star className="text-primary" />, title: 'Custom Design', desc: 'Personalized jewellery' },
            ].map((feature, idx) => (
              <div key={idx} className="flex flex-col items-center text-center space-y-3">
                {feature.icon}
                <h3 className="font-serif font-bold text-sm uppercase tracking-wider">{feature.title}</h3>
                <p className="text-xs text-gray-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop By Category */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-serif font-bold mb-2">Shop By Category</h2>
              <div className="h-1 w-20 bg-primary"></div>
            </div>
            <Link to="/categories" className="text-primary font-medium flex items-center gap-2 hover:gap-3 transition-all duration-300">
              View All <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="relative h-[400px] group cursor-pointer overflow-hidden"
              >
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <h3 className="text-white text-xl font-serif font-bold mb-4">{cat.name}</h3>
                  <Link to={`/products?category=${cat.slug}`} className="text-primary text-sm uppercase tracking-widest font-bold group-hover:text-white transition-colors">
                    Explore Collection
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary font-medium tracking-widest uppercase mb-2 block">Our Signature Pieces</span>
            <h2 className="text-4xl font-serif font-bold">Latest Collections</h2>
          </div>
          
          {/* Product grid will go here */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-gray-100 mb-4 overflow-hidden">
                  <img 
                    src={`https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&sig=${i}`} 
                    alt="Product" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-white text-[10px] px-2 py-1 uppercase tracking-widest font-bold">New</div>
                </div>
                <h3 className="font-serif font-bold text-lg mb-1">Classic Gold Ring</h3>
                <p className="text-primary font-medium">$1,299.00</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 luxury-gradient">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif font-bold text-secondary mb-4 uppercase tracking-wider">Join The Inner Circle</h2>
          <p className="text-secondary/70 mb-8 leading-relaxed">
            Subscribe to receive exclusive offers, early access to new collections, and invitations to private events.
          </p>
          <form className="flex flex-col sm:flex-row gap-0 shadow-2xl">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow px-6 py-4 outline-none focus:ring-2 ring-primary/50"
            />
            <button className="bg-secondary text-white px-10 py-4 uppercase tracking-widest font-bold hover:bg-black transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
