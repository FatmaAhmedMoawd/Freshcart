import React from 'react';
import { Mail, Lock, Eye, EyeOff, Chrome, Facebook, ShieldCheck, Users, Star, Truck, Headphones } from 'lucide-react';

interface SignInProps {
  onBack: () => void;
  onSignUp: () => void;
  onSignInSuccess: (userData: any) => void;
  onForgotPassword: () => void;
}

export const SignIn = ({ onBack, onSignUp, onSignInSuccess, onForgotPassword }: SignInProps) => {
  const [showPassword, setShowPassword] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');

  const validateEmail = (email: string) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  const validatePassword = (pass: string) => {
    // At least one uppercase, one lowercase, one number, one special character
    const hasUpper = /[A-Z]/.test(pass);
    const hasLower = /[a-z]/.test(pass);
    const hasNumber = /[0-9]/.test(pass);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pass);
    return hasUpper && hasLower && hasNumber && hasSpecial && pass.length >= 8;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateEmail(email)) {
      setError('Please enter a valid email address (e.g., fatima@gmail.com)');
      return;
    }

    if (!validatePassword(password)) {
      setError('Password must contain at least 8 characters, including uppercase, lowercase, numbers, and special characters.');
      return;
    }

    try {
      const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/signin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Save token to localStorage
        localStorage.setItem('userToken', data.token);
        onSignInSuccess(data.user);
      } else {
        setError(data.message || 'Invalid email or password');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
    }
  };

  return (
    <section className="bg-[#f8fafc] py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 lg:flex-row lg:gap-20">
          
          {/* Left Side: Illustration & Info */}
          <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
            <div className="mb-10 w-full max-w-lg overflow-hidden rounded-[32px] bg-white p-4 shadow-sm">
              <img
                src="https://img.freepik.com/free-vector/shopping-cart-with-fresh-vegetables-fruits_1284-45604.jpg?w=800"
                alt="Fresh Groceries"
                className="h-auto w-full rounded-2xl"
                referrerPolicy="no-referrer"
              />
            </div>

            <h2 className="mb-4 font-display text-4xl font-bold leading-tight text-[#2b3445] xl:text-5xl">
              FreshCart - Your One-Stop Shop for Fresh Products
            </h2>
            <p className="mb-10 text-lg text-[#7d879c] xl:text-xl">
              Join thousands of happy customers who trust FreshCart for their daily grocery needs
            </p>

            <div className="flex flex-wrap justify-center gap-8 text-base font-bold text-[#10a352] lg:justify-start">
              <div className="flex items-center gap-2">
                <Truck size={20} />
                Free Delivery
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={20} />
                Secure Payment
              </div>
              <div className="flex items-center gap-2">
                <Headphones size={20} />
                24/7 Support
              </div>
            </div>
          </div>

          {/* Right Side: Login Card */}
          <div className="w-full max-w-[540px]">
            <div className="rounded-[32px] bg-white p-8 shadow-xl md:p-12">
              <div className="mb-8 text-center">
                <div className="mb-6 inline-flex flex-col items-center gap-2">
                  <button 
                    onClick={onBack}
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
                <h1 className="mb-2 text-3xl font-bold text-[#2b3445]">Welcome Back!</h1>
                <p className="text-base text-[#7d879c]">Sign in to continue your fresh shopping experience</p>
              </div>

              <div className="space-y-4">
                <button className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white py-4 text-base font-bold text-[#2b3445] transition-all hover:bg-gray-50">
                  <Chrome size={20} className="text-red-500" /> Continue with Google
                </button>
                <button className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white py-4 text-base font-bold text-[#2b3445] transition-all hover:bg-gray-50">
                  <Facebook size={20} className="text-blue-600" /> Continue with Facebook
                </button>
              </div>

              <div className="my-10 flex items-center gap-4">
                <div className="h-px flex-1 bg-gray-100" />
                <span className="text-[10px] font-bold tracking-widest text-[#7d879c]">OR CONTINUE WITH EMAIL</span>
                <div className="h-px flex-1 bg-gray-100" />
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full rounded-xl border border-gray-200 bg-white py-4 pl-12 pr-4 text-base text-[#2b3445] outline-none focus:border-[#10a352] focus:ring-1 focus:ring-[#10a352]"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-sm font-bold text-[#2b3445]">Password</label>
                    <button 
                      type="button"
                      onClick={onForgotPassword}
                      className="text-sm font-bold text-[#10a352] hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7d879c]" size={20} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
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

                <label className="flex cursor-pointer items-center gap-2">
                  <input type="checkbox" className="h-5 w-5 rounded border-gray-300 text-[#10a352] focus:ring-[#10a352]" />
                  <span className="text-sm font-medium text-[#7d879c]">Keep me signed in</span>
                </label>

                <button 
                  type="submit"
                  className="w-full rounded-xl bg-[#10a352] py-5 font-display text-lg font-bold text-white transition-all hover:bg-[#0d8a45]"
                >
                  Sign In
                </button>
              </form>

              <div className="mt-10 text-center">
                <p className="text-base text-[#7d879c]">
                  New to FreshCart?{' '}
                  <button onClick={onSignUp} className="font-bold text-[#10a352] hover:underline">
                    Create an account
                  </button>
                </p>
              </div>

              <div className="mt-10 flex items-center justify-center gap-8 border-t border-gray-100 pt-8 text-[#7d879c]">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <ShieldCheck size={14} className="text-[#10a352]" /> SSL Secured
                </div>
                <div className="flex items-center gap-2 text-xs font-bold">
                  <Users size={14} className="text-[#10a352]" />
                  50K+ Users
                </div>
                <div className="flex items-center gap-2 text-xs font-bold">
                  <Star size={14} className="text-yellow-400" fill="currentColor" /> 4.9 Rating
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
