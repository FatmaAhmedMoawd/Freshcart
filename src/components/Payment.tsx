import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  CreditCard, 
  ShieldCheck, 
  Lock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface PaymentProps {
  total: number;
  user: any;
  onBack: () => void;
  onComplete: () => void;
}

export const Payment: React.FC<PaymentProps> = ({
  total,
  user,
  onBack,
  onComplete
}) => {
  const [method, setMethod] = useState<'card' | 'paypal'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [cardData, setCardData] = useState({
    number: '',
    expiry: '',
    cvc: '',
    name: ''
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateCard = () => {
    const newErrors: { [key: string]: string } = {};
    
    // Card Number: 16 digits
    if (!/^\d{16}$/.test(cardData.number.replace(/\s/g, ''))) {
      newErrors.number = 'Please enter a valid 16-digit card number';
    }
    
    // Expiry: MM/YY
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardData.expiry)) {
      newErrors.expiry = 'Use MM/YY format';
    } else {
      const [month, year] = cardData.expiry.split('/');
      const now = new Date();
      const currentYear = parseInt(now.getFullYear().toString().slice(-2));
      const currentMonth = now.getMonth() + 1;
      
      if (parseInt(year) < currentYear || (parseInt(year) === currentYear && parseInt(month) < currentMonth)) {
        newErrors.expiry = 'Card has expired';
      }
    }
    
    // CVC: 3 digits
    if (!/^\d{3}$/.test(cardData.cvc)) {
      newErrors.cvc = '3 digits';
    }
    
    // Name: Required
    if (!cardData.name.trim()) {
      newErrors.name = 'Cardholder name is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (method === 'card' && !validateCard()) {
      return;
    }
    
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => {
        onComplete();
      }, 2000);
    }, 2500);
  };

  if (isSuccess) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-white p-4 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"
        >
          <CheckCircle2 size={48} />
        </motion.div>
        <h2 className="mb-2 text-3xl font-bold text-gray-900">Payment Successful!</h2>
        <p className="text-gray-500">Your order has been placed and is being processed.</p>
        <p className="mt-4 text-sm text-gray-400">Redirecting to your orders...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-4xl px-4">
        <button 
          onClick={onBack}
          className="mb-8 flex items-center gap-2 font-bold text-gray-500 transition-colors hover:text-emerald-600"
        >
          <ArrowLeft size={20} />
          Back to Checkout
        </button>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Payment Methods */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[32px] border border-gray-100 bg-white shadow-sm">
              <div className="bg-emerald-600 p-6 text-white">
                <h2 className="text-xl font-bold">Payment Method</h2>
                <p className="text-sm text-emerald-100">Select your preferred payment option</p>
              </div>

              <div className="p-8">
                <div className="mb-8 flex gap-4">
                  <button 
                    onClick={() => setMethod('card')}
                    className={`flex flex-1 items-center justify-center gap-3 rounded-2xl border-2 py-4 transition-all ${
                      method === 'card' ? 'border-emerald-600 bg-emerald-50 text-emerald-700' : 'border-gray-100 text-gray-500 hover:border-gray-200'
                    }`}
                  >
                    <CreditCard size={20} />
                    <span className="font-bold">Credit Card</span>
                  </button>
                  <button 
                    onClick={() => setMethod('paypal')}
                    className={`flex flex-1 items-center justify-center gap-3 rounded-2xl border-2 py-4 transition-all ${
                      method === 'paypal' ? 'border-emerald-600 bg-emerald-50 text-emerald-700' : 'border-gray-100 text-gray-500 hover:border-gray-200'
                    }`}
                  >
                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-5" />
                  </button>
                </div>

                {method === 'card' ? (
                  <form onSubmit={handlePayment} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Card Number</label>
                      <div className="relative">
                        <CreditCard size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input 
                          type="text" 
                          placeholder="0000 0000 0000 0000"
                          value={cardData.number}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ').slice(0, 19);
                            setCardData(prev => ({ ...prev, number: val }));
                            if (errors.number) setErrors(prev => ({ ...prev, number: '' }));
                          }}
                          className={`w-full rounded-xl border bg-gray-50 py-3.5 pl-12 pr-4 text-sm font-medium outline-none transition-all focus:bg-white focus:ring-4 ${
                            errors.number 
                              ? 'border-red-300 focus:border-red-500 focus:ring-red-50' 
                              : 'border-gray-200 focus:border-emerald-500 focus:ring-emerald-50'
                          }`}
                        />
                      </div>
                      {errors.number && <p className="text-[10px] font-bold text-red-500">{errors.number}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Expiry Date</label>
                        <input 
                          type="text" 
                          placeholder="MM / YY"
                          value={cardData.expiry}
                          onChange={(e) => {
                            let val = e.target.value.replace(/\D/g, '');
                            if (val.length > 2) val = val.slice(0, 2) + '/' + val.slice(2, 4);
                            setCardData(prev => ({ ...prev, expiry: val }));
                            if (errors.expiry) setErrors(prev => ({ ...prev, expiry: '' }));
                          }}
                          className={`w-full rounded-xl border bg-gray-50 py-3.5 px-4 text-sm font-medium outline-none transition-all focus:bg-white focus:ring-4 ${
                            errors.expiry 
                              ? 'border-red-300 focus:border-red-500 focus:ring-red-50' 
                              : 'border-gray-200 focus:border-emerald-500 focus:ring-emerald-50'
                          }`}
                        />
                        {errors.expiry && <p className="text-[10px] font-bold text-red-500">{errors.expiry}</p>}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">CVC</label>
                        <div className="relative">
                          <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input 
                            type="text" 
                            placeholder="123"
                            value={cardData.cvc}
                            onChange={(e) => {
                              const val = e.target.value.replace(/\D/g, '').slice(0, 3);
                              setCardData(prev => ({ ...prev, cvc: val }));
                              if (errors.cvc) setErrors(prev => ({ ...prev, cvc: '' }));
                            }}
                            className={`w-full rounded-xl border bg-gray-50 py-3.5 pl-12 pr-4 text-sm font-medium outline-none transition-all focus:bg-white focus:ring-4 ${
                              errors.cvc 
                                ? 'border-red-300 focus:border-red-500 focus:ring-red-50' 
                                : 'border-gray-200 focus:border-emerald-500 focus:ring-emerald-50'
                            }`}
                          />
                        </div>
                        {errors.cvc && <p className="text-[10px] font-bold text-red-500">{errors.cvc}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Cardholder Name</label>
                      <input 
                        type="text" 
                        placeholder="Full name as on card"
                        value={cardData.name}
                        onChange={(e) => {
                          setCardData(prev => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors(prev => ({ ...prev, name: '' }));
                        }}
                        className={`w-full rounded-xl border bg-gray-50 py-3.5 px-4 text-sm font-medium outline-none transition-all focus:bg-white focus:ring-4 ${
                          errors.name 
                            ? 'border-red-300 focus:border-red-500 focus:ring-red-50' 
                            : 'border-gray-200 focus:border-emerald-500 focus:ring-emerald-50'
                        }`}
                      />
                      {errors.name && <p className="text-[10px] font-bold text-red-500">{errors.name}</p>}
                    </div>

                    <button 
                      type="submit"
                      disabled={isProcessing}
                      className="flex w-full items-center justify-center gap-3 rounded-2xl bg-emerald-600 py-4 text-lg font-bold text-white shadow-lg shadow-emerald-100 transition-all hover:bg-emerald-700 disabled:opacity-70"
                    >
                      {isProcessing ? (
                        <div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      ) : (
                        <>
                          <ShieldCheck size={22} />
                          Pay {total} EGP
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <div className="space-y-6 text-center">
                    <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 p-12">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="mb-4 h-12" />
                      <p className="mb-6 text-gray-500">You will be redirected to PayPal to complete your purchase securely.</p>
                      <button 
                        onClick={handlePayment}
                        disabled={isProcessing}
                        className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#0070ba] py-4 text-lg font-bold text-white transition-all hover:bg-[#005ea6] disabled:opacity-70"
                      >
                        {isProcessing ? (
                          <div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        ) : (
                          'Pay with PayPal'
                        )}
                      </button>
                    </div>
                  </div>
                )}

                <div className="mt-8 flex items-center justify-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                  <ShieldCheck size={14} />
                  Secure 256-bit SSL Encrypted Payment
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Summary */}
          <div className="lg:col-span-5">
            <div className="rounded-[32px] border border-gray-100 bg-white p-8 shadow-sm">
              <h3 className="mb-6 text-xl font-bold text-gray-900">Order Summary</h3>
              
              <div className="space-y-4 border-b border-gray-100 pb-6">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-900">{total} EGP</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Shipping</span>
                  <span className="font-bold text-emerald-600">FREE</span>
                </div>
              </div>

              <div className="pt-6">
                <div className="flex justify-between text-2xl font-black">
                  <span className="text-gray-900">Total</span>
                  <span className="text-emerald-600">{total} EGP</span>
                </div>
              </div>

              <div className="mt-8 rounded-2xl bg-gray-50 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-emerald-600 shadow-sm">
                    <AlertCircle size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Billing Information</p>
                    <p className="text-xs text-gray-500">Your billing address is the same as your shipping address.</p>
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
