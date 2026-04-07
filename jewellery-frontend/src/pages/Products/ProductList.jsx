import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown, Search, X } from 'lucide-react';
import ProductCard from '../../components/ProductCard';
import { productService, categoryService } from '../../services/apiService';

const ProductList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  // Filter states
  const [metalType, setMetalType] = useState(searchParams.get('metalType') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [priceRange, setPriceRange] = useState([0, 10000]);

  useEffect(() => {
    fetchData();
  }, [searchParams]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [productsData, categoriesData] = await Promise.all([
        productService.getAllProducts(Object.fromEntries(searchParams)),
        categoryService.getAllCategories()
      ]);
      setProducts(productsData.content || []);
      setCategories(categoriesData || []);
    } catch (error) {
      console.error("Error fetching data", error);
      // Fallback mock data for demo
      setProducts([
        { id: 1, name: 'Gold Eternity Ring', price: 1299, metalType: 'GOLD', status: 'ACTIVE' },
        { id: 2, name: 'Diamond Solitaire', price: 4599, metalType: 'DIAMOND', status: 'ACTIVE' },
        { id: 3, name: 'Silver Bangle', price: 299, metalType: 'SILVER', status: 'ACTIVE' },
        { id: 4, name: 'Bentex Necklace', price: 150, metalType: 'BENTEX', status: 'ACTIVE' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  return (
    <div className="bg-background min-h-screen pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs & Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 uppercase tracking-widest">Our Collections</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Explore our curated selection of fine jewellery, from timeless classics to modern masterpieces.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 space-y-8">
            <div>
              <h3 className="font-serif font-bold text-lg mb-4 border-b border-primary pb-2">Categories</h3>
              <div className="space-y-2">
                <button 
                  onClick={() => handleFilterChange('category', '')}
                  className={`block w-full text-left text-sm hover:text-primary transition-colors ${!category ? 'text-primary font-bold' : 'text-gray-600'}`}
                >
                  All Collections
                </button>
                {categories.map(cat => (
                  <button 
                    key={cat.id}
                    onClick={() => handleFilterChange('category', cat.slug)}
                    className={`block w-full text-left text-sm hover:text-primary transition-colors ${category === cat.slug ? 'text-primary font-bold' : 'text-gray-600'}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-serif font-bold text-lg mb-4 border-b border-primary pb-2">Metal Type</h3>
              <div className="space-y-2">
                {['GOLD', 'DIAMOND', 'SILVER', 'BENTEX'].map(type => (
                  <label key={type} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="metal" 
                      checked={metalType === type}
                      onChange={() => handleFilterChange('metalType', type)}
                      className="accent-primary h-4 w-4"
                    />
                    <span className={`text-sm group-hover:text-primary transition-colors ${metalType === type ? 'text-primary font-bold' : 'text-gray-600'}`}>
                      {type}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-serif font-bold text-lg mb-4 border-b border-primary pb-2">Price Range</h3>
              <div className="px-2">
                <input 
                  type="range" 
                  min="0" 
                  max="10000" 
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>$0</span>
                  <span>$10,000+</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-grow">
            {/* Toolbar */}
            <div className="bg-white p-4 mb-8 flex flex-wrap justify-between items-center gap-4 shadow-sm">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setShowFilters(true)}
                  className="lg:hidden flex items-center gap-2 text-sm font-medium border px-4 py-2 hover:border-primary"
                >
                  <Filter size={16} /> Filters
                </button>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search products..." 
                    className="pl-10 pr-4 py-2 border text-sm outline-none focus:border-primary w-64"
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500">{products.length} Products Found</span>
                <select className="border text-sm px-4 py-2 outline-none focus:border-primary">
                  <option>Sort By: Newest</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Popularity</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="animate-pulse space-y-4">
                    <div className="bg-gray-200 aspect-[4/5]"></div>
                    <div className="h-4 bg-gray-200 w-3/4"></div>
                    <div className="h-4 bg-gray-200 w-1/4"></div>
                  </div>
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white">
                <p className="text-gray-500 italic">No products found matching your criteria.</p>
                <button 
                  onClick={() => setSearchParams({})}
                  className="mt-4 text-primary font-bold underline"
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            <div className="mt-16 flex justify-center gap-2">
              {[1, 2, 3].map(p => (
                <button 
                  key={p}
                  className={`h-10 w-10 border flex items-center justify-center transition-colors ${p === 1 ? 'bg-primary text-white border-primary' : 'hover:border-primary'}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)}></div>
          <div className="absolute right-0 top-0 h-full w-80 bg-white p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-serif font-bold uppercase">Filters</h2>
              <button onClick={() => setShowFilters(false)}><X /></button>
            </div>
            {/* Add mobile filters here */}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;
