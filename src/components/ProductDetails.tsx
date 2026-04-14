import React, { useState, useEffect } from 'react';
import { Star, Minus, Plus, Heart, Share2, Facebook, Twitter, Instagram, Truck, RotateCcw, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProductCard } from './ProductCard';

interface ProductDetailsProps {
  product: any;
  onBack: () => void;
  onViewProduct: (product: any) => void;
  onToggleWishlist: (product: any) => void;
  onAddToCart: (product: any, quantity?: number) => void;
  isInWishlist: boolean;
  wishlist: any[];
}

export const ProductDetails = ({ product, onBack, onViewProduct, onToggleWishlist, onAddToCart, isInWishlist, wishlist }: ProductDetailsProps) => {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [fullProduct, setFullProduct] = useState<any>(product);

  const isProductInWishlist = (productId: string) => {
    return wishlist.some(item => (item.id || item._id) === productId);
  };

  const currentProduct = fullProduct || product;
  const title = currentProduct.title || currentProduct.name;
  const initialImage = currentProduct.imageCover || currentProduct.image;
  const category = currentProduct.category?.name || currentProduct.category || "Women's Fashion";
  const rating = currentProduct.ratingsAverage || currentProduct.rating || 4.8;
  const reviews = currentProduct.ratingsQuantity || currentProduct.reviews || 18;
  const price = currentProduct.price;
  const description = currentProduct.description || "Material Polyester Blend Colour Name Multicolour Department Women. This premium quality product is designed for comfort and style.";
  
  // Image gallery state
  const [mainImage, setMainImage] = useState(initialImage);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${product.id || product._id}`);
        if (res.ok) {
          const data = await res.json();
          setFullProduct(data.data);
          
          // Update gallery and main image with full data
          const fullData = data.data;
          const imgs = fullData.images && fullData.images.length >= 4 
            ? fullData.images.slice(0, 4) 
            : [fullData.imageCover || fullData.image, fullData.imageCover || fullData.image, fullData.imageCover || fullData.image, fullData.imageCover || fullData.image];
          setGalleryImages(imgs);
          setMainImage(fullData.imageCover || fullData.image);
        }
      } catch (err) {
        console.error('Error fetching product details:', err);
      } finally {
        setLoading(false);
      }
    };

    if (product.id || product._id) {
      fetchProductDetails();
    }
  }, [product]);

  useEffect(() => {
    const fetchRelated = async () => {
      try {
        const res = await fetch('https://ecommerce.routemisr.com/api/v1/products');
        const data = await res.json();
        const filtered = data.data
          .filter((p: any) => p._id !== (product.id || product._id))
          .slice(0, 8);
        setRelatedProducts(filtered);
      } catch (err) {
        console.error(err);
      }
    };
    fetchRelated();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const totalPrice = price * quantity;

  const handleIncrement = () => setQuantity(prev => prev + 1);
  const handleDecrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  const handleImageSwap = (clickedImage: string, index: number) => {
    const oldMain = mainImage;
    setMainImage(clickedImage);
    const newGallery = [...galleryImages];
    newGallery[index] = oldMain;
    setGalleryImages(newGallery);
  };

  return (
    <div className="bg-white">
      {/* Breadcrumbs */}
      <div className="border-b border-gray-100 bg-[#f8fafc] py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-2 text-sm font-medium text-[#7d879c]">
            <button onClick={onBack} className="hover:text-[#10a352]">Home</button>
            <ChevronRight size={14} />
            <span>{category}</span>
            <ChevronRight size={14} />
            <span className="text-[#2b3445]">{title}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left: Images */}
          <div className="space-y-6">
            <div className="relative aspect-square overflow-hidden rounded-[32px] border border-gray-100 bg-white p-8">
              <AnimatePresence mode="wait">
                <motion.img
                  key={mainImage}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  src={mainImage}
                  alt={title}
                  className="h-full w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {galleryImages.map((img: string, idx: number) => (
                <motion.div 
                  key={`${img}-${idx}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleImageSwap(img, idx)}
                  className="aspect-square cursor-pointer overflow-hidden rounded-2xl border-2 border-gray-100 p-2 transition-all hover:border-emerald-200"
                >
                  <img src={img} alt={`${title} ${idx}`} className="h-full w-full object-contain" referrerPolicy="no-referrer" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="flex flex-col">
            <div className="mb-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-emerald-50 px-4 py-1 text-xs font-bold text-[#10a352]">{category}</span>
              <span className="rounded-full bg-gray-50 px-4 py-1 text-xs font-bold text-[#7d879c]">DeFacto</span>
            </div>

            <h1 className="mb-4 font-display text-4xl font-bold text-[#2b3445] md:text-5xl">{title}</h1>
            
            <div className="mb-6 flex items-center gap-4">
              <div className="flex gap-0.5 text-[#ffb400]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={22} fill={i < Math.floor(rating) ? "currentColor" : "none"} className={i < Math.floor(rating) ? "text-[#ffb400]" : "text-gray-300"} />
                ))}
              </div>
              <span className="text-lg font-bold text-[#7d879c]">{rating} ({reviews} reviews)</span>
            </div>

            <div className="mb-8 flex items-baseline gap-4">
              <span className="font-display text-5xl font-black text-[#10a352] md:text-6xl">{price} EGP</span>
              <span className="rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-bold text-[#10a352]">In Stock</span>
            </div>

            <p className="mb-10 text-xl leading-relaxed text-[#7d879c]">
              {description}
            </p>

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="mb-4 block text-base font-bold text-[#2b3445]">Quantity</label>
              <div className="flex items-center gap-6">
                <div className="flex items-center rounded-xl border border-gray-200 p-1.5">
                  <button 
                    onClick={handleDecrement}
                    className="flex h-12 w-12 items-center justify-center rounded-lg text-[#7d879c] transition-colors hover:bg-gray-100 hover:text-[#2b3445]"
                  >
                    <Minus size={24} />
                  </button>
                  <span className="w-16 text-center font-display text-2xl font-bold text-[#2b3445]">{quantity}</span>
                  <button 
                    onClick={handleIncrement}
                    className="flex h-12 w-12 items-center justify-center rounded-lg text-[#7d879c] transition-colors hover:bg-gray-100 hover:text-[#2b3445]"
                  >
                    <Plus size={24} />
                  </button>
                </div>
                <span className="text-base font-medium text-[#7d879c]">220 available</span>
              </div>
            </div>

            {/* Total Price Display */}
            <div className="mb-10 flex items-center justify-between border-t border-gray-100 pt-8">
              <span className="text-xl font-bold text-[#7d879c]">Total Price:</span>
              <span className="font-display text-4xl font-black text-[#10a352]">{totalPrice.toFixed(2)} EGP</span>
            </div>

            {/* Action Buttons */}
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <button 
                onClick={() => onAddToCart(product, quantity)}
                className="flex items-center justify-center gap-3 rounded-2xl bg-[#10a352] py-6 font-display text-xl font-bold text-white shadow-lg shadow-emerald-100 transition-all hover:bg-[#0d8a45] active:scale-95"
              >
                <Plus size={28} /> Add to Cart
              </button>
              <button className="flex items-center justify-center gap-3 rounded-2xl bg-[#2b3445] py-6 font-display text-xl font-bold text-white transition-all hover:bg-[#1a1f29] active:scale-95">
                Buy Now
              </button>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-8">
              <button 
                onClick={() => onToggleWishlist(product)}
                className={`flex items-center gap-2 text-lg font-bold transition-colors ${isInWishlist ? 'text-red-500' : 'text-[#7d879c] hover:text-[#10a352]'}`}
              >
                <Heart size={24} fill={isInWishlist ? "currentColor" : "none"} /> 
                {isInWishlist ? 'In Wishlist' : 'Add to Wishlist'}
              </button>
              <div className="flex items-center gap-4">
                <button className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-100 text-[#7d879c] transition-all hover:border-[#10a352] hover:text-[#10a352]">
                  <Share2 size={22} />
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-gray-100 pt-8">
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-[#10a352]">
                  <Truck size={24} />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#7d879c]">Free Delivery</span>
              </div>
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-[#10a352]">
                  <RotateCcw size={24} />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#7d879c]">30 Days Return</span>
              </div>
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-[#10a352]">
                  <ShieldCheck size={24} />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#7d879c]">Secure Payment</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-12 md:mt-24">
          <div className="mb-4 md:mb-8 flex flex-wrap border-b border-gray-100">
            {['details', 'reviews', 'shipping'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-3 py-3 md:px-10 md:py-5 text-sm md:text-lg font-bold capitalize transition-colors ${activeTab === tab ? 'text-[#10a352]' : 'text-[#7d879c] hover:text-[#2b3445]'}`}
              >
                {tab === 'details' ? 'Product Details' : tab === 'reviews' ? `Reviews (${reviews})` : 'Shipping & Returns'}
                {activeTab === tab && (
                  <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-[#10a352]" />
                )}
              </button>
            ))}
          </div>

          <div className="rounded-2xl md:rounded-[40px] bg-[#f8fafc] p-4 md:p-16">
            {activeTab === 'details' && (
              <div className="grid grid-cols-1 gap-8 md:gap-16 lg:grid-cols-2">
                <div>
                  <h3 className="mb-4 md:mb-8 text-xl md:text-2xl font-bold text-[#2b3445]">About this Product</h3>
                  <p className="text-base md:text-xl leading-relaxed text-[#7d879c]">{description}</p>
                  
                  <div className="mt-8 md:mt-12 space-y-6">
                    <h4 className="text-lg md:text-xl font-bold text-[#2b3445]">Product Information</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 rounded-2xl md:rounded-3xl bg-white p-6 md:p-8 shadow-sm">
                      <div className="space-y-1">
                        <span className="text-sm font-bold uppercase tracking-wider text-[#7d879c]">Category</span>
                        <p className="text-lg font-bold text-[#2b3445]">{category}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-sm font-bold uppercase tracking-wider text-[#7d879c]">Subcategory</span>
                        <p className="text-lg font-bold text-[#2b3445]">Women's Clothing</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-sm font-bold uppercase tracking-wider text-[#7d879c]">Brand</span>
                        <p className="text-lg font-bold text-[#2b3445]">DeFacto</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-sm font-bold uppercase tracking-wider text-[#7d879c]">Items Sold</span>
                        <p className="text-lg font-bold text-[#2b3445]">4.5k+ sold</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="mb-8 text-2xl font-bold text-[#2b3445]">Key Features</h3>
                  <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1">
                    {[
                      'Premium Quality Product',
                      '100% Authentic Guarantee',
                      'Fast & Secure Packaging',
                      'Quality Tested'
                    ].map((feature, i) => (
                      <li key={i} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-[#10a352]">
                          <ShieldCheck size={24} />
                        </div>
                        <span className="text-lg font-bold text-[#2b3445]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className="space-y-12">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
                  {/* Rating Summary */}
                  <div className="flex flex-col items-center justify-center text-center lg:items-start lg:text-left">
                    <h3 className="font-display text-7xl font-black text-[#2b3445]">{rating}</h3>
                    <div className="my-4 flex gap-1 text-[#ffb400]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={24} fill={i < Math.floor(rating) ? "currentColor" : "none"} className={i < Math.floor(rating) ? "text-[#ffb400]" : "text-gray-300"} />
                      ))}
                    </div>
                    <p className="text-lg font-bold text-[#7d879c]">Based on {reviews} reviews</p>
                  </div>

                  {/* Progress Bars */}
                  <div className="lg:col-span-2 space-y-4">
                    {[
                      { stars: 5, percent: 5 },
                      { stars: 4, percent: 25 },
                      { stars: 3, percent: 60 },
                      { stars: 2, percent: 25 },
                      { stars: 1, percent: 5 },
                    ].map((item) => (
                      <div key={item.stars} className="flex items-center gap-4">
                        <span className="w-12 text-sm font-bold text-[#7d879c]">{item.stars} star</span>
                        <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${item.percent}%` }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="absolute inset-y-0 left-0 bg-[#ffb400]"
                          />
                        </div>
                        <span className="w-10 text-right text-sm font-bold text-[#7d879c]">{item.percent}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-12 text-center">
                  <div className="mb-6 flex justify-center">
                    <Star size={64} className="text-gray-200" fill="currentColor" />
                  </div>
                  <p className="mb-4 text-xl font-bold text-[#7d879c]">Customer reviews will be displayed here.</p>
                  <button className="text-lg font-bold text-[#10a352] hover:underline">Write a Review</button>
                </div>
              </div>
            )}
            {activeTab === 'shipping' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  {/* Shipping Info */}
                  <div className="rounded-3xl bg-emerald-50/50 p-8 border border-emerald-100">
                    <div className="mb-6 flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#10a352] text-white">
                        <Truck size={28} />
                      </div>
                      <h3 className="text-2xl font-bold text-[#2b3445]">Shipping Information</h3>
                    </div>
                    <ul className="space-y-4">
                      {[
                        'Free shipping on orders over $50',
                        'Standard delivery: 3-5 business days',
                        'Express delivery available (1-2 business days)',
                        'Track your order in real-time'
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-lg font-medium text-[#2b3445]">
                          <ShieldCheck size={20} className="text-[#10a352]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Returns Info */}
                  <div className="rounded-3xl bg-emerald-50/50 p-8 border border-emerald-100">
                    <div className="mb-6 flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#10a352] text-white">
                        <RotateCcw size={28} />
                      </div>
                      <h3 className="text-2xl font-bold text-[#2b3445]">Returns & Refunds</h3>
                    </div>
                    <ul className="space-y-4">
                      {[
                        '30-day hassle-free returns',
                        'Full refund or exchange available',
                        'Free return shipping on defective items',
                        'Easy online return process'
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-lg font-medium text-[#2b3445]">
                          <ShieldCheck size={20} className="text-[#10a352]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Buyer Protection */}
                <div className="rounded-3xl bg-gray-50 p-8 border border-gray-100">
                  <div className="flex items-center gap-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-200 text-[#7d879c]">
                      <ShieldCheck size={28} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-[#2b3445]">Buyer Protection Guarantee</h4>
                      <p className="text-lg text-[#7d879c]">Get a full refund if your order doesn't arrive or isn't as described. We ensure your shopping experience is safe and secure.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-12 md:mt-24">
          <div className="mb-6 md:mb-10 flex items-center justify-between">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#2b3445]">You May Also <span className="text-[#10a352]">Like</span></h2>
            <div className="flex gap-2">
              <button className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-100 bg-white text-[#7d879c] transition-all hover:bg-[#10a352] hover:text-white">
                <ChevronLeft size={20} />
              </button>
              <button className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-100 bg-white text-[#7d879c] transition-all hover:bg-[#10a352] hover:text-white">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          
          {loading ? (
            <div className="flex h-64 items-center justify-center">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#10a352] border-t-transparent" />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((p) => (
                <ProductCard 
                  key={p._id} 
                  product={p} 
                  onViewDetails={() => onViewProduct(p)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  isInWishlist={isProductInWishlist(p._id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
