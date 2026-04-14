import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, Heart, User, Menu, Phone, ChevronDown, Mail, Truck, Gift, UserPlus, Headphones, ChevronRight, MapPin, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  user?: any;
  onLogout?: () => void;
  onSignInClick: () => void;
  onSignUpClick: () => void;
  onLogoClick: () => void;
  onShopClick: () => void;
  onWishlistClick: () => void;
  onCartClick: () => void;
  onCategoriesClick: () => void;
  onCategoryClick: (category: any) => void;
  onBrandsClick: () => void;
  onOrdersClick: () => void;
  onMyAccountClick: () => void;
  wishlistCount: number;
  cartCount: number;
  currentLanguage: 'en' | 'ar';
  onLanguageChange: (lang: 'en' | 'ar') => void;
}

export const Header = ({ 
  user,
  onLogout,
  onSignInClick, 
  onSignUpClick, 
  onLogoClick, 
  onShopClick, 
  onWishlistClick, 
  onCartClick,
  onCategoriesClick,
  onCategoryClick,
  onBrandsClick,
  onOrdersClick,
  onMyAccountClick,
  wishlistCount,
  cartCount,
  currentLanguage,
  onLanguageChange
}: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('https://ecommerce.routemisr.com/api/v1/categories');
        const data = await response.json();
        setCategories(data.data || []);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full bg-white shadow-sm">
      {/* Top Bar */}
      <div className="hidden border-b border-gray-100 bg-white py-2 md:block">
        <div className="container mx-auto flex items-center justify-between px-4 text-[13px] text-[#2b3445]">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Truck size={16} className="text-[#10a352]" /> Free Shipping on Orders 500 EGP
            </span>
            <span className="flex items-center gap-2">
              <Gift size={16} className="text-[#10a352]" /> New Arrivals Daily
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone size={14} /> {user?.phone || '+1 (800) 123-4567'}
            </span>
            <span className="flex items-center gap-2">
              <Mail size={14} /> {user?.email || 'support@freshcart.com'}
            </span>
            <div className="h-4 w-[1px] bg-gray-200"></div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => onLanguageChange('en')}
                className={`flex items-center gap-1 transition-colors ${currentLanguage === 'en' ? 'text-[#10a352] font-black' : 'hover:text-[#10a352]'}`}
              >
                <span className="font-bold">EN</span>
              </button>
              <div className="h-3 w-[1px] bg-gray-200"></div>
              <button 
                onClick={() => onLanguageChange('ar')}
                className={`flex items-center gap-1 transition-colors ${currentLanguage === 'ar' ? 'text-[#10a352] font-black' : 'hover:text-[#10a352]'}`}
              >
                <span className="font-bold">AR</span>
              </button>
            </div>
            <div className="h-4 w-[1px] bg-gray-200"></div>
            {!user ? (
              <div className="flex items-center gap-4">
                <button 
                  onClick={onSignInClick}
                  className="flex items-center gap-1.5 hover:text-[#10a352]"
                >
                  <User size={14} /> Sign In
                </button>
                <button 
                  onClick={onSignUpClick}
                  className="flex items-center gap-1.5 hover:text-[#10a352]"
                >
                  <UserPlus size={14} /> Sign Up
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <button 
                  onClick={onMyAccountClick}
                  className="flex items-center gap-1.5 font-medium hover:text-[#10a352]"
                >
                  <User size={14} /> {user.name || 'Fatima Ahmed'}
                </button>
                <button 
                  onClick={onLogout}
                  className="flex items-center gap-1.5 hover:text-red-500"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-5">
        <div className="flex items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu size={24} />
            </button>
            <div 
              onClick={onLogoClick}
              className="flex cursor-pointer items-center gap-2 text-[32px] font-bold text-[#2b3445]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 10H14L16.5 25H30L32.5 15H16" stroke="#10a352" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="18" cy="32" r="2.5" fill="#10a352"/>
                  <circle cx="28" cy="32" r="2.5" fill="#10a352"/>
                  <path d="M10 10L8 6H4" stroke="#10a352" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="font-display tracking-tight">FreshCart</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden flex-1 max-w-[500px] md:block">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for products, brands and more."
                className="w-full rounded-full border border-gray-200 bg-white px-6 py-3 text-sm focus:border-[#10a352] focus:outline-none"
              />
              <button className="absolute right-1.5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#10a352] text-white hover:bg-[#0d8a45]">
                <Search size={20} />
              </button>
            </div>
          </div>

          {/* Navigation & Actions */}
          <div className="flex items-center gap-3 md:gap-8">
            <nav className="hidden items-center gap-8 font-sans text-[15px] font-medium text-[#2b3445] lg:flex">
              <button 
                onClick={onLogoClick}
                className="hover:text-[#10a352] transition-colors"
              >
                Home
              </button>
              <button 
                onClick={onShopClick}
                className="hover:text-[#10a352] transition-colors"
              >
                Shop
              </button>
              
              {/* Categories Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => {
                    setIsCategoriesOpen(!isCategoriesOpen);
                    onCategoriesClick();
                  }}
                  className="flex items-center gap-1 hover:text-[#10a352]"
                >
                  Categories <ChevronDown size={14} className={`transition-transform ${isCategoriesOpen ? 'rotate-180' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {isCategoriesOpen && (
                    <>
                      <div 
                        className="fixed inset-0 z-40" 
                        onClick={() => setIsCategoriesOpen(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute left-0 top-full z-50 mt-2 w-56 rounded-xl border border-gray-100 bg-white py-3 shadow-xl"
                      >
                        {categories.slice(0, 5).map((cat) => (
                          <button
                            key={cat._id}
                            onClick={() => {
                              onCategoryClick(cat);
                              setIsCategoriesOpen(false);
                            }}
                            className="block w-full px-6 py-2.5 text-start text-[15px] text-[#2b3445] transition-colors hover:bg-[#f0f9f4] hover:text-[#10a352]"
                          >
                            {cat.name}
                          </button>
                        ))}
                        <div className="mx-4 my-2 border-t border-gray-50" />
                        <button
                          onClick={() => {
                            onCategoriesClick();
                            setIsCategoriesOpen(false);
                          }}
                          className="flex w-full items-center justify-between px-6 py-2 text-[15px] font-bold text-[#10a352] transition-colors hover:bg-[#f0f9f4]"
                        >
                          View All Categories
                          <ChevronRight size={14} />
                        </button>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              <button 
                onClick={onBrandsClick}
                className="hover:text-[#10a352] transition-colors"
              >
                Brands
              </button>
              <button 
                onClick={onOrdersClick}
                className="hover:text-[#10a352] transition-colors"
              >
                Orders
              </button>
            </nav>

            <div className="flex items-center gap-6">
              {/* Support */}
              <div className="hidden items-center gap-3 lg:flex">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f9f4] text-[#10a352]">
                  <Headphones size={20} />
                </div>
                <div className="leading-tight">
                  <p className="text-[11px] text-[#7d879c]">Support</p>
                  <p className="text-[13px] font-bold text-[#2b3445]">24/7 Help</p>
                </div>
              </div>

              <div className="h-8 w-[1px] bg-gray-200 hidden lg:block"></div>

              {/* Icons */}
              <div className="flex items-center gap-5">
                <button 
                  onClick={onWishlistClick}
                  className="relative text-[#2b3445] hover:text-[#10a352]"
                >
                  <Heart size={26} />
                  {wishlistCount > 0 && (
                    <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[11px] font-bold text-white">
                      {wishlistCount}
                    </span>
                  )}
                </button>
                <button 
                  onClick={onCartClick}
                  className="relative text-[#2b3445] hover:text-[#10a352]"
                >
                  <ShoppingCart size={26} />
                  {cartCount > 0 && (
                    <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#10a352] text-[11px] font-bold text-white">
                      {cartCount}
                    </span>
                  )}
                </button>
                
                {!user ? (
                  <button 
                    onClick={onSignInClick}
                    className="hidden items-center gap-2 rounded-full bg-[#10a352] px-6 py-2.5 font-display text-base font-bold text-white transition-all hover:bg-[#0d8a45] md:flex"
                  >
                    <span>Sign In</span>
                  </button>
                ) : (
                  <div className="relative">
                    <button 
                      onClick={() => setIsProfileOpen(!isProfileOpen)}
                      className="flex items-center gap-2 rounded-full bg-[#f0f9f4] px-4 py-2 transition-all hover:bg-[#e0f2e9]"
                    >
                      <span className="hidden text-sm font-bold text-[#2b3445] md:block">{user.name}</span>
                      <ChevronDown size={14} className={`text-[#7d879c] transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {isProfileOpen && (
                        <>
                          <div 
                            className="fixed inset-0 z-40" 
                            onClick={() => setIsProfileOpen(false)}
                          />
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl"
                          >
                            {/* Dropdown Header */}
                            <div className="flex items-center gap-3 p-5 border-b border-gray-50">
                              <div className="overflow-hidden">
                                <p className="truncate text-base font-bold text-[#2b3445]">{user.name || 'Fatima Ahmed'}</p>
                                <p className="truncate text-xs text-[#7d879c]">{user.email || 'fa9488761@gmail.com'}</p>
                              </div>
                            </div>

                            {/* Dropdown Links */}
                            <div className="py-2">
                              <button 
                                onClick={() => {
                                  onMyAccountClick();
                                  setIsProfileOpen(false);
                                }}
                                className="flex w-full items-center gap-3 px-5 py-3 text-[15px] font-medium text-[#4b566b] transition-colors hover:bg-[#f8f9fa] hover:text-[#10a352]"
                              >
                                My Profile
                              </button>
                              <button 
                                onClick={() => {
                                  onOrdersClick();
                                  setIsProfileOpen(false);
                                }}
                                className="flex w-full items-center gap-3 px-5 py-3 text-[15px] font-medium text-[#4b566b] transition-colors hover:bg-[#f8f9fa] hover:text-[#10a352]"
                              >
                                <ShoppingCart size={18} className="text-[#7d879c]" /> My Orders
                              </button>
                              <button 
                                onClick={() => {
                                  onWishlistClick();
                                  setIsProfileOpen(false);
                                }}
                                className="flex w-full items-center gap-3 px-5 py-3 text-[15px] font-medium text-[#4b566b] transition-colors hover:bg-[#f8f9fa] hover:text-[#10a352]"
                              >
                                <Heart size={18} className="text-[#7d879c]" /> My Wishlist
                              </button>
                              <button 
                                onClick={() => {
                                  onMyAccountClick();
                                  setIsProfileOpen(false);
                                }}
                                className="flex w-full items-center gap-3 px-5 py-3 text-[15px] font-medium text-[#4b566b] transition-colors hover:bg-[#f8f9fa] hover:text-[#10a352]"
                              >
                                <MapPin size={18} className="text-[#7d879c]" /> Addresses
                              </button>
                              <button 
                                onClick={() => {
                                  onMyAccountClick();
                                  setIsProfileOpen(false);
                                }}
                                className="flex w-full items-center gap-3 px-5 py-3 text-[15px] font-medium text-[#4b566b] transition-colors hover:bg-[#f8f9fa] hover:text-[#10a352]"
                              >
                                <Settings size={18} className="text-[#7d879c]" /> Settings
                              </button>
                            </div>

                            {/* Sign Out */}
                            <div className="border-t border-gray-50 p-2">
                              <button 
                                onClick={() => {
                                  onLogout?.();
                                  setIsProfileOpen(false);
                                }}
                                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-bold text-red-500 transition-colors hover:bg-red-50"
                              >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                  <polyline points="16 17 21 12 16 7" />
                                  <line x1="21" y1="12" x2="9" y2="12" />
                                </svg>
                                Sign Out
                              </button>
                            </div>
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 md:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-50 w-64 bg-white p-6 md:hidden"
            >
              <div className="mb-6">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 pr-10 text-sm focus:border-[#10a352] focus:outline-none"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 text-white bg-[#10a352] p-1.5 rounded-lg">
                    <Search size={16} />
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-5 text-base font-medium text-[#2b3445]">
                <button 
                  onClick={() => {
                    onLogoClick();
                    setIsMenuOpen(false);
                  }}
                  className="text-start hover:text-[#10a352] transition-colors"
                >
                  Home
                </button>
                <button 
                  onClick={() => {
                    onShopClick();
                    setIsMenuOpen(false);
                  }}
                  className="text-start hover:text-[#10a352] transition-colors"
                >
                  Shop
                </button>
                <button 
                  onClick={() => {
                    onCategoriesClick();
                    setIsMenuOpen(false);
                  }}
                  className="text-start hover:text-[#10a352] transition-colors"
                >
                  Categories
                </button>
                <button 
                  onClick={() => {
                    onBrandsClick();
                    setIsMenuOpen(false);
                  }}
                  className="text-start hover:text-[#10a352] transition-colors"
                >
                  Brands
                </button>

                <div className="my-2 border-t border-gray-100" />

                <button 
                  onClick={() => {
                    onWishlistClick();
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center gap-3 hover:text-[#10a352] transition-colors"
                >
                  <Heart size={20} className="text-red-400" />
                  <span>Wishlist</span>
                </button>
                <button 
                  onClick={() => {
                    onCartClick();
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center justify-between hover:text-[#10a352] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <ShoppingCart size={20} className="text-[#10a352]" />
                    <span>Cart</span>
                  </div>
                  {cartCount > 0 && (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#10a352] text-[12px] font-bold text-white">
                      {cartCount}
                    </span>
                  )}
                </button>

                <div className="my-2 border-t border-gray-100" />

                {!user ? (
                  <button 
                    onClick={() => {
                      onSignInClick();
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center gap-3 text-[#10a352]"
                  >
                    Sign In
                  </button>
                ) : (
                  <div className="flex flex-col gap-5">
                    <button 
                      onClick={() => {
                        onMyAccountClick();
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center gap-3 text-start"
                    >
                      <span className="text-sm font-bold text-[#2b3445]">{user.name || 'Fatma Ahmed'}</span>
                    </button>
                    <button 
                      onClick={() => {
                        onLogout?.();
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center gap-3 text-sm font-bold text-red-500"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-500">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                          <polyline points="16 17 21 12 16 7" />
                          <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                      </div>
                      Sign Out
                    </button>
                  </div>
                )}

                <div className="mt-auto pt-6">
                  <div className="flex items-center gap-4 rounded-xl bg-[#f0fdf4] p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#10a352] shadow-sm">
                      <Headphones size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#2b3445]">Need Help?</p>
                      <p className="text-xs text-[#10a352] font-bold">Contact Support</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
