import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ArrowLeft, 
  MapPin, 
  Plus, 
  Info, 
  Phone, 
  Banknote, 
  CreditCard, 
  CheckCircle2, 
  ShieldCheck, 
  Truck, 
  RotateCcw,
  ClipboardCheck
} from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  quantity: number;
  sku?: string;
}

interface CheckoutProps {
  items: CartItem[];
  user: any;
  onBackToCart: () => void;
  onHome: () => void;
  onPlaceOrder: (details: { city: string; street: string; phone: string }) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({
  items,
  user,
  onBackToCart,
  onHome,
  onPlaceOrder
}) => {
  const [step, setStep] = useState<'address' | 'payment'>('address');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'online'>('online');
  const [formData, setFormData] = useState({
    city: '',
    street: '',
    phone: ''
  });
  const [errors, setErrors] = useState<{ [key: string]: boolean }>({});
  const [showValidationAlert, setShowValidationAlert] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const handlePlaceOrder = () => {
    const phoneRegex = /^01[0125][0-9]{8}$/;
    
    // Strict Egyptian Cities List
    const validCities = [
      'cairo', 'alexandria', 'giza', 'shubra el kheima', 'port said', 'suez', 'luxor', 
      'mansoura', 'el mahalla el kubra', 'tanta', 'asyut', 'ismailia', 'fayyum', 
      'zagazig', 'aswan', 'damietta', 'damanhur', 'minya', 'beni suef', 'qena', 'sohag', 'hurghada'
    ];

    const cityInput = formData.city.trim().toLowerCase();
    const streetInput = formData.street.trim().toLowerCase();
    const phoneInput = formData.phone.trim();

    const isCityValid = validCities.some(city => cityInput.includes(city) || city === cityInput);
    const isStreetValid = streetInput.length >= 10 && (
      streetInput.includes('street') || 
      streetInput.includes('st') || 
      streetInput.includes('building') || 
      streetInput.includes('floor') || 
      streetInput.includes('شارع') || 
      streetInput.includes('عمارة') || 
      streetInput.includes('دور')
    );
    const isPhoneValid = phoneRegex.test(phoneInput);

    const newErrors = {
      city: !isCityValid,
      street: !isStreetValid,
      phone: !isPhoneValid
    };
    
    setErrors(newErrors);

    if (newErrors.city || newErrors.street || newErrors.phone) {
      setShowValidationAlert(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    setShowValidationAlert(false);
    setIsPlacingOrder(true);
    
    // Simulate a brief loading state
    setTimeout(() => {
      setIsPlacingOrder(false);
      onPlaceOrder(formData);
    }, 1000);
  };

  const renderPaymentStep = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="min-h-screen bg-white"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left Side: Order Summary */}
        <div className="bg-[#f8fafc] p-8 lg:p-16 flex flex-col justify-center items-center lg:items-end border-r border-gray-100">
          <div className="w-full max-w-md space-y-8">
            <div className="flex items-center gap-3">
              <button onClick={() => setStep('address')} className="text-[#7d879c] hover:text-[#2b3445] transition-colors">
                <ArrowLeft size={20} />
              </button>
              <div className="flex h-10 w-10 items-center justify-center rounded bg-[#004197] text-white font-bold text-xs">
                Route
              </div>
              <span className="rounded bg-orange-100 px-2 py-0.5 text-[10px] font-bold text-orange-600 uppercase tracking-wider">
                Test Mode
              </span>
            </div>

            <div className="space-y-1">
              <p className="text-lg font-medium text-[#4b566b]">{user?.name || 'Fatma Ahmed'}</p>
              <h1 className="text-5xl font-bold text-[#2b3445]">
                EGP {total.toLocaleString('en-EG', { minimumFractionDigits: 2 })}
              </h1>
            </div>

            <div className="space-y-4 pt-8">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="relative h-16 w-16 shrink-0 rounded-lg border border-gray-200 bg-white p-2">
                      <img src={item.image} alt={item.name} className="h-full w-full object-contain" referrerPolicy="no-referrer" />
                      <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-gray-500 text-[10px] font-bold text-white">
                        {item.quantity}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#2b3445]">{item.name}</p>
                      <p className="text-xs text-[#7d879c]">{item.category}</p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-[#2b3445]">EGP {(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-8 border-t border-gray-200">
              <div className="flex justify-between text-sm">
                <span className="text-[#7d879c]">Subtotal</span>
                <span className="font-medium text-[#2b3445]">EGP {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#7d879c]">Shipping</span>
                <span className="font-medium text-[#10a352]">Free</span>
              </div>
              <div className="flex justify-between pt-4 text-lg font-bold">
                <span className="text-[#2b3445]">Total due</span>
                <span className="text-[#2b3445]">EGP {total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Stripe Form */}
        <div className="p-8 lg:p-16 flex flex-col justify-center items-center lg:items-start">
          <div className="w-full max-w-md space-y-8">
            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#00d66f] py-3.5 text-lg font-bold text-[#004197] transition-all hover:bg-[#00c265]">
              ادفع باستخدام <span className="font-black italic">link</span>
            </button>

            <div className="relative flex items-center py-4">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="mx-4 shrink-0 text-xs font-bold text-[#7d879c] uppercase tracking-widest">OR</span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-[#2b3445]">Contact information</h3>
                <div className="rounded-lg border border-gray-200 bg-[#f8fafc] p-4">
                  <p className="text-xs text-[#7d879c] mb-1">Email</p>
                  <p className="text-sm font-medium text-[#2b3445]">{user?.email || 'fa9488761@gmail.com'}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#2b3445]">Payment method</h3>
                <div className="rounded-xl border border-gray-200 overflow-hidden">
                  <div className="flex items-center gap-3 bg-[#f8fafc] p-4 border-b border-gray-200">
                    <CreditCard size={18} className="text-[#2b3445]" />
                    <span className="text-sm font-bold text-[#2b3445]">Card</span>
                  </div>
                  <div className="p-4 space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#7d879c]">Card information</label>
                      <div className="relative">
                        <input 
                          type="text" 
                          placeholder="1234 1234 1234 1234"
                          className="w-full border-b border-gray-200 py-3 text-sm outline-none focus:border-[#0070f3]"
                        />
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 flex gap-1">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3" />
                          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-3" />
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <input 
                          type="text" 
                          placeholder="MM / YY"
                          className="w-1/2 border-b border-gray-200 py-3 text-sm outline-none focus:border-[#0070f3]"
                        />
                        <div className="relative w-1/2">
                          <input 
                            type="text" 
                            placeholder="CVC"
                            className="w-full border-b border-gray-200 py-3 text-sm outline-none focus:border-[#0070f3]"
                          />
                          <CreditCard size={16} className="absolute right-0 top-1/2 -translate-y-1/2 text-[#7d879c]" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#7d879c]">Cardholder name</label>
                      <input 
                        type="text" 
                        placeholder="Full name on card"
                        className="w-full rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-[#0070f3]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#7d879c]">Country or region</label>
                      <select className="w-full rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-[#0070f3] appearance-none bg-white">
                        <option>Egypt</option>
                        <option>United States</option>
                        <option>Saudi Arabia</option>
                      </select>
                    </div>
                  </div>
                </div>

                <label className="flex items-start gap-3 rounded-xl border border-gray-200 p-4 cursor-pointer hover:bg-gray-50 transition-colors">
                  <input type="checkbox" className="mt-1 h-4 w-4 rounded border-gray-300 text-[#0070f3] focus:ring-[#0070f3]" />
                  <div>
                    <p className="text-sm font-bold text-[#2b3445]">Save my information for faster checkout</p>
                    <p className="text-xs text-[#7d879c] leading-relaxed">
                      Pay securely at Route E-Commerce App and everywhere <span className="text-[#0070f3] font-medium">Link</span> is accepted.
                    </p>
                  </div>
                </label>
              </div>

              <button 
                onClick={() => onPlaceOrder(formData)}
                className="w-full rounded-lg bg-[#0070f3] py-4 text-lg font-bold text-white transition-all hover:bg-[#0061d1] shadow-lg shadow-blue-100"
              >
                Pay
              </button>

              <div className="flex flex-col items-center gap-4 pt-4">
                <div className="flex items-center gap-2 text-[10px] font-bold text-[#7d879c] uppercase tracking-widest">
                  Powered by <span className="text-[#4b566b] font-black italic">stripe</span>
                </div>
                <div className="flex gap-4 text-[10px] font-bold text-[#7d879c]">
                  <button className="hover:text-[#2b3445]">Terms</button>
                  <button className="hover:text-[#2b3445]">Privacy</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  if (step === 'payment') {
    return renderPaymentStep();
  }

  return (
    <div className="bg-[#f8fafc] py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Validation Alert */}
        <AnimatePresence>
          {showValidationAlert && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-8 flex items-center gap-4 rounded-2xl bg-red-50 p-4 text-red-700 border border-red-100"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-red-500 shadow-sm">
                <Info size={20} />
              </div>
              <div>
                <p className="text-sm font-bold">Incomplete or Invalid Information</p>
                <p className="text-xs opacity-80">Please ensure you enter a real Egyptian city, a detailed street address (10+ chars), and a valid Egyptian phone number.</p>
              </div>
              <button 
                onClick={() => setShowValidationAlert(false)}
                className="ml-auto text-red-400 hover:text-red-600"
              >
                <Plus size={20} className="rotate-45" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Breadcrumbs */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-[#7d879c]">
          <button onClick={onHome} className="hover:text-[#10a352]">Home</button>
          <ChevronRight size={14} />
          <button onClick={onBackToCart} className="hover:text-[#10a352]">Cart</button>
          <ChevronRight size={14} />
          <span className="font-medium text-[#2b3445]">Checkout</span>
        </nav>

        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#10a352] text-white shadow-lg shadow-emerald-100">
              <ClipboardCheck size={24} />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-[#2b3445]">Complete Your Order</h1>
              <p className="text-[#7d879c]">Review your items and complete your purchase</p>
            </div>
          </div>
          <button 
            onClick={onBackToCart}
            className="flex items-center gap-2 font-bold text-[#7d879c] transition-colors hover:text-[#10a352]"
          >
            <ArrowLeft size={18} />
            Back to Cart
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Left Column: Shipping & Payment */}
          <div className="md:col-span-7 lg:col-span-8 space-y-8">
            {/* Shipping Address Section */}
            <div className="overflow-hidden rounded-[32px] border border-gray-100 bg-white shadow-sm">
              <div className="bg-[#10a352] p-6 text-white">
                <div className="flex items-center gap-3">
                  <MapPin size={24} />
                  <h2 className="font-display text-xl font-bold">Shipping Address</h2>
                </div>
                <p className="mt-1 text-sm text-emerald-100">Where should we deliver your order?</p>
              </div>

              <div className="p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-4 rounded-2xl bg-emerald-50 p-4 text-emerald-700">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#10a352] shadow-sm">
                    <Info size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Delivery Information</p>
                    <p className="text-xs opacity-80">Please enter your shipping details accurately for smooth delivery</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#2b3445]">City <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7d879c]">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                          <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
                          <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
                          <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
                          <path d="M10 6h4" />
                          <path d="M10 10h4" />
                          <path d="M10 14h4" />
                          <path d="M10 18h4" />
                        </svg>
                      </div>
                      <input 
                        type="text" 
                        placeholder="e.g. Cairo, Alexandria, Giza"
                        value={formData.city}
                        onChange={(e) => {
                          setFormData(prev => ({ ...prev, city: e.target.value }));
                          if (errors.city) setErrors(prev => ({ ...prev, city: false }));
                        }}
                        className={`w-full rounded-xl border bg-[#f8fafc] py-3.5 pl-12 pr-4 text-sm font-medium outline-none transition-all focus:bg-white focus:ring-4 ${
                          errors.city 
                            ? 'border-red-300 focus:border-red-500 focus:ring-red-50' 
                            : 'border-gray-200 focus:border-[#10a352] focus:ring-emerald-50'
                        }`}
                      />
                    </div>
                    {errors.city && (
                      <p className="text-[10px] font-bold text-red-500">Please enter a major Egyptian city (e.g. Cairo, Alexandria, Giza...)</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#2b3445]">Street Address <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7d879c]" />
                      <input 
                        type="text" 
                        placeholder="Street name, building number, floor, apartment..."
                        value={formData.street}
                        onChange={(e) => {
                          setFormData(prev => ({ ...prev, street: e.target.value }));
                          if (errors.street) setErrors(prev => ({ ...prev, street: false }));
                        }}
                        className={`w-full rounded-xl border bg-[#f8fafc] py-3.5 pl-12 pr-4 text-sm font-medium outline-none transition-all focus:bg-white focus:ring-4 ${
                          errors.street 
                            ? 'border-red-300 focus:border-red-500 focus:ring-red-50' 
                            : 'border-gray-200 focus:border-[#10a352] focus:ring-emerald-50'
                        }`}
                      />
                    </div>
                    {errors.street && (
                      <p className="text-[10px] font-bold text-red-500">Please enter a detailed address (10+ chars) including Street/Building/Floor</p>
                    )}
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-bold text-[#2b3445]">Phone Number <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7d879c]" />
                      <input 
                        type="tel" 
                        placeholder="01xxxxxxxxx"
                        value={formData.phone}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '').slice(0, 11);
                          setFormData(prev => ({ ...prev, phone: val }));
                          if (errors.phone) setErrors(prev => ({ ...prev, phone: false }));
                        }}
                        className={`w-full rounded-xl border bg-[#f8fafc] py-3.5 pl-12 pr-4 text-sm font-medium outline-none transition-all focus:bg-white focus:ring-4 ${
                          errors.phone 
                            ? 'border-red-300 focus:border-red-500 focus:ring-red-50' 
                            : 'border-gray-200 focus:border-[#10a352] focus:ring-emerald-50'
                        }`}
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-[#7d879c]">Egyptian numbers only</span>
                    </div>
                    {errors.phone && formData.phone.length > 0 && !/^01[0125][0-9]{8}$/.test(formData.phone) && (
                      <p className="text-[10px] font-bold text-red-500">Please enter a valid Egyptian phone number (11 digits starting with 01)</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method Section */}
            <div className="overflow-hidden rounded-[32px] border border-gray-100 bg-white shadow-sm">
              <div className="bg-[#10a352] p-6 text-white">
                <div className="flex items-center gap-3">
                  <CreditCard size={24} />
                  <h2 className="font-display text-xl font-bold">Payment Method</h2>
                </div>
                <p className="mt-1 text-sm text-emerald-100">Choose how you'd like to pay</p>
              </div>

              <div className="p-6 md:p-8 space-y-4">
                <button 
                  onClick={() => setPaymentMethod('cod')}
                  className={`flex w-full items-center gap-4 rounded-2xl border-2 p-6 text-left transition-all ${
                    paymentMethod === 'cod' 
                      ? 'border-[#10a352] bg-emerald-50/30' 
                      : 'border-gray-100 hover:border-gray-200'
                  }`}
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    paymentMethod === 'cod' ? 'bg-[#10a352] text-white' : 'bg-gray-100 text-[#7d879c]'
                  }`}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                      <rect width="20" height="12" x="2" y="6" rx="2" />
                      <circle cx="12" cy="12" r="2" />
                      <path d="M6 12h.01M18 12h.01" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-[#2b3445]">Cash on Delivery</h4>
                    <p className="text-sm text-[#7d879c]">Pay when your order arrives at your doorstep</p>
                  </div>
                  <div className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all ${
                    paymentMethod === 'cod' ? 'border-[#10a352] bg-[#10a352] text-white' : 'border-gray-200'
                  }`}>
                    {paymentMethod === 'cod' && <CheckCircle2 size={14} />}
                  </div>
                </button>

                <button 
                  onClick={() => setPaymentMethod('online')}
                  className={`flex w-full items-center gap-4 rounded-2xl border-2 p-6 text-left transition-all ${
                    paymentMethod === 'online' 
                      ? 'border-[#10a352] bg-emerald-50/30' 
                      : 'border-gray-100 hover:border-gray-200'
                  }`}
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    paymentMethod === 'online' ? 'bg-[#10a352] text-white' : 'bg-gray-100 text-[#7d879c]'
                  }`}>
                    <CreditCard size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-[#2b3445]">Pay Online</h4>
                    <p className="text-sm text-[#7d879c]">Secure payment with Credit/Debit Card via Stripe</p>
                    <div className="mt-2 flex gap-2">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3" />
                      <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-3" />
                      <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-3" />
                    </div>
                  </div>
                  <div className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all ${
                    paymentMethod === 'online' ? 'border-[#10a352] bg-[#10a352] text-white' : 'border-gray-200'
                  }`}>
                    {paymentMethod === 'online' && <CheckCircle2 size={14} />}
                  </div>
                </button>

                <div className="flex items-center gap-4 rounded-2xl bg-emerald-50 p-4 text-emerald-700">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#10a352] shadow-sm">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Secure & Encrypted</p>
                    <p className="text-xs opacity-80">Your payment info is protected with 256-bit SSL encryption</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="md:col-span-5 lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="overflow-hidden rounded-[32px] border border-gray-100 bg-white shadow-xl shadow-gray-200/50">
                <div className="bg-[#10a352] p-6 text-white">
                  <div className="flex items-center gap-3">
                    <ClipboardCheck size={24} />
                    <div>
                      <h2 className="font-display text-xl font-bold">Order Summary</h2>
                      <p className="text-sm text-emerald-100">{items.length} items</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {/* Items List */}
                  <div className="mb-6 max-h-[400px] overflow-y-auto pr-2 space-y-4 custom-scrollbar">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-4 rounded-2xl bg-[#f8fafc] p-3 transition-colors hover:bg-emerald-50/50">
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white p-1 border border-gray-100">
                          <img src={item.image} alt={item.name} className="h-full w-full object-contain" referrerPolicy="no-referrer" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="truncate text-sm font-bold text-[#2b3445]">{item.name}</h4>
                          <p className="text-[11px] text-[#7d879c]">{item.quantity} × {item.price} EGP</p>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-bold text-[#2b3445]">{item.price * item.quantity}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4 border-b border-dashed border-gray-100 pb-6">
                    <div className="flex justify-between text-[#7d879c]">
                      <span className="text-sm font-medium">Subtotal</span>
                      <span className="font-bold text-[#2b3445]">{subtotal} EGP</span>
                    </div>
                    <div className="flex justify-between text-[#7d879c]">
                      <span className="text-sm font-medium">Shipping</span>
                      <span className="font-bold text-[#10a352]">FREE</span>
                    </div>
                  </div>

                  <div className="py-6">
                    <div className="mb-8 flex items-end justify-between">
                      <span className="text-xl font-bold text-[#2b3445]">Total</span>
                      <div className="text-right">
                        <span className="text-3xl font-black text-[#10a352]">{total} EGP</span>
                      </div>
                    </div>

                    <button 
                      onClick={handlePlaceOrder}
                      disabled={isPlacingOrder}
                      className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#10a352] py-4 font-display text-lg font-bold text-white shadow-lg shadow-emerald-100 transition-all hover:scale-[1.02] hover:bg-[#0d8a45] active:scale-[0.98] disabled:opacity-70"
                    >
                      {isPlacingOrder ? (
                        <div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      ) : (
                        <>
                          <CheckCircle2 size={22} />
                          Place Order
                        </>
                      )}
                    </button>
                    
                    <button 
                      onClick={onBackToCart}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-gray-200 py-3 text-sm font-bold text-[#7d879c] transition-all hover:bg-gray-50"
                    >
                      <ArrowLeft size={16} />
                      Modify Cart Items
                    </button>
                  </div>

                  <div className="flex justify-center gap-6 border-t border-gray-50 pt-6">
                    <div className="flex flex-col items-center gap-1 text-[10px] font-bold text-[#7d879c]">
                      <ShieldCheck size={16} className="text-emerald-500" />
                      Secure
                    </div>
                    <div className="flex flex-col items-center gap-1 text-[10px] font-bold text-[#7d879c]">
                      <Truck size={16} className="text-blue-500" />
                      Fast Delivery
                    </div>
                    <div className="flex flex-col items-center gap-1 text-[10px] font-bold text-[#7d879c]">
                      <RotateCcw size={16} className="text-orange-500" />
                      Easy Returns
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
