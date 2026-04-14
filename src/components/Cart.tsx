import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Plus, Minus, ShoppingCart, ChevronRight, ShieldCheck, Truck, ArrowLeft, X } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  quantity: number;
  sku?: string;
}

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onContinueShopping: () => void;
  onCheckout: () => void;
}

export const Cart: React.FC<CartProps> = ({
  items,
  onUpdateQuantity,
  onRemove,
  onClear,
  onContinueShopping,
  onCheckout
}) => {
  const [itemToRemove, setItemToRemove] = useState<CartItem | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 0; // Free shipping as per image
  const total = subtotal + shipping;

  const handleRemoveClick = (item: CartItem) => {
    setItemToRemove(item);
  };

  const confirmRemove = () => {
    if (itemToRemove) {
      onRemove(itemToRemove.id);
      setItemToRemove(null);
    }
  };

  const truncateName = (name: string) => {
    const words = name.split(' ');
    if (words.length <= 2) return name;
    return words.slice(0, 2).join(' ') + '...';
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center bg-[#f8fafc]">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-xl">
          <ShoppingCart className="h-12 w-12 text-[#10a352]" />
        </div>
        <h2 className="text-3xl font-bold text-[#2b3445] mb-4">Your Cart is Empty</h2>
        <p className="text-[#7d879c] mb-8 max-w-md">Looks like you haven't added anything to your cart yet. Start exploring our fresh products!</p>
        <button 
          onClick={onContinueShopping}
          className="rounded-full bg-[#10a352] px-10 py-4 font-display text-lg font-bold text-white shadow-lg transition-all hover:scale-[1.05] hover:bg-[#0d8a45]"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#f8fafc] py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-[#7d879c]">
          <button onClick={onContinueShopping} className="hover:text-[#10a352]">Home</button>
          <ChevronRight size={14} />
          <span className="font-medium text-[#2b3445]">Shopping Cart</span>
        </nav>

        {/* Header */}
        <div className="mb-10 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#10a352] text-white shadow-lg shadow-emerald-100">
            <ShoppingCart size={24} />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold text-[#2b3445]">Shopping Cart</h1>
            <p className="text-[#7d879c]">You have <span className="font-bold text-[#10a352]">{items.length} items</span> in your cart</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Cart Items List */}
          <div className="lg:col-span-8">
            <div className="space-y-6">
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="group relative overflow-hidden rounded-[24px] border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-md md:p-8"
                  >
                    <div className="flex flex-col gap-6 md:flex-row md:items-center">
                      {/* Product Image */}
                      <div className="relative h-40 w-full overflow-hidden rounded-2xl bg-[#f8fafc] md:h-36 md:w-36">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute bottom-3 left-3 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-bold text-white">
                          In Stock
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className="flex-1">
                        <div className="mb-2 flex items-start justify-between">
                          <div>
                            <h3 className="font-display text-2xl font-bold text-[#2b3445] group-hover:text-[#10a352] transition-colors leading-tight" title={item.name}>
                              {truncateName(item.name)}
                            </h3>
                            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#7d879c]">
                              <span className="rounded-full bg-emerald-50 px-3 py-1 font-bold text-emerald-600">
                                {item.category}
                              </span>
                              {item.sku && (
                                <span className="flex items-center gap-1.5 font-medium">
                                  SKU: <span className="font-bold text-[#2b3445]">{item.sku}</span>
                                </span>
                              )}
                            </div>
                          </div>
                          <button 
                            onClick={() => handleRemoveClick(item)}
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-500 transition-all hover:bg-red-500 hover:text-white"
                          >
                            <Trash2 size={22} />
                          </button>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
                          <div className="flex flex-col">
                            <span className="text-lg font-bold text-[#10a352]">{item.price} EGP</span>
                            <span className="text-xs font-medium text-[#7d879c]">per unit</span>
                          </div>

                          {/* Quantity Selector */}
                          <div className="flex items-center gap-4 rounded-full border border-gray-100 bg-[#f8fafc] p-1.5">
                            <button 
                              onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#7d879c] shadow-sm transition-all hover:bg-[#10a352] hover:text-white"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="w-8 text-center font-display text-xl font-bold text-[#2b3445]">{item.quantity}</span>
                            <button 
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#7d879c] shadow-sm transition-all hover:bg-[#10a352] hover:text-white"
                            >
                              <Plus size={16} />
                            </button>
                          </div>

                          <div className="text-right">
                            <span className="block text-xs font-bold uppercase tracking-wider text-[#7d879c] mb-1">Total</span>
                            <span className="text-2xl font-black text-[#2b3445]">{item.price * item.quantity} EGP</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <button 
                onClick={onContinueShopping}
                className="flex items-center gap-2 font-bold text-[#7d879c] transition-colors hover:text-[#10a352]"
              >
                <ArrowLeft size={18} />
                Continue Shopping
              </button>
              <button 
                onClick={onClear}
                className="flex items-center gap-2 font-bold text-red-500 transition-colors hover:text-red-600"
              >
                <Trash2 size={18} />
                Clear all items
              </button>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl shadow-gray-200/50">
                <div className="bg-[#10a352] p-6 text-white">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                      <ShoppingCart size={20} />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-bold">Order Summary</h2>
                      <p className="text-sm text-emerald-100">{items.length} items in your cart</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {/* Free Shipping Banner */}
                  <div className="mb-6 flex items-center gap-4 rounded-2xl bg-emerald-50 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#10a352] shadow-sm">
                      <Truck size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#10a352]">Free Shipping!</p>
                      <p className="text-[11px] text-[#7d879c]">You qualify for free delivery</p>
                    </div>
                  </div>

                  <div className="space-y-4 border-b border-dashed border-gray-100 pb-6">
                    <div className="flex justify-between text-[#7d879c]">
                      <span>Subtotal</span>
                      <span className="font-bold text-[#2b3445]">{subtotal} EGP</span>
                    </div>
                    <div className="flex justify-between text-[#7d879c]">
                      <span>Shipping</span>
                      <span className="font-bold text-[#10a352]">FREE</span>
                    </div>
                  </div>

                  <div className="py-6">
                    <div className="mb-6 flex items-end justify-between">
                      <span className="text-xl font-bold text-[#2b3445]">Total</span>
                      <div className="text-right">
                        <span className="text-2xl font-black text-[#2b3445]">{total} EGP</span>
                      </div>
                    </div>

                    <button className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-200 py-3 text-sm font-bold text-[#7d879c] transition-all hover:border-[#10a352] hover:text-[#10a352]">
                      <Plus size={16} />
                      Apply Promo Code
                    </button>

                    <button 
                      onClick={onCheckout}
                      className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#10a352] py-4 font-display text-lg font-bold text-white shadow-lg shadow-emerald-100 transition-all hover:scale-[1.02] hover:bg-[#0d8a45] active:scale-[0.98]"
                    >
                      <ShieldCheck size={22} />
                      Secure Checkout
                    </button>
                  </div>

                  <div className="flex flex-col gap-3 pt-2">
                    <div className="flex items-center justify-center gap-2 text-[11px] font-medium text-[#7d879c]">
                      <ShieldCheck size={14} className="text-emerald-500" />
                      Secure Payment
                      <span className="mx-1 h-1 w-1 rounded-full bg-gray-200" />
                      <Truck size={14} className="text-blue-500" />
                      Fast Delivery
                    </div>
                    <button 
                      onClick={onContinueShopping}
                      className="text-center text-sm font-bold text-[#7d879c] transition-colors hover:text-[#10a352]"
                    >
                      ← Continue Shopping
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Remove Confirmation Modal */}
      <AnimatePresence>
        {itemToRemove && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setItemToRemove(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md overflow-hidden rounded-[32px] bg-white p-8 text-center shadow-2xl"
            >
              <div className="mb-6 flex justify-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
                  <Trash2 size={36} className="text-red-500" />
                </div>
              </div>
              
              <h2 className="mb-2 font-display text-3xl font-bold text-[#2b3445]">Remove Item?</h2>
              <p className="mb-10 text-lg font-medium text-[#7d879c]">
                Remove <span className="font-bold text-[#2b3445]">{itemToRemove.name}</span> from your cart?
              </p>

              <div className="flex gap-4">
                <button 
                  onClick={() => setItemToRemove(null)}
                  className="flex-1 rounded-2xl bg-gray-100 py-4 font-display text-lg font-bold text-[#2b3445] transition-all hover:bg-gray-200 active:scale-95"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmRemove}
                  className="flex-1 rounded-2xl bg-red-500 py-4 font-display text-lg font-bold text-white shadow-lg shadow-red-100 transition-all hover:bg-red-600 active:scale-95"
                >
                  Remove
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
