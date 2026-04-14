import React, { useEffect, useState } from 'react';
import { ProductCard } from './ProductCard';

interface FeaturedProductsProps {
  onViewProduct?: (product: any) => void;
  onToggleWishlist?: (product: any) => void;
  onAddToCart?: (product: any) => void;
  wishlist?: any[];
  products: any[];
  totalProducts: number;
  onLoadMore: () => void;
  loading: boolean;
  error: string | null;
}

export const FeaturedProducts = ({ 
  onViewProduct, 
  onToggleWishlist, 
  onAddToCart, 
  wishlist = [],
  products,
  totalProducts,
  onLoadMore,
  loading,
  error
}: FeaturedProductsProps) => {
  const isInWishlist = (productId: string) => {
    return wishlist.some(item => (item.id || item._id) === productId);
  };

  if (loading) {
    return (
      <section className="container mx-auto px-4 py-16">
        <div className="flex h-64 items-center justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent"></div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="container mx-auto px-4 py-16 text-center">
        <p className="text-red-500">Error: {error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-4 rounded-lg bg-emerald-600 px-6 py-2 text-white"
        >
          Retry
        </button>
      </section>
    );
  }

  // Limit to 40 products as requested by the user
  const displayProducts = products.slice(0, 40);

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Featured Products</h2>
          <p className="mt-2 text-gray-500">Handpicked items just for you</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="rounded-full border border-emerald-600 bg-emerald-600 px-6 py-2 text-sm font-bold text-white transition-all">
            All
          </button>
          <button className="rounded-full border border-gray-200 px-6 py-2 text-sm font-bold text-gray-600 hover:border-emerald-600 hover:text-emerald-600 transition-all">
            Fashion
          </button>
          <button className="rounded-full border border-gray-200 px-6 py-2 text-sm font-bold text-gray-600 hover:border-emerald-600 hover:text-emerald-600 transition-all">
            Electronics
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {products.map((product) => (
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

      {products.length < totalProducts && (
        <div className="mt-12 flex justify-center">
          <button 
            onClick={onLoadMore}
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
    </section>
  );
};
