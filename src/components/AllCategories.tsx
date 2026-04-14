import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Layers, ChevronRight, Package, ShieldCheck, Headphones } from 'lucide-react';

interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

interface AllCategoriesProps {
  onBack: () => void;
  onCategoryClick: (category: any) => void;
}

export const AllCategories = ({ onBack, onCategoryClick }: AllCategoriesProps) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://ecommerce.routemisr.com/api/v1/categories');
        if (!response.ok) {
          throw new Error('Failed to fetch categories');
        }
        const data = await response.json();
        setCategories(data.data || []);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Green Header Section */}
      <div className="bg-[#2ecc71] py-16 text-white">
        <div className="container mx-auto px-4">
          <nav className="mb-6 flex items-center gap-2 text-sm font-medium opacity-90">
            <span onClick={onBack} className="cursor-pointer hover:underline">Home</span>
            <span className="opacity-60">/</span>
            <span className="font-bold">Categories</span>
          </nav>
          
          <div className="flex items-center gap-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md shadow-lg md:h-20 md:w-20">
              <Layers size={40} className="text-white" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                All Categories
              </h1>
              <p className="mt-2 text-base font-medium opacity-90 md:text-xl">
                Browse our wide range of product categories
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Grid Section */}
      <div className="container mx-auto px-4 py-16">
        {loading ? (
          <div className="flex h-96 items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#2ecc71] border-t-transparent"></div>
          </div>
        ) : error ? (
          <div className="py-20 text-center">
            <p className="text-xl font-bold text-red-500">Error: {error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full bg-[#2ecc71] px-8 py-3 font-bold text-white shadow-lg transition-all hover:scale-105 hover:bg-[#27ae60]"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {categories.map((category, index) => (
              <motion.div
                key={category._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onCategoryClick(category)}
                className="group cursor-pointer rounded-3xl border border-gray-100 bg-white p-6 transition-all hover:border-[#2ecc71] hover:shadow-xl"
              >
                <div className="relative mb-6 flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl bg-gray-50 p-4">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-center">
                  <h3 className="font-display text-lg font-bold text-[#2b3445] transition-colors group-hover:text-[#2ecc71]">
                    {category.name}
                  </h3>
                  <div className="mt-2 flex items-center justify-center gap-1 text-xs font-bold text-[#2ecc71] hover:underline">
                    <span>View Subcategories</span>
                    <ChevronRight size={12} />
                  </div>
                </div>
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
