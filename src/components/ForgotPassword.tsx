import React, { useState } from 'react';
import { Mail, ArrowLeft, ShieldCheck, Headphones, Key, Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ForgotPasswordProps {
  onBack: () => void;
  onHome: () => void;
}

type Step = 'email' | 'code' | 'reset' | 'success';

export const ForgotPassword = ({ onBack, onHome }: ForgotPasswordProps) => {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setError('');

    try {
      const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setStep('code');
      } else {
        setError(data.message || 'Failed to send reset code');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
    }
  };

  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleCodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.some(digit => !digit)) return;
    setError('');

    const resetCode = code.join('');

    try {
      const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ resetCode }),
      });

      const data = await response.json();

      if (response.ok) {
        setStep('reset');
      } else {
        setError(data.message || 'Invalid verification code');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
    }
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/resetPassword', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          newPassword: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Save token to localStorage
        localStorage.setItem('userToken', data.token);
        setStep('success');
      } else {
        setError(data.message || 'Failed to reset password');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
    }
  };

  const renderStep = () => {
    switch (step) {
      case 'email':
        return (
          <motion.div
            key="email"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#f0f9f4] text-[#10a352]">
                <Mail size={32} />
              </div>
              <h1 className="mb-2 text-3xl font-bold text-[#2b3445]">Forgot Password?</h1>
              <p className="text-base text-[#7d879c]">No worries, we'll send you a reset code</p>
            </div>

            <form className="space-y-6" onSubmit={handleEmailSubmit}>
              {error && (
                <div className="rounded-xl bg-red-50 p-4 text-sm font-medium text-red-600 border border-red-100">
                  {error}
                </div>
              )}
              <div>
                <label className="mb-2 block text-sm font-bold text-[#2b3445]">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7d879c]" size={20} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full rounded-xl border border-gray-200 bg-white py-4 pl-12 pr-4 text-base text-[#2b3445] outline-none focus:border-[#10a352] focus:ring-1 focus:ring-[#10a352]"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full rounded-xl bg-[#10a352] py-5 font-display text-lg font-bold text-white transition-all hover:bg-[#0d8a45]"
              >
                Send Reset Code
              </button>
            </form>

            <div className="text-center">
              <button 
                onClick={onBack}
                className="inline-flex items-center gap-2 font-bold text-[#7d879c] hover:text-[#10a352]"
              >
                <ArrowLeft size={18} /> Back to Sign In
              </button>
            </div>
            
            <p className="text-center text-sm text-[#7d879c]">
              Remember your password? <button onClick={onBack} className="font-bold text-[#10a352] hover:underline">Sign In</button>
            </p>
          </motion.div>
        );

      case 'code':
        return (
          <motion.div
            key="code"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <div className="mb-6 flex justify-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#10a352] text-white">
                  <CheckCircle2 size={20} />
                </div>
                <div className="h-px w-8 self-center bg-gray-200" />
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#10a352] text-white">
                  <Key size={20} />
                </div>
                <div className="h-px w-8 self-center bg-gray-200" />
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                  <Lock size={20} />
                </div>
              </div>
              <h1 className="mb-2 text-3xl font-bold text-[#2b3445]">Check Your Email</h1>
              <p className="text-base text-[#7d879c]">Enter the 6-digit code sent to <span className="font-bold text-[#2b3445]">{email}</span></p>
            </div>

            <form className="space-y-8" onSubmit={handleCodeSubmit}>
              {error && (
                <div className="rounded-xl bg-red-50 p-4 text-sm font-medium text-red-600 border border-red-100">
                  {error}
                </div>
              )}
              <div className="flex justify-between gap-2">
                {code.map((digit, index) => (
                  <input
                    key={index}
                    id={`code-${index}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleCodeChange(index, e.target.value)}
                    className="h-14 w-full rounded-xl border border-gray-200 bg-white text-center text-xl font-bold text-[#2b3445] outline-none focus:border-[#10a352] focus:ring-1 focus:ring-[#10a352]"
                  />
                ))}
              </div>

              <div className="text-center">
                <p className="text-sm text-[#7d879c]">
                  Didn't receive the code? <button type="button" className="font-bold text-[#10a352] hover:underline">Resend Code</button>
                </p>
              </div>

              <button 
                type="submit"
                className="w-full rounded-xl bg-[#10a352] py-5 font-display text-lg font-bold text-white transition-all hover:bg-[#0d8a45]"
              >
                Verify Code
              </button>
            </form>

            <div className="text-center">
              <button 
                onClick={() => setStep('email')}
                className="inline-flex items-center gap-2 font-bold text-[#7d879c] hover:text-[#10a352]"
              >
                <ArrowLeft size={18} /> Change email address
              </button>
            </div>
          </motion.div>
        );

      case 'reset':
        return (
          <motion.div
            key="reset"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <div className="mb-6 flex justify-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#10a352] text-white">
                  <CheckCircle2 size={20} />
                </div>
                <div className="h-px w-8 self-center bg-gray-200" />
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#10a352] text-white">
                  <CheckCircle2 size={20} />
                </div>
                <div className="h-px w-8 self-center bg-gray-200" />
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#10a352] text-white">
                  <Lock size={20} />
                </div>
              </div>
              <h1 className="mb-2 text-3xl font-bold text-[#2b3445]">Reset Password</h1>
              <p className="text-base text-[#7d879c]">Create a new strong password for your account</p>
            </div>

            <form className="space-y-6" onSubmit={handleResetSubmit}>
              {error && (
                <div className="rounded-xl bg-red-50 p-4 text-sm font-medium text-red-600 border border-red-100">
                  {error}
                </div>
              )}
              <div>
                <label className="mb-2 block text-sm font-bold text-[#2b3445]">New Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7d879c]" size={20} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter new password"
                    className="w-full rounded-xl border border-gray-200 bg-white py-4 pl-12 pr-12 text-base text-[#2b3445] outline-none focus:border-[#10a352] focus:ring-1 focus:ring-[#10a352]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7d879c] hover:text-[#2b3445]"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#2b3445]">Confirm New Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7d879c]" size={20} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    className="w-full rounded-xl border border-gray-200 bg-white py-4 pl-12 pr-12 text-base text-[#2b3445] outline-none focus:border-[#10a352] focus:ring-1 focus:ring-[#10a352]"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full rounded-xl bg-[#10a352] py-5 font-display text-lg font-bold text-white transition-all hover:bg-[#0d8a45]"
              >
                Reset Password
              </button>
            </form>
          </motion.div>
        );

      case 'success':
        return (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-[#f0f9f4] text-[#10a352]">
              <CheckCircle2 size={48} />
            </div>
            <h1 className="mb-2 text-3xl font-bold text-[#2b3445]">Password Reset!</h1>
            <p className="mb-10 text-base text-[#7d879c]">Your password has been successfully reset. You can now sign in with your new password.</p>
            <button 
              onClick={onBack}
              className="w-full rounded-xl bg-[#10a352] py-5 font-display text-lg font-bold text-white transition-all hover:bg-[#0d8a45]"
            >
              Sign In Now
            </button>
          </motion.div>
        );
    }
  };

  return (
    <section className="bg-[#f8fafc] py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 lg:flex-row lg:gap-20">
          
          {/* Left Side: Illustration & Info */}
          <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
            <div className="mb-10 w-full max-w-lg overflow-hidden rounded-[32px] bg-[#f0f9f4] p-8 shadow-sm">
              <div className="relative aspect-square w-full">
                {/* Illustration matching the image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative h-64 w-64 rounded-full bg-emerald-100/50">
                    <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-[40px] bg-white shadow-xl flex items-center justify-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#10a352] text-white">
                        <Lock size={40} />
                      </div>
                    </div>
                    {/* Floating icons */}
                    <motion.div 
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute -left-4 top-1/4 h-12 w-12 rounded-xl bg-white shadow-lg flex items-center justify-center text-[#10a352]"
                    >
                      <Mail size={24} />
                    </motion.div>
                    <motion.div 
                      animate={{ y: [0, 10, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="absolute -right-4 top-1/3 h-12 w-12 rounded-xl bg-white shadow-lg flex items-center justify-center text-[#10a352]"
                    >
                      <ShieldCheck size={24} />
                    </motion.div>
                    {/* Dots */}
                    <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
                      <div className={`h-2.5 w-2.5 rounded-full transition-colors ${step === 'email' ? 'bg-[#10a352]' : 'bg-gray-300'}`} />
                      <div className={`h-2.5 w-2.5 rounded-full transition-colors ${step === 'code' ? 'bg-[#10a352]' : 'bg-gray-300'}`} />
                      <div className={`h-2.5 w-2.5 rounded-full transition-colors ${step === 'reset' ? 'bg-[#10a352]' : 'bg-gray-300'}`} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h2 className="mb-4 font-display text-4xl font-bold leading-tight text-[#2b3445] xl:text-5xl">
              Reset Your Password
            </h2>
            <p className="mb-10 text-lg text-[#7d879c] xl:text-xl">
              Don't worry, it happens to the best of us. We'll help you get back into your account in no time.
            </p>

            <div className="flex flex-wrap justify-center gap-8 text-sm font-bold text-[#7d879c] lg:justify-start">
              <div className="flex items-center gap-2">
                <Mail size={18} className="text-[#10a352]" />
                Email Verification
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-[#10a352]" />
                Secure Reset
              </div>
              <div className="flex items-center gap-2">
                <Lock size={18} className="text-[#10a352]" />
                Encrypted
              </div>
            </div>
          </div>

          {/* Right Side: Forgot Password Card */}
          <div className="w-full max-w-[540px]">
            <div className="rounded-[32px] bg-white p-8 shadow-xl md:p-12">
              <div className="mb-8 text-center">
                <div className="mb-6 inline-flex flex-col items-center gap-2">
                  <button 
                    onClick={onHome}
                    className="flex flex-col items-center gap-2 group transition-all"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f0f9f4] text-[#10a352] group-hover:scale-110 transition-transform">
                      <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 10H14L16.5 25H30L32.5 15H16" stroke="#10a352" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        <circle cx="18" cy="32" r="3" fill="#10a352"/>
                        <circle cx="28" cy="32" r="3" fill="#10a352"/>
                        <path d="M10 10L8 6H4" stroke="#10a352" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="font-display text-3xl font-bold text-[#10a352]">FreshCart</span>
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {renderStep()}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
