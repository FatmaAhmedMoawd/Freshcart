import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface Category {
  _id: string;
  name: string;
  image: string;
}

export const Categories = ({ onViewAll, onCategoryClick }: { onViewAll?: () => void; onCategoryClick?: (category: any) => void }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('https://ecommerce.routemisr.com/api/v1/categories');
        const data = await response.json();
        setCategories(data.data || []);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-1.5 rounded-full bg-emerald-600" />
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Shop By <span className="text-emerald-600">Category</span>
          </h2>
        </div>
        <button 
          onClick={onViewAll}
          className="flex items-center gap-2 font-semibold text-emerald-600 hover:underline"
        >
          View All Categories <ArrowRight size={18} />
        </button>
      </div>
      
      {loading ? (
        <div className="flex h-40 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent"></div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {categories.slice(0, 10).map((category) => (
            <motion.button
              key={category._id}
              whileHover={{ y: -5 }}
              onClick={() => onCategoryClick?.(category)}
              className="flex flex-col items-center gap-4 rounded-xl border border-gray-100 bg-white p-6 transition-all hover:border-emerald-100 hover:shadow-lg"
            >
              <div className="relative h-24 w-24 overflow-hidden rounded-full bg-gray-50">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-center font-bold text-gray-700">{category.name}</span>
            </motion.button>
          ))}
        </div>
      )}
    </section>
  );
};
