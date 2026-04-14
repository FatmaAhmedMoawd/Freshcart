import React, { useEffect, useState, useMemo } from 'react';
import { ProductCard } from './ProductCard';
import { Package, Folder, X, Search, LayoutGrid, List, ChevronRight, Filter } from 'lucide-react';
import { Features } from './Features';

interface ShopProps {
  onHome: () => void;
  onViewProduct?: (product: any) => void;
  onToggleWishlist?: (product: any) => void;
  onAddToCart?: (product: any) => void;
  wishlist?: any[];
  selectedSubcategory?: any;
  selectedBrand?: any;
  onClearFilter?: () => void;
  products: any[];
  loading: boolean;
  error: string | null;
}

export const Shop = ({ 
  onHome, 
  onViewProduct, 
  onToggleWishlist, 
  onAddToCart, 
  wishlist = [],
  selectedSubcategory,
  selectedBrand,
  onClearFilter,
  products,
  loading,
  error
}: ShopProps) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [sortBy, setSortBy] = useState('relevance');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  // Extract unique categories and brands from products
  const categories = useMemo(() => {
    const cats = products.map(p => p.category?.name || p.category).filter(Boolean);
    return Array.from(new Set(cats)).sort((a: any, b: any) => a.localeCompare(b));
  }, [products]);

  const brands = useMemo(() => {
    const brs = products.map(p => p.brand?.name || p.brand).filter(Boolean);
    return Array.from(new Set(brs)).sort((a: any, b: any) => a.localeCompare(b));
  }, [products]);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Subcategory filter (from navigation)
    if (selectedSubcategory) {
      filtered = filtered.filter(p => {
        if (!p.subcategory) return false;
        if (Array.isArray(p.subcategory)) {
          return p.subcategory.some((s: any) => 
            (s._id && s._id === selectedSubcategory._id) || 
            (s.id && s.id === selectedSubcategory.id) ||
            (typeof s === 'string' && s === selectedSubcategory._id)
          );
        }
        if (typeof p.subcategory === 'object') {
          return (p.subcategory._id && p.subcategory._id === selectedSubcategory._id) || 
                 (p.subcategory.id && p.subcategory.id === selectedSubcategory.id);
        }
        return p.subcategory === selectedSubcategory._id || p.subcategory === selectedSubcategory.id;
      });
    }

    // Brand filter (from navigation)
    if (selectedBrand) {
      filtered = filtered.filter(p => {
        if (!p.brand) return false;
        if (typeof p.brand === 'object') {
          return (p.brand._id && p.brand._id === selectedBrand._id) || 
                 (p.brand.id && p.brand.id === selectedBrand.id) ||
                 (p.brand.name && p.brand.name === selectedBrand.name);
        }
        return p.brand === selectedBrand._id || p.brand === selectedBrand.id || p.brand === selectedBrand.name;
      });
    }

    // Category filter
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(p => selectedCategories.includes(p.category?.name || p.category));
    }

    // Brand filter
    if (selectedBrands.length > 0) {
      filtered = filtered.filter(p => selectedBrands.includes(p.brand?.name || p.brand));
    }

    // Price filter
    if (priceRange.min) {
      filtered = filtered.filter(p => p.price >= Number(priceRange.min));
    }
    if (priceRange.max) {
      filtered = filtered.filter(p => p.price <= Number(priceRange.max));
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        (p.title || p.name || '').toLowerCase().includes(query) ||
        (p.description || '').toLowerCase().includes(query)
      );
    }

    // Sorting
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => (b.ratingsAverage || 0) - (a.ratingsAverage || 0));
    }

    return filtered;
  }, [products, selectedSubcategory, selectedCategories, selectedBrands, priceRange, searchQuery, sortBy]);

  const displayProducts = useMemo(() => {
    return filteredProducts.slice(0, visibleCount);
  }, [filteredProducts, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 12);
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some(item => (item.id || item._id) === productId);
  };

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const handleClearAll = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setPriceRange({ min: '', max: '' });
    setSearchQuery('');
    onClearFilter?.();
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Breadcrumbs & Search Top Bar */}
      <div className="bg-white border-b border-gray-100 py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <nav className="flex items-center gap-2 text-sm font-medium text-gray-500">
              <span onClick={onHome} className="cursor-pointer hover:text-[#10a352]">Home</span>
              <ChevronRight size={14} />
              <span className="text-gray-900 font-bold">
                {selectedSubcategory ? selectedSubcategory.name : (selectedBrand ? selectedBrand.name : (searchQuery ? 'Search Results' : 'Shop'))}
              </span>
            </nav>
            <div className="relative w-full max-w-2xl">
              <input 
                type="text" 
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-12 py-3 text-sm transition-all focus:border-[#10a352] focus:bg-white focus:ring-2 focus:ring-emerald-100 outline-none"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* Title Section */}
      <div className="bg-white border-b border-gray-100 py-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
                {selectedSubcategory ? selectedSubcategory.name : (selectedBrand ? selectedBrand.name : 'Shop')}
              </h1>
              <p className="mt-2 text-gray-500">
                {selectedSubcategory ? `Explore products in ${selectedSubcategory.name}` : (selectedBrand ? `Explore products from ${selectedBrand.name}` : 'Handpicked items just for you')}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold text-gray-500">Sort by:</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-bold text-[#2b3445] outline-none focus:border-[#10a352]"
              >
                <option value="relevance">Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters - Desktop */}
          <aside className={`fixed inset-0 z-50 transform bg-white p-6 transition-transform lg:relative lg:inset-auto lg:z-0 lg:w-64 lg:translate-x-0 lg:bg-transparent lg:p-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="flex items-center justify-between lg:hidden mb-6">
              <h2 className="text-xl font-bold">Filters</h2>
              <button onClick={() => setIsSidebarOpen(false)}><X size={24} /></button>
            </div>

            <div className="space-y-8">
              {/* Categories */}
              <div>
                <h3 className="mb-4 text-lg font-bold text-[#2b3445]">Categories</h3>
                <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                  {categories.map(cat => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={selectedCategories.includes(cat)}
                        onChange={() => toggleCategory(cat)}
                        className="h-5 w-5 rounded border-gray-300 text-[#10a352] focus:ring-[#10a352]"
                      />
                      <span className="text-sm font-medium text-gray-600 group-hover:text-[#10a352]">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="mb-4 text-lg font-bold text-[#2b3445]">Price Range</h3>
                <div className="flex items-center gap-3 mb-4">
                  <input 
                    type="number" 
                    placeholder="Min"
                    value={priceRange.min}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#10a352]"
                  />
                  <input 
                    type="number" 
                    placeholder="Max"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#10a352]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[500, 1000, 5000, 10000].map(val => (
                    <button 
                      key={val}
                      onClick={() => setPriceRange({ min: '0', max: val.toString() })}
                      className="rounded-lg border border-gray-200 py-1.5 text-xs font-bold text-gray-600 hover:border-[#10a352] hover:text-[#10a352] transition-all"
                    >
                      Under {val >= 1000 ? `${val/1000}K` : val}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brands */}
              <div>
                <h3 className="mb-4 text-lg font-bold text-[#2b3445]">Brands</h3>
                <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                  {brands.map(brand => (
                    <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={selectedBrands.includes(brand)}
                        onChange={() => toggleBrand(brand)}
                        className="h-5 w-5 rounded border-gray-300 text-[#10a352] focus:ring-[#10a352]"
                      />
                      <span className="text-sm font-medium text-gray-600 group-hover:text-[#10a352]">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar - Mobile only filters button */}
            <div className="mb-6 flex items-center justify-between lg:hidden bg-white p-4 rounded-xl border border-gray-100">
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-bold text-gray-600"
              >
                <Filter size={18} />
                Filters
              </button>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-[#10a352] text-white' : 'text-gray-400 hover:bg-gray-100'}`}
                >
                  <LayoutGrid size={20} />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-[#10a352] text-white' : 'text-gray-400 hover:bg-gray-100'}`}
                >
                  <List size={20} />
                </button>
              </div>
            </div>

            {/* View Toggles - Desktop */}
            <div className="mb-6 hidden lg:flex items-center justify-end gap-2">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-[#10a352] text-white' : 'text-gray-400 hover:bg-gray-100'}`}
              >
                <LayoutGrid size={20} />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-[#10a352] text-white' : 'text-gray-400 hover:bg-gray-100'}`}
              >
                <List size={20} />
              </button>
            </div>

            {/* Active Filters Display */}
            {(selectedCategories.length > 0 || selectedBrands.length > 0 || selectedSubcategory || selectedBrand || priceRange.min || priceRange.max) && (
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="text-sm font-bold text-gray-500">Active Filters:</span>
                {selectedSubcategory && (
                  <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#10a352]">
                    <Folder size={12} />
                    <span>{selectedSubcategory.name}</span>
                    <button onClick={onClearFilter}><X size={12} /></button>
                  </div>
                )}
                {selectedBrand && (
                  <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#10a352]">
                    <Package size={12} />
                    <span>{selectedBrand.name}</span>
                    <button onClick={onClearFilter}><X size={12} /></button>
                  </div>
                )}
                {selectedCategories.map(cat => (
                  <div key={cat} className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#10a352]">
                    <span>{cat}</span>
                    <button onClick={() => toggleCategory(cat)}><X size={12} /></button>
                  </div>
                ))}
                {selectedBrands.map(brand => (
                  <div key={brand} className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#10a352]">
                    <span>{brand}</span>
                    <button onClick={() => toggleBrand(brand)}><X size={12} /></button>
                  </div>
                ))}
                <button 
                  onClick={handleClearAll}
                  className="text-xs font-bold text-gray-400 hover:text-[#10a352] hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Product Grid */}
            {loading ? (
              <div className="flex h-96 items-center justify-center">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#10a352] border-t-transparent"></div>
              </div>
            ) : error ? (
              <div className="py-20 text-center">
                <p className="text-xl font-bold text-red-500">Error: {error}</p>
                <button onClick={() => window.location.reload()} className="mt-6 rounded-full bg-[#10a352] px-8 py-3 font-bold text-white">Retry</button>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center bg-white rounded-2xl border border-gray-100">
                <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-50 text-gray-300">
                  <Package size={48} />
                </div>
                <h2 className="text-2xl font-bold text-[#2b3445]">No Products Found</h2>
                <p className="mt-2 max-w-md text-gray-500">Try adjusting your filters or search query to find what you're looking for.</p>
                <button onClick={handleClearAll} className="mt-8 rounded-xl bg-[#10a352] px-10 py-3.5 font-bold text-white">Clear All Filters</button>
              </div>
            ) : (
              <>
                <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
                  {displayProducts.map((product) => (
                    <ProductCard 
                      key={product.id || product._id} 
                      product={product} 
                      onViewDetails={() => onViewProduct?.(product)}
                      onToggleWishlist={onToggleWishlist}
                      onAddToCart={onAddToCart}
                      isInWishlist={isInWishlist(product.id || product._id)}
                    />
                  ))}
                </div>
                
                {visibleCount < filteredProducts.length && (
                  <div className="mt-12 flex justify-center">
                    <button 
                      onClick={handleLoadMore}
                      className="group flex items-center gap-2 rounded-full bg-[#10a352] px-10 py-4 font-display text-lg font-bold text-white shadow-lg transition-all hover:scale-105 hover:bg-[#0d8a45] active:scale-95"
                    >
                      Show More Products
                      <svg 
                        className="h-5 w-5 transition-transform group-hover:translate-y-1" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      
      {/* Features Bar at bottom */}
      <div className="bg-white border-t border-gray-100 mt-12">
        <Features />
      </div>
    </div>
  );
};
