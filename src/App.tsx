/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Categories } from './components/Categories';
import { Promotions } from './components/Promotions';
import { FeaturedProducts } from './components/FeaturedProducts';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { SignIn } from './components/SignIn';
import { SignUp } from './components/SignUp';
import { ForgotPassword } from './components/ForgotPassword';
import { Shop } from './components/Shop';
import { ProductDetails } from './components/ProductDetails';
import { Wishlist } from './components/Wishlist';
import { AllCategories } from './components/AllCategories';
import { Cart } from './components/Cart';
import { Brands } from './components/Brands';
import { BrandDetails } from './components/BrandDetails';

import { Payment } from './components/Payment';
import { Checkout } from './components/Checkout';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, ShoppingCart as CartIcon } from 'lucide-react';
import { MyOrders } from './components/MyOrders';
import { Subcategories } from './components/Subcategories';
import { MyAccount } from './components/MyAccount';

export default function App() {
  const [view, setView] = useState<'home' | 'signin' | 'signup' | 'forgot-password' | 'shop' | 'product-details' | 'wishlist' | 'categories' | 'cart' | 'brands' | 'brand-details' | 'checkout' | 'orders' | 'subcategories' | 'my-account' | 'payment'>('home');
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [checkoutDetails, setCheckoutDetails] = useState<any>(null);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [selectedBrand, setSelectedBrand] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<any>(null);
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [visibleProductsCount, setVisibleProductsCount] = useState(10);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [errorProducts, setErrorProducts] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [language, setLanguage] = useState<'en' | 'ar'>('en');

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoadingProducts(true);
        const response = await fetch('https://ecommerce.routemisr.com/api/v1/products');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const result = await response.json();
        setProducts(result.data || []);
      } catch (err: any) {
        setErrorProducts(err.message);
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchProducts();
  }, []);

  const handleSignInClick = () => {
    setView('signin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignUpClick = () => {
    setView('signup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleForgotPasswordClick = () => {
    setView('forgot-password');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHomeClick = () => {
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShopClick = () => {
    setView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoriesClick = () => {
    setView('categories');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewProduct = (product: any) => {
    setSelectedProduct(product);
    setView('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWishlistClick = () => {
    if (!user) {
      handleSignInClick();
      return;
    }
    setView('wishlist');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCartClick = () => {
    if (!user) {
      handleSignInClick();
      return;
    }
    setView('cart');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBrandsClick = () => {
    setView('brands');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBrandClick = (brand: any) => {
    setSelectedBrand(brand);
    setView('brand-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCheckoutClick = () => {
    if (!user) {
      handleSignInClick();
      return;
    }
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrdersClick = () => {
    if (!user) {
      handleSignInClick();
      return;
    }
    setView('orders');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMyAccountClick = () => {
    if (!user) {
      handleSignInClick();
      return;
    }
    setView('my-account');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (category: any) => {
    setSelectedCategory(category);
    setSelectedSubcategory(null); // Clear subcategory filter when picking a new category
    setView('subcategories');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubcategoryClick = (subcategory: any) => {
    setSelectedSubcategory(subcategory);
    setView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReorder = (items: any[]) => {
    setCart(prev => {
      const newCart = [...prev];
      items.forEach(orderItem => {
        const existsIndex = newCart.findIndex(item => item.name === orderItem.name);
        if (existsIndex > -1) {
          newCart[existsIndex] = { 
            ...newCart[existsIndex], 
            quantity: newCart[existsIndex].quantity + orderItem.quantity 
          };
        } else {
          newCart.push({ 
            id: Math.random().toString(),
            name: orderItem.name,
            price: orderItem.price,
            image: orderItem.image,
            category: 'Re-ordered',
            quantity: orderItem.quantity,
            sku: `RE-${Math.floor(Math.random() * 1000)}`
          });
        }
      });
      return newCart;
    });
    // Removed setView('cart') to stay on the orders page as requested
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product: any, quantity: number = 1) => {
    if (!user) {
      handleSignInClick();
      return;
    }
    
    setIsAddingToCart(true);
    
    // Simulate loading delay
    setTimeout(() => {
      const id = product.id || product._id;
      setCart(prev => {
        const exists = prev.find(item => (item.id || item._id) === id);
        if (exists) {
          return prev.map(item => 
            (item.id || item._id) === id 
              ? { ...item, quantity: item.quantity + quantity } 
              : item
          );
        }
        return [...prev, { 
          id: id,
          name: product.title || product.name,
          category: product.category?.name || product.category || 'General',
          price: product.price,
          image: product.imageCover || product.image,
          quantity: quantity,
          sku: product.sku || `SKU-${id.slice(-5).toUpperCase()}`
        }];
      });
      setIsAddingToCart(false);
    }, 1500);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => (item.id || item._id) !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    setCart(prev => prev.map(item => 
      (item.id || item._id) === id ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (product: any) => {
    if (!user) {
      handleSignInClick();
      return;
    }
    const id = product.id || product._id;
    setWishlist(prev => {
      const exists = prev.find(item => (item.id || item._id) === id);
      if (exists) {
        return prev.filter(item => (item.id || item._id) !== id);
      }
      return [...prev, product];
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some(item => (item.id || item._id) === productId);
  };

  useEffect(() => {
    const savedToken = localStorage.getItem('userToken');
    if (savedToken) {
      // In a real app, we would verify the token here.
      // For now, we'll try to restore the user from localStorage if we saved it,
      // or just keep the token.
      const savedUser = localStorage.getItem('userData');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    }
  }, []);

  const handleSignInSuccess = (userData: any) => {
    setUser(userData);
    localStorage.setItem('userData', JSON.stringify(userData));
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoadMore = () => {
    setVisibleProductsCount(prev => prev + 10);
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-emerald-100 selection:text-emerald-900 overflow-x-hidden">
      <Header 
        user={user}
        onLogout={handleLogout}
        onSignInClick={handleSignInClick} 
        onSignUpClick={handleSignUpClick}
        onLogoClick={handleHomeClick} 
        onShopClick={handleShopClick}
        onWishlistClick={handleWishlistClick}
        onCartClick={handleCartClick}
        onCategoriesClick={handleCategoriesClick}
        onCategoryClick={handleCategoryClick}
        onBrandsClick={handleBrandsClick}
        onOrdersClick={handleOrdersClick}
        onMyAccountClick={handleMyAccountClick}
        wishlistCount={wishlist.length}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        currentLanguage={language}
        onLanguageChange={setLanguage}
      />
      <div className="h-[80px] md:h-[112px]" />
      <main>
        {view === 'home' && (
          <>
            <Hero />
            <div className="h-8" />
            <Features />
            <Categories 
              onViewAll={handleCategoriesClick} 
              onCategoryClick={handleCategoryClick}
            />
            <Promotions />
            <FeaturedProducts 
              onViewProduct={handleViewProduct} 
              onToggleWishlist={toggleWishlist}
              onAddToCart={addToCart}
              wishlist={wishlist}
              products={products.slice(0, visibleProductsCount)}
              totalProducts={products.length}
              onLoadMore={handleLoadMore}
              loading={loadingProducts}
              error={errorProducts}
            />
            <Newsletter />
          </>
        )}
        {view === 'shop' && (
          <Shop 
            onHome={handleHomeClick} 
            onViewProduct={handleViewProduct} 
            onToggleWishlist={toggleWishlist}
            onAddToCart={addToCart}
            wishlist={wishlist}
            selectedSubcategory={selectedSubcategory}
            selectedBrand={selectedBrand}
            onClearFilter={() => {
              setSelectedSubcategory(null);
              setSelectedBrand(null);
            }}
            products={products}
            loading={loadingProducts}
            error={errorProducts}
          />
        )}
        {view === 'product-details' && (
          <ProductDetails 
            product={selectedProduct} 
            onBack={handleHomeClick} 
            onViewProduct={handleViewProduct}
            onToggleWishlist={toggleWishlist}
            onAddToCart={addToCart}
            isInWishlist={isInWishlist(selectedProduct.id || selectedProduct._id)}
            wishlist={wishlist}
          />
        )}
        {view === 'wishlist' && (
          <Wishlist 
            items={wishlist}
            onRemove={(id) => setWishlist(prev => prev.filter(item => (item.id || item._id) !== id))}
            onAddToCart={addToCart}
            onContinueShopping={handleShopClick}
            onProductClick={handleViewProduct}
          />
        )}
        {view === 'cart' && (
          <Cart 
            items={cart}
            onUpdateQuantity={updateQuantity}
            onRemove={removeFromCart}
            onClear={clearCart}
            onContinueShopping={handleShopClick}
            onCheckout={handleCheckoutClick}
          />
        )}
        {view === 'checkout' && (
          <Checkout 
            items={cart}
            user={user}
            onBackToCart={handleCartClick}
            onHome={handleHomeClick}
            onPlaceOrder={(details) => {
              setCheckoutDetails(details);
              setView('payment');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
        {view === 'payment' && (
          <Payment 
            total={cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}
            user={user}
            onBack={() => setView('checkout')}
            onComplete={() => {
              const newOrder = {
                id: Math.floor(10000 + Math.random() * 90000).toString(),
                date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                status: 'Processing',
                itemCount: cart.reduce((sum, item) => sum + item.quantity, 0),
                location: checkoutDetails?.city || 'Cairo',
                total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
                items: cart.map(item => ({
                  name: item.name,
                  quantity: item.quantity,
                  price: item.price,
                  image: item.image
                })),
                address: {
                  city: checkoutDetails?.city || 'Cairo',
                  details: checkoutDetails?.street || 'N/A',
                  phone: checkoutDetails?.phone || 'N/A'
                },
                summary: {
                  subtotal: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
                  shipping: 0
                }
              };
              setOrders(prev => [newOrder, ...prev]);
              setCart([]); // Clear cart after successful payment
              handleOrdersClick();
            }}
          />
        )}
        {view === 'orders' && (
          <MyOrders 
            onHome={handleHomeClick}
            onContinueShopping={handleShopClick}
            onReorder={handleReorder}
            orders={orders}
          />
        )}
        {view === 'categories' && (
          <AllCategories 
            onBack={handleHomeClick} 
            onCategoryClick={handleCategoryClick}
          />
        )}
        {view === 'subcategories' && (
          <Subcategories 
            category={selectedCategory}
            onBack={handleCategoriesClick}
            onSubcategoryClick={handleSubcategoryClick}
          />
        )}
        {view === 'brands' && (
          <Brands 
            onHome={handleHomeClick} 
            onBrandClick={handleBrandClick}
          />
        )}
        {view === 'brand-details' && (
          <BrandDetails 
            brand={selectedBrand}
            onBack={handleBrandsClick}
            onViewProduct={handleViewProduct}
            onToggleWishlist={toggleWishlist}
            onAddToCart={addToCart}
            isInWishlist={isInWishlist}
          />
        )}
        {view === 'signin' && (
          <SignIn 
            onBack={handleHomeClick} 
            onSignUp={handleSignUpClick} 
            onSignInSuccess={handleSignInSuccess}
            onForgotPassword={handleForgotPasswordClick}
          />
        )}
        {view === 'signup' && (
          <SignUp 
            onBack={handleHomeClick}
            onSignIn={handleSignInClick} 
            onSignUpSuccess={handleSignInSuccess}
          />
        )}
        {view === 'forgot-password' && (
          <ForgotPassword 
            onBack={handleSignInClick} 
            onHome={handleHomeClick}
          />
        )}
        {view === 'my-account' && (
          <MyAccount 
            user={user} 
            onBack={handleHomeClick} 
            onUpdateProfile={(updatedUser) => setUser(updatedUser)}
            onLogout={handleLogout}
          />
        )}
      </main>
      <Footer 
        onSignInClick={handleSignInClick} 
        onShopClick={handleShopClick} 
        onCategoriesClick={handleCategoriesClick}
        onBrandsClick={handleBrandsClick}
      />
      <AnimatePresence>
        {isAddingToCart && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="flex flex-col items-center gap-4 rounded-[32px] bg-white p-12 text-center shadow-2xl"
            >
              <div className="relative">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CartIcon size={40} />
                </div>
                <div className="absolute -right-2 -top-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md">
                    <Loader2 size={20} className="animate-spin text-emerald-600" />
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Adding to Cart</h3>
                <p className="text-sm text-gray-500">Please wait while we secure your item...</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

