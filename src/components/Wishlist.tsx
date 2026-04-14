import React from 'react';
import { Trash2, ShoppingCart, ChevronRight, Heart, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface WishlistProps {
  items: any[];
  onRemove: (productId: string) => void;
  onAddToCart: (product: any) => void;
  onContinueShopping: () => void;
  onProductClick: (product: any) => void;
}

export const Wishlist = ({ items, onRemove, onAddToCart, onContinueShopping, onProductClick }: WishlistProps) => {
  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20">
      {/* Breadcrumbs */}
      <div className="border-b border-gray-100 bg-white py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-2 text-sm font-medium text-[#7d879c]">
            <button onClick={onContinueShopping} className="hover:text-[#10a352]">Home</button>
            <ChevronRight size={14} />
            <span className="text-[#2b3445]">Wishlist</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        {/* Header */}
        <div className="mb-10 flex items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">
            <Heart size={32} className="text-red-500" fill="currentColor" />
          </div>
          <div>
            <h1 className="font-display text-4xl font-bold text-[#2b3445]">My Wishlist</h1>
            <p className="text-lg font-medium text-[#7d879c]">{items.length} items saved</p>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[32px] bg-white py-20 shadow-sm">
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-emerald-50 text-[#10a352]">
              <Heart size={48} />
            </div>
            <h2 className="mb-2 text-2xl font-bold text-[#2b3445]">Your wishlist is empty</h2>
            <p className="mb-8 text-[#7d879c]">Save your favorite items to keep track of them.</p>
            <button 
              onClick={onContinueShopping}
              className="flex items-center gap-2 rounded-full bg-[#10a352] px-8 py-3 font-display text-lg font-bold text-white transition-all hover:bg-[#0d8a45]"
            >
              <ArrowLeft size={20} /> Continue Shopping
            </button>
          </div>
        ) : (
          <div className="overflow-hidden rounded-[32px] bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-gray-50 bg-[#fcfdfe]">
                    <th className="px-8 py-6 text-sm font-bold uppercase tracking-wider text-[#7d879c]">Product</th>
                    <th className="px-8 py-6 text-sm font-bold uppercase tracking-wider text-[#7d879c]">Price</th>
                    <th className="px-8 py-6 text-sm font-bold uppercase tracking-wider text-[#7d879c]">Status</th>
                    <th className="px-8 py-6 text-sm font-bold uppercase tracking-wider text-[#7d879c]">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {items.map((item) => {
                    const id = item.id || item._id;
                    const title = item.title || item.name;
                    const image = item.imageCover || item.image;
                    const category = item.category?.name || item.category || "General";
                    const price = item.price;

                    return (
                      <motion.tr 
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        key={id} 
                        className="group transition-colors hover:bg-[#fcfdfe]"
                      >
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-5">
                            <button 
                              onClick={() => onProductClick(item)}
                              className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 transition-transform hover:scale-105"
                            >
                              <img 
                                src={image} 
                                alt={title} 
                                className="h-full w-full object-contain"
                                referrerPolicy="no-referrer"
                              />
                            </button>
                            <div>
                              <button 
                                onClick={() => onProductClick(item)}
                                className="text-left"
                              >
                                <h3 className="text-lg font-bold text-[#2b3445] group-hover:text-[#10a352] transition-colors">
                                  {title}
                                </h3>
                              </button>
                              <p className="text-sm font-medium text-[#7d879c]">{category}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className="font-display text-xl font-bold text-[#2b3445]">{price} EGP</span>
                        </td>
                        <td className="px-8 py-6">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#10a352]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#10a352]"></span>
                            In Stock
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                            <button 
                              onClick={() => onAddToCart(item)}
                              className="flex items-center gap-2 rounded-xl bg-[#10a352] px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-[#0d8a45] active:scale-95"
                            >
                              <ShoppingCart size={18} /> Add to Cart
                            </button>
                            <button 
                              onClick={() => onRemove(id)}
                              className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-100 text-[#7d879c] transition-all hover:border-red-100 hover:bg-red-50 hover:text-red-500 active:scale-95"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="mt-10">
          <button 
            onClick={onContinueShopping}
            className="flex items-center gap-2 text-lg font-bold text-[#7d879c] transition-colors hover:text-[#10a352]"
          >
            <ArrowLeft size={20} /> Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};
