import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Folder } from 'lucide-react';

interface Subcategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

interface SubcategoriesProps {
  category: {
    id: string;
    name: string;
    image?: string;
  };
  onBack: () => void;
  onSubcategoryClick: (subcategory: Subcategory) => void;
}

export const Subcategories = ({ category, onBack, onSubcategoryClick }: SubcategoriesProps) => {
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSubcategories = async () => {
      try {
        setLoading(true);
        // The user specifically asked for this link
        const response = await fetch('https://ecommerce.routemisr.com/api/v1/subcategories');
        if (!response.ok) {
          throw new Error('Failed to fetch subcategories');
        }
        const result = await response.json();
        // The user mentioned "only 40" and the API returns 40 results
        setSubcategories(result.data || []);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSubcategories();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [category.id]);

  return (
    <div className="min-h-screen bg-white">
      {/* Green Header Section */}
      <div className="bg-[#2ecc71] py-16 text-white">
        <div className="container mx-auto px-4">
          <nav className="mb-6 flex items-center gap-2 text-sm font-medium opacity-90">
            <span onClick={onBack} className="cursor-pointer hover:underline">Home</span>
            <span className="opacity-60">/</span>
            <span onClick={onBack} className="cursor-pointer hover:underline">Categories</span>
            <span className="opacity-60">/</span>
            <span className="font-bold">{category.name}</span>
          </nav>
          
          <div className="flex items-center gap-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md shadow-lg md:h-20 md:w-20">
              {category.image ? (
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="h-full w-full rounded-2xl object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <Folder size={40} className="text-white" />
              )}
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                {category.name}
              </h1>
              <p className="mt-2 text-base font-medium opacity-90 md:text-xl">
                Choose a subcategory to browse products
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subcategories Grid Section */}
      <div className="container mx-auto px-4 py-12">
        <button 
          onClick={onBack}
          className="mb-8 flex items-center gap-2 font-bold text-gray-600 hover:text-[#2ecc71]"
        >
          <ArrowLeft size={20} />
          <span>Back to Categories</span>
        </button>

        <h2 className="mb-8 text-2xl font-bold text-[#2b3445]">
          {subcategories.length} Subcategories in {category.name}
        </h2>

        {loading ? (
          <div className="flex h-64 items-center justify-center">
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
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {subcategories.map((sub, index) => (
              <motion.button
                key={sub._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.01 }}
                whileHover={{ y: -4, scale: 1.02 }}
                onClick={() => onSubcategoryClick(sub)}
                className="group w-full cursor-pointer rounded-2xl border border-gray-100 bg-white p-5 text-left transition-all hover:border-[#2ecc71] hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-[#2ecc71] transition-colors group-hover:bg-[#2ecc71] group-hover:text-white">
                  <Folder size={24} />
                </div>
                <h3 className="font-display text-lg font-bold text-[#2b3445] transition-colors group-hover:text-[#2ecc71]">
                  {sub.name}
                </h3>
                <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-[#2ecc71] opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100">
                  <span>Browse Products</span>
                  <ArrowLeft size={12} className="rotate-180" />
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
