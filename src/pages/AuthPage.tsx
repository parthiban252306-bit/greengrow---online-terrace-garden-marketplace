import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Leaf, Mail, MapPin, Phone, ShieldCheck, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HERO_IMAGE, VEGETABLES_IMAGE, GARDENER_STORY_IMAGE } from '../data/mockData';
import { AnimatedGreenGrowLogo } from '../components/shared/AnimatedGreenGrowLogo';

type AuthMode = 'login' | 'register';

const AUTH_SLIDES = [
  {
    image: HERO_IMAGE,
    badge: 'GreenGrow Neighbourhood Market',
    title: "Fresh from your neighbour's terrace to your kitchen.",
    subtitle: 'Sign in with a quick email OTP to save favourites, track local deliveries, and order morning-harvested produce.',
  },
  {
    image: VEGETABLES_IMAGE,
    badge: 'Morning Harvested Daily',
    title: 'Zero middlemen. Picked hours before delivery.',
    subtitle: 'Support home growers around your neighbourhood and enjoy crisp, pesticide-free vegetables every week.',
  },
  {
    image: GARDENER_STORY_IMAGE,
    badge: '30 KM Local Radius',
    title: 'Know the terrace garden behind your food.',
    subtitle: 'Connect directly with verified local gardeners for doorstep delivery or quick terrace pickup.',
  },
];

export const AuthPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const requestedMode = searchParams.get('mode');
  const initialMode: AuthMode = requestedMode === 'register' ? 'register' : 'login';
  const requestedRedirect = searchParams.get('redirect');
  const redirectAfterAuth = requestedRedirect?.startsWith('/') && !requestedRedirect.startsWith('//')
    ? requestedRedirect
    : null;

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [resendTimer, setResendTimer] = useState(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const [isBannerHovered, setIsBannerHovered] = useState(false);
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);
  const { login, toggleWishlist } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (resendTimer <= 0) return;
    const timer = window.setTimeout(() => setResendTimer((prev) => prev - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [resendTimer]);

  useEffect(() => {
    if (isBannerHovered) return;
    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % AUTH_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [isBannerHovered]);

  const sendOtpToEmail = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setOtpDigits(['', '', '', '', '', '']);
    setOtpError('');
    setResendTimer(30);
    setOtpSent(true);
    window.setTimeout(() => otpRefs.current[0]?.focus(), 50);
  };

  const handleOtpChange = (index: number, rawValue: string) => {
    const digitsOnly = rawValue.replace(/\D/g, '');
    if (otpError) setOtpError('');

    if (digitsOnly.length > 1) {
      const next = [...otpDigits];
      digitsOnly.slice(0, 6).split('').forEach((char, offset) => {
        if (index + offset < 6) next[index + offset] = char;
      });
      setOtpDigits(next);
      const focusIndex = Math.min(index + digitsOnly.length, 5);
      otpRefs.current[focusIndex]?.focus();
      return;
    }

    const next = [...otpDigits];
    next[index] = digitsOnly;
    setOtpDigits(next);
    if (digitsOnly && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (mode === 'login') {
      if (!otpSent) {
        sendOtpToEmail();
        return;
      }

      const enteredOtp = otpDigits.join('');
      if (enteredOtp.length < 6 || enteredOtp !== generatedOtp) {
        setOtpError('Invalid OTP. Please enter the 6-digit code sent to your email.');
        return;
      }

      setOtpError('');
      setMode('register');
      return;
    }

    login('customer', name.trim() || 'GreenGrow Customer', email.trim(), phone.trim());
    if (searchParams.get('intent') === 'wishlist') {
      const productId = searchParams.get('productId');
      if (productId) toggleWishlist(productId);
    }
    navigate(redirectAfterAuth || '/');
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-140px)] w-full max-w-6xl items-center px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="grid min-h-[560px] w-full overflow-hidden rounded-3xl border border-stone-200/80 bg-white/95 shadow-xl shadow-emerald-950/5 backdrop-blur-sm lg:min-h-[620px] lg:grid-cols-12 animate-fade-up">
        {/* Left Animated Botanical Banner */}
        <div
          onMouseEnter={() => setIsBannerHovered(true)}
          onMouseLeave={() => setIsBannerHovered(false)}
          className="relative hidden flex-col justify-between overflow-hidden bg-emerald-950 p-10 text-white lg:col-span-5 lg:flex xl:p-12"
        >
          {AUTH_SLIDES.map((slide, index) => (
            <img
              key={slide.badge}
              src={slide.image}
              alt={slide.badge}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000 ease-out ${
                activeSlide === index ? 'scale-105 opacity-60' : 'scale-100 opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/75 to-emerald-900/45" />

          <div key={activeSlide} className="relative z-10 animate-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md">
              <AnimatedGreenGrowLogo variant="light" mode="breeze" showHalo className="h-5 w-5 shrink-0" />
              <span>{AUTH_SLIDES[activeSlide].badge}</span>
            </div>
            <h2 className="mt-6 font-display text-3xl font-extrabold leading-tight xl:text-4xl">
              {AUTH_SLIDES[activeSlide].title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-emerald-100/90 xl:text-base">
              {AUTH_SLIDES[activeSlide].subtitle}
            </p>
          </div>

          <div className="relative z-10 space-y-5">
            <div className="space-y-3 border-t border-white/15 pt-6 text-xs text-emerald-100 xl:text-sm">
              <div className="flex items-center gap-2.5">
                <Leaf className="h-4 w-4 shrink-0 text-emerald-300" />
                <span>100% chemical-free homegrown produce</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-emerald-300" />
                <span>Delivered fresh within 30 KM radius</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-300" />
                <span>Verified neighbourhood terrace growers</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {AUTH_SLIDES.map((slide, index) => (
                <button
                  key={slide.badge}
                  type="button"
                  aria-label={`Show slide ${index + 1}`}
                  onClick={() => setActiveSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeSlide === index ? 'w-7 bg-emerald-400' : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Auth Form Panel */}
        <div className="flex flex-col justify-center p-7 sm:p-12 lg:col-span-7 xl:p-14">
          <div className="mb-6 flex flex-col items-center justify-center gap-3 text-center">
            <AnimatedGreenGrowLogo variant="dark" mode="breeze" showHalo className="h-16 w-16 shrink-0" />
            <div className="flex flex-col items-center text-center">
              <span className="font-display text-2xl font-extrabold tracking-tight text-emerald-950">
                Green<span className="text-emerald-700">Grow</span>
              </span>
              <span className="mt-0.5 text-xs font-medium tracking-wide text-stone-500">
                Terrace Garden Marketplace
              </span>
            </div>
          </div>

          <div className="mb-6 text-center">
            <h1 className="font-display text-2xl font-extrabold text-stone-900 sm:text-3xl">
              {mode === 'login' && (otpSent ? 'Verify your email' : 'Welcome back')}
              {mode === 'register' && 'Complete your profile'}
            </h1>
            <p className="mt-1.5 text-sm text-stone-500">
              {mode === 'login' && (otpSent
                ? 'Enter the 6-digit verification code we sent to your inbox.'
                : 'Enter your email address to receive a one-time login code.')}
              {mode === 'register' && 'Just a few details so growers can deliver to you smoothly.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'login' && (
              <>
                <div>
                  <label htmlFor="auth-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-700">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail aria-hidden="true" className="absolute left-3.5 top-3.5 h-4 w-4 text-stone-400" />
                    <input
                      id="auth-email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (otpSent) {
                          setOtpSent(false);
                          setOtpDigits(['', '', '', '', '', '']);
                          setOtpError('');
                        }
                      }}
                      className="w-full rounded-xl border border-stone-200 bg-stone-50/80 py-3 pl-10 pr-4 text-sm outline-none transition-all focus:border-emerald-700 focus:bg-white focus:ring-2 focus:ring-emerald-700/20"
                    />
                  </div>
                </div>

                {otpSent && (
                  <div className="space-y-3.5 pt-1 animate-fade-in">
                    <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/80 px-3.5 py-2.5 text-xs text-emerald-950">
                      <span>OTP sent to <strong>{email}</strong></span>
                      <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-bold tracking-widest text-emerald-800 shadow-2xs">
                        {generatedOtp}
                      </span>
                    </div>

                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <label htmlFor="auth-otp-0" className="text-xs font-bold uppercase tracking-wider text-stone-700">
                          6-Digit OTP <span className="text-red-500">*</span>
                        </label>
                        <button
                          type="button"
                          disabled={resendTimer > 0}
                          onClick={sendOtpToEmail}
                          className="text-xs font-bold text-emerald-800 hover:underline disabled:cursor-not-allowed disabled:text-stone-400 disabled:no-underline"
                        >
                          {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
                        </button>
                      </div>

                      <div className="grid grid-cols-6 gap-2 sm:gap-2.5">
                        {otpDigits.map((digit, index) => (
                          <input
                            key={index}
                            id={`auth-otp-${index}`}
                            ref={(el) => {
                              otpRefs.current[index] = el;
                            }}
                            type="text"
                            inputMode="numeric"
                            maxLength={6}
                            aria-label={`OTP digit ${index + 1}`}
                            value={digit}
                            onChange={(event) => handleOtpChange(index, event.target.value)}
                            onKeyDown={(event) => handleOtpKeyDown(index, event)}
                            className="h-12 w-full rounded-xl border border-stone-200 bg-stone-50/80 text-center text-lg font-bold text-stone-900 outline-none transition-all focus:border-emerald-700 focus:bg-white focus:ring-2 focus:ring-emerald-700/20"
                          />
                        ))}
                      </div>
                      {otpError && <p className="mt-2 text-xs font-medium text-red-600">{otpError}</p>}
                    </div>
                  </div>
                )}
              </>
            )}

            {mode === 'register' && (
              <div className="space-y-4 animate-fade-in">
                <div>
                  <label htmlFor="auth-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-700">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User aria-hidden="true" className="absolute left-3.5 top-3.5 h-4 w-4 text-stone-400" />
                    <input
                      id="auth-name"
                      type="text"
                      autoComplete="name"
                      required
                      minLength={2}
                      placeholder="Your full name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className="w-full rounded-xl border border-stone-200 bg-stone-50/80 py-3 pl-10 pr-4 text-sm outline-none transition-all focus:border-emerald-700 focus:bg-white focus:ring-2 focus:ring-emerald-700/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="auth-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-700">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone aria-hidden="true" className="absolute left-3.5 top-3.5 h-4 w-4 text-stone-400" />
                    <input
                      id="auth-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      className="w-full rounded-xl border border-stone-200 bg-stone-50/80 py-3 pl-10 pr-4 text-sm outline-none transition-all focus:border-emerald-700 focus:bg-white focus:ring-2 focus:ring-emerald-700/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="auth-verified-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-700">
                    Verified Email
                  </label>
                  <div className="relative">
                    <Mail aria-hidden="true" className="absolute left-3.5 top-3.5 h-4 w-4 text-emerald-700" />
                    <input
                      id="auth-verified-email"
                      type="email"
                      readOnly
                      value={email}
                      className="w-full rounded-xl border border-emerald-200 bg-emerald-50/60 py-3 pl-10 pr-4 text-sm font-medium text-stone-700 outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-emerald-900 hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700/30 focus-visible:ring-offset-2"
            >
              <span>
                {mode === 'login' && (otpSent ? 'Verify & Continue' : 'Send OTP')}
                {mode === 'register' && 'Create Account'}
              </span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>

          <div className="mt-6 border-t border-stone-100 pt-4 text-center text-xs text-stone-500">
            Want to sell your harvest?{' '}
            <Link to="/seller-register" className="font-bold text-emerald-800 hover:underline">
              Become a Seller
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
