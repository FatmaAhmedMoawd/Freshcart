import React from 'react';
import { Mail, Lock, Eye, EyeOff, Chrome, Facebook, ShieldCheck, User, Truck, Star, Phone, UserPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SignUpProps {
  onBack: () => void;
  onSignIn: () => void;
  onSignUpSuccess: (userData: any) => void;
}

type Step = 'form' | 'success';

export const SignUp = ({ onBack, onSignIn, onSignUpSuccess }: SignUpProps) => {
  const [step, setStep] = React.useState<Step>('form');
  const [showPassword, setShowPassword] = React.useState(false);
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [agreed, setAgreed] = React.useState(false);
  const [error, setError] = React.useState('');

  const validateEmail = (email: string) => {
    // Strict Gmail validation as requested
    return String(email)
      .toLowerCase()
      .match(/^[a-z0-9](\.?[a-z0-9]){4,}@gmail\.com$/);
  };

  const validateName = (name: string) => {
    const trimmed = name.trim();
    // At least 3 chars, only letters and spaces, must have at least two parts (first and last name)
    const hasTwoParts = trimmed.split(' ').filter(part => part.length > 0).length >= 2;
    const onlyLetters = /^[a-zA-Z\s\u0600-\u06FF]+$/.test(trimmed);
    return trimmed.length >= 3 && onlyLetters && hasTwoParts;
  };

  const validatePassword = (pass: string) => {
    const hasUpper = /[A-Z]/.test(pass);
    const hasLower = /[a-z]/.test(pass);
    const hasNumber = /[0-9]/.test(pass);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pass);
    // Strict: 10+ chars, all types required, and shouldn't be too simple
    return hasUpper && hasLower && hasNumber && hasSpecial && pass.length >= 10;
  };

  const validatePhone = (phone: string) => {
    // Egyptian mobile number validation (010, 011, 012, 015 followed by 8 digits)
    return /^(010|011|012|015)[0-9]{8}$/.test(phone.replace(/\s/g, ''));
  };

  const [userData, setUserData] = React.useState<any>(null);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateName(name)) {
      setError('Please enter your full name (First and Last name, letters only)');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid @gmail.com address (at least 6 characters before @)');
      return;
    }

    if (!validatePassword(password)) {
      setError('Password must be 10+ characters with uppercase, lowercase, numbers, and symbols');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!validatePhone(phone)) {
      setError('Please enter a valid Egyptian mobile number (e.g., 01012345678)');
      return;
    }

    if (!agreed) {
      setError('You must agree to the Terms and Privacy Policy');
      return;
    }

    try {
      const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          password,
          rePassword: confirmPassword,
          phone: phone.replace(/\s/g, ''),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Save token to localStorage
        localStorage.setItem('userToken', data.token);
        setUserData(data.user);
        setStep('success');
      } else {
        setError(data.message || 'Registration failed. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
    }
  };

  const handleFinalSuccess = () => {
    onSignUpSuccess(userData || { name, email, phone });
  };

  const getPasswordStrength = (pass: string) => {
    if (!pass) return { label: '', color: 'bg-gray-200', width: 'w-0' };
    if (pass.length < 6) return { label: 'Weak', color: 'bg-red-500', width: 'w-1/3' };
    if (pass.length < 10) return { label: 'Medium', color: 'bg-yellow-500', width: 'w-2/3' };
    return { label: 'Strong', color: 'bg-[#10a352]', width: 'w-full' };
  };

  const strength = getPasswordStrength(password);

  const renderStep = () => {
    switch (step) {
      case 'form':
        return (
          <motion.div
            key="form"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <div className="grid grid-cols-2 gap-4 mb-8">
              <button className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white py-3 text-sm font-bold text-[#2b3445] transition-all hover:bg-gray-50">
                <Chrome size={18} className="text-red-500" /> Google
              </button>
              <button className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white py-3 text-sm font-bold text-[#2b3445] transition-all hover:bg-gray-50">
                <Facebook size={18} className="text-blue-600" /> Facebook
              </button>
            </div>

            <div className="my-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-100" />
              <span className="text-[10px] font-bold tracking-widest text-[#7d879c]">or</span>
              <div className="h-px flex-1 bg-gray-100" />
            </div>

            <form className="space-y-5" onSubmit={handleFormSubmit}>
              {error && (
                <div className="rounded-xl bg-red-50 p-4 text-sm font-medium text-red-600 border border-red-100">
                  {error}
                </div>
              )}
              <div>
                <label className="mb-2 block text-sm font-bold text-[#2b3445]">Name*</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7d879c]" size={20} />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Ali Ahmed"
                    className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-12 pr-4 text-base text-[#2b3445] outline-none focus:border-[#10a352] focus:ring-1 focus:ring-[#10a352]"
                  />
                </div>
                <p className="mt-1 text-[10px] text-[#7d879c]">Enter your first and last name (letters only)</p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#2b3445]">Email*</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7d879c]" size={20} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="yourname@gmail.com"
                    className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-12 pr-4 text-base text-[#2b3445] outline-none focus:border-[#10a352] focus:ring-1 focus:ring-[#10a352]"
                  />
                </div>
                <p className="mt-1 text-[10px] text-[#7d879c]">Only @gmail.com addresses are accepted</p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#2b3445]">Password*</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7d879c]" size={20} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="create a strong password"
                    className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-12 pr-12 text-base text-[#2b3445] outline-none focus:border-[#10a352] focus:ring-1 focus:ring-[#10a352]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7d879c] hover:text-[#2b3445]"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {password && (
                  <div className="mt-2">
                    <div className="flex h-1.5 w-full gap-1 overflow-hidden rounded-full bg-gray-100">
                      <div className={`h-full ${strength.color} ${strength.width} transition-all duration-300`} />
                    </div>
                    <p className={`mt-1 text-right text-[10px] font-bold uppercase tracking-wider ${strength.color.replace('bg-', 'text-')}`}>
                      {strength.label}
                    </p>
                  </div>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#2b3445]">Confirm Password*</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7d879c]" size={20} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="confirm your password"
                    className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-12 pr-4 text-base text-[#2b3445] outline-none focus:border-[#10a352] focus:ring-1 focus:ring-[#10a352]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#2b3445]">Phone Number*</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7d879c]" size={20} />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01xxxxxxxxx"
                    className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-12 pr-4 text-base text-[#2b3445] outline-none focus:border-[#10a352] focus:ring-1 focus:ring-[#10a352]"
                  />
                </div>
                <p className="mt-1 text-[10px] text-[#7d879c]">Egyptian mobile number (11 digits)</p>
              </div>

              <label className="flex cursor-pointer items-start gap-3">
                <input 
                  type="checkbox" 
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-gray-300 text-[#10a352] focus:ring-[#10a352]" 
                />
                <span className="text-xs font-medium text-[#7d879c]">
                  I agree to the <button className="text-[#10a352] hover:underline">Terms of Service</button> and <button className="text-[#10a352] hover:underline">Privacy Policy</button> *
                </span>
              </label>

              <button 
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#10a352] py-4 font-display text-lg font-bold text-white transition-all hover:bg-[#0d8a45]"
              >
                <UserPlus size={20} /> Create My Account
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
              <UserPlus size={48} />
            </div>
            <h2 className="text-3xl font-bold text-[#2b3445]">Account Created!</h2>
            <p className="mb-8 text-base text-[#7d879c]">Welcome to FreshCart, {name}! Your account has been successfully created and verified.</p>
            <button 
              onClick={handleFinalSuccess}
              className="w-full rounded-xl bg-[#10a352] py-5 font-display text-lg font-bold text-white transition-all hover:bg-[#0d8a45]"
            >
              Start Shopping Now
            </button>
          </motion.div>
        );
    }
  };

  return (
    <section className="bg-[#f8fafc] py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 lg:flex-row lg:gap-20">
          
          {/* Left Side: Welcome & Features */}
          <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
            <h2 className="mb-4 font-display text-4xl font-bold leading-tight text-[#2b3445] xl:text-5xl">
              Welcome to <span className="text-[#10a352]">FreshCart</span>
            </h2>
            <p className="mb-10 text-lg text-[#7d879c] xl:text-xl">
              Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.
            </p>

            <div className="mb-12 space-y-8">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f0f9f4] text-[#10a352]">
                  <Star size={20} fill="currentColor" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#2b3445]">Premium Quality</h4>
                  <p className="text-[#7d879c]">Premium quality products sourced from trusted suppliers.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f0f9f4] text-[#10a352]">
                  <Truck size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#2b3445]">Fast Delivery</h4>
                  <p className="text-[#7d879c]">Same-day delivery available in most areas</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f0f9f4] text-[#10a352]">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#2b3445]">Secure Shopping</h4>
                  <p className="text-[#7d879c]">Your data and payments are completely secure</p>
                </div>
              </div>
            </div>

            {/* Testimonial */}
            <div className="rounded-3xl bg-white p-6 shadow-sm border border-gray-100 max-w-md">
              <div className="mb-4 flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                  alt="Sarah Johnson"
                  className="h-12 w-12 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h5 className="font-bold text-[#2b3445]">Sarah Johnson</h5>
                  <div className="flex gap-0.5 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="italic text-[#7d879c]">
                "FreshCart has transformed my shopping experience. The quality of the products is outstanding, and the delivery is always on time. Highly recommend!"
              </p>
            </div>
          </div>

          {/* Right Side: Register Card */}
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
                {step !== 'success' && (
                  <>
                    <h1 className="mb-2 text-3xl font-bold text-[#2b3445]">Create Your Account</h1>
                    <p className="text-base text-[#7d879c]">Start your fresh journey with us today</p>
                  </>
                )}
              </div>

              <AnimatePresence mode="wait">
                {renderStep()}
              </AnimatePresence>

              {step === 'form' && (
                <div className="mt-8 text-center">
                  <p className="text-sm text-[#7d879c]">
                    Already have an account?{' '}
                    <button onClick={onSignIn} className="font-bold text-[#10a352] hover:underline">
                      Sign In
                    </button>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
