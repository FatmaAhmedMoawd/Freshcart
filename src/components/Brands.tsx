import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Tag, ChevronRight, Package, Headphones, ShieldCheck, X, Heart, ShoppingCart } from 'lucide-react';

interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

interface BrandsProps {
  onHome: () => void;
  onBrandClick: (brand: any) => void;
}

export const Brands = ({ onHome, onBrandClick }: BrandsProps) => {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://ecommerce.routemisr.com/api/v1/brands');
        if (!response.ok) {
          throw new Error('Failed to fetch brands');
        }
        const result = await response.json();
        setBrands(result.data || []);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBrands();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-white min-h-screen">
      {/* Purple Header Section */}
      <div className="bg-gradient-to-r from-[#a855f7] to-[#9333ea] py-16 text-white">
        <div className="container mx-auto px-4">
          <nav className="mb-6 flex items-center gap-2 text-sm font-medium opacity-90">
            <span onClick={onHome} className="cursor-pointer hover:underline">Home</span>
            <span className="opacity-60">/</span>
            <span className="font-bold">Brands</span>
          </nav>
          
          <div className="flex items-center gap-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-[24px] bg-white/20 backdrop-blur-md shadow-lg">
              <Tag size={40} className="text-white" />
            </div>
            <div>
              <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                Top Brands
              </h1>
              <p className="mt-3 text-lg font-medium opacity-90 md:text-xl">
                Shop from your favorite brands
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Brands Grid Section */}
      <div className="container mx-auto px-4 py-16">
        {loading ? (
          <div className="flex h-96 items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#9333ea] border-t-transparent"></div>
          </div>
        ) : error ? (
          <div className="py-20 text-center">
            <p className="text-xl font-bold text-red-500">Error: {error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full bg-[#9333ea] px-8 py-3 font-bold text-white shadow-lg transition-all hover:scale-105 hover:bg-[#7e22ce]"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {brands.map((brand, index) => (
              <motion.div
                key={brand._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onBrandClick(brand)}
                className="group flex flex-col items-center cursor-pointer rounded-2xl border border-gray-100 bg-white p-6 transition-all hover:border-[#9333ea] hover:shadow-xl hover:shadow-purple-100/50"
              >
                <div className="relative mb-4 flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-white p-4">
                  <img 
                    src={brand.image} 
                    alt={brand.name}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-center font-display text-base font-bold text-[#2b3445] transition-colors group-hover:text-[#9333ea]">
                  {brand.name}
                </h3>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Trust Badges Footer */}
      <div className="bg-[#f0fdf4] py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <Package size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#2b3445]">Free Shipping</p>
                <p className="text-xs text-[#7d879c]">On orders over 500 EGP</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <ChevronRight size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#2b3445]">Easy Returns</p>
                <p className="text-xs text-[#7d879c]">14-day return policy</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <ShieldCheck size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#2b3445]">Secure Payment</p>
                <p className="text-xs text-[#7d879c]">100% secure checkout</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <Headphones size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#2b3445]">24/7 Support</p>
                <p className="text-xs text-[#7d879c]">Contact us anytime</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
