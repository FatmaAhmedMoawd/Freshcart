import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Package, ShieldCheck, Heart, ShoppingCart, Star } from 'lucide-react';
import { ProductCard } from './ProductCard';

interface BrandDetailsProps {
  brand: any;
  onBack: () => void;
  onViewProduct: (product: any) => void;
  onToggleWishlist: (product: any) => void;
  onAddToCart: (product: any) => void;
  isInWishlist: (productId: string) => boolean;
}

export const BrandDetails = ({ 
  brand, 
  onBack, 
  onViewProduct, 
  onToggleWishlist, 
  onAddToCart, 
  isInWishlist 
}: BrandDetailsProps) => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBrandProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products?brand=${brand._id}`);
        if (response.ok) {
          const data = await response.json();
          setProducts(data.data || []);
        }
      } catch (err) {
        console.error('Error fetching brand products:', err);
      } finally {
        setLoading(false);
      }
    };

    if (brand?._id) {
      fetchBrandProducts();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [brand]);

  if (!brand) return null;

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Brand Hero Section */}
      <div className="relative overflow-hidden bg-white border-b border-gray-100">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-emerald-50/30 opacity-50" />
        
        <div className="container relative mx-auto px-4 py-12 md:py-20">
          <button 
            onClick={onBack}
            className="mb-8 flex items-center gap-2 text-sm font-bold text-gray-500 transition-colors hover:text-[#9333ea]"
          >
            <ChevronLeft size={20} />
            Back to Brands
          </button>

          <div className="flex flex-col items-center gap-8 md:flex-row md:items-start">
            {/* Brand Logo Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative flex h-48 w-48 flex-shrink-0 items-center justify-center rounded-[40px] bg-white p-8 shadow-2xl shadow-purple-100/50 border border-gray-50"
            >
              <img 
                src={brand.image} 
                alt={brand.name}
                className="h-full w-full object-contain"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-3 -end-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg">
                <ShieldCheck size={20} />
              </div>
            </motion.div>

            {/* Brand Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="mb-4 flex flex-wrap justify-center gap-3 md:justify-start">
                <span className="rounded-full bg-purple-100 px-4 py-1 text-xs font-bold text-[#9333ea]">Official Brand</span>
                <span className="rounded-full bg-emerald-100 px-4 py-1 text-xs font-bold text-emerald-600">Verified Partner</span>
              </div>
              
              <h1 className="font-display text-4xl font-black text-[#2b3445] md:text-6xl lg:text-7xl">
                {brand.name}
              </h1>
              
              <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-gray-500 md:text-xl">
                Explore the exclusive collection from {brand.name}. We bring you the finest products with a focus on quality, innovation, and style.
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-8 md:justify-start">
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-[#2b3445]">{products.length}</span>
                  <span className="text-sm font-bold uppercase tracking-wider text-gray-400">Products</span>
                </div>
                <div className="h-12 w-px bg-gray-200 hidden md:block" />
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-[#2b3445]">4.9</span>
                  <div className="flex gap-0.5 text-[#ffb400]">
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                  </div>
                </div>
                <div className="h-12 w-px bg-gray-200 hidden md:block" />
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-[#2b3445]">24h</span>
                  <span className="text-sm font-bold uppercase tracking-wider text-gray-400">Avg. Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid Section */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#2b3445]">
              Brand <span className="text-[#9333ea]">Collection</span>
            </h2>
            <p className="mt-2 text-gray-500">Showing all available products from {brand.name}</p>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold text-gray-400">Sort by:</span>
            <select className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-[#2b3445] outline-none focus:border-[#9333ea]">
              <option>Newest First</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Most Popular</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex h-96 items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#9333ea] border-t-transparent"></div>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard 
                key={product._id}
                product={product}
                onViewDetails={() => onViewProduct(product)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                isInWishlist={isInWishlist(product._id)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center bg-white rounded-[40px] border border-gray-100">
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-50 text-gray-300">
              <Package size={48} />
            </div>
            <h3 className="text-2xl font-bold text-[#2b3445]">No Products Found</h3>
            <p className="mt-2 text-gray-500">This brand doesn't have any products listed at the moment.</p>
            <button 
              onClick={onBack}
              className="mt-8 rounded-2xl bg-[#9333ea] px-10 py-4 font-bold text-white shadow-lg transition-all hover:scale-105 hover:bg-[#7e22ce]"
            >
              Explore Other Brands
            </button>
          </div>
        )}
      </div>

      {/* Brand Features */}
      <div className="bg-white py-20 border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50 text-[#9333ea]">
                <ShieldCheck size={32} />
              </div>
              <h4 className="text-xl font-bold text-[#2b3445]">Authentic Products</h4>
              <p className="mt-2 text-gray-500">Every item from {brand.name} is guaranteed 100% original and authentic.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <Heart size={32} />
              </div>
              <h4 className="text-xl font-bold text-[#2b3445]">Customer Favorite</h4>
              <p className="mt-2 text-gray-500">{brand.name} is one of our top-rated brands with high customer satisfaction.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <ShoppingCart size={32} />
              </div>
              <h4 className="text-xl font-bold text-[#2b3445]">Exclusive Deals</h4>
              <p className="mt-2 text-gray-500">Get access to exclusive offers and newest arrivals from {brand.name} first.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
