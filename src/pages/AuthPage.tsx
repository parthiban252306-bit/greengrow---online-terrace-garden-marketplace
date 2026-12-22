import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Sprout, Lock, Mail, User, Phone, MapPin, Store, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';

export const AuthPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialMode = (searchParams.get('mode') as 'login' | 'register' | 'forgot') || 'login';
  const initialRole = (searchParams.get('role') as UserRole) || 'customer';

  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>(initialMode);
  const [role, setRoleState] = useState<UserRole>(initialRole);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Madurai');
  const [forgotSent, setForgotSent] = useState(false);

  const { login, setRole } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'forgot') {
      setForgotSent(true);
      return;
    }

    login(role, name || (role === 'seller' ? 'Priya Sundaresan' : 'Sathish Kumar'), email);
    if (role === 'seller') {
      navigate('/seller-dashboard');
    } else if (role === 'admin') {
      navigate('/admin-dashboard');
    } else {
      navigate('/');
    }
  };

  const handleQuickDemoLogin = (targetRole: UserRole) => {
    if (targetRole === 'customer') {
      login('customer', 'Sathish Kumar', 'sathish050405@gmail.com');
      navigate('/');
    } else if (targetRole === 'seller') {
      login('seller', 'Sundaresan & Priya M.', 'priya.sundar@greengrow.test');
      navigate('/seller-dashboard');
    } else {
      login('admin', 'Marketplace Admin', 'admin@greengrow.org');
      navigate('/admin-dashboard');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 space-y-6">
      
      {/* Brand Header */}
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-emerald-800 text-white flex items-center justify-center mx-auto shadow-md">
          <Sprout className="w-7 h-7" />
        </div>
        <h1 className="text-2xl font-extrabold text-stone-900 font-display">
          {mode === 'login' && 'Sign in to GreenGrow'}
          {mode === 'register' && 'Create Your Account'}
          {mode === 'forgot' && 'Reset Your Password'}
        </h1>
        <p className="text-xs text-stone-500">
          Grow at Home. Sell Online. Buy Fresh.
        </p>
      </div>

      {/* Role Selector */}
      {mode !== 'forgot' && (
        <div className="p-1 bg-stone-200/60 rounded-xl flex gap-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setRoleState('customer')}
            className={`flex-1 py-2 rounded-lg transition-all ${
              role === 'customer'
                ? 'bg-white text-stone-900 shadow-2xs font-bold'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            I am a Customer
          </button>
          <button
            type="button"
            onClick={() => setRoleState('seller')}
            className={`flex-1 py-2 rounded-lg transition-all ${
              role === 'seller'
                ? 'bg-white text-emerald-950 shadow-2xs font-bold'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            I am a Terrace Grower
          </button>
        </div>
      )}

      {/* Form Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-5">
        
        {forgotSent ? (
          <div className="text-center py-6 space-y-3">
            <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
            <h3 className="text-base font-bold text-stone-900 font-display">
              Password Reset Link Sent
            </h3>
            <p className="text-xs text-stone-600">
              We've dispatched password reset instructions to <strong>{email || 'your email'}</strong>. (Demo mode)
            </p>
            <button
              onClick={() => {
                setForgotSent(false);
                setMode('login');
              }}
              className="text-xs font-bold text-emerald-800 underline"
            >
              Back to Sign In
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            
            {mode === 'register' && (
              <>
                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sathish Kumar"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                    />
                    <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Phone Number
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      placeholder="+91 98401 23456"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                    />
                    <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
              </div>
            </div>

            {mode !== 'forgot' && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold text-stone-700 uppercase tracking-wider">
                    Password <span className="text-red-500">*</span>
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => setMode('forgot')}
                      className="text-[11px] text-emerald-800 hover:underline"
                    >
                      Forgot?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                  <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl transition-all shadow-2xs mt-2"
            >
              {mode === 'login' && 'Sign In'}
              {mode === 'register' && `Register as ${role === 'seller' ? 'Grower' : 'Customer'}`}
              {mode === 'forgot' && 'Send Reset Instructions'}
            </button>
          </form>
        )}

        {/* Toggle Mode */}
        <div className="pt-2 border-t border-stone-100 text-center text-xs text-stone-500">
          {mode === 'login' ? (
            <p>
              Don't have an account?{' '}
              <button
                onClick={() => setMode('register')}
                className="font-bold text-emerald-800 hover:underline"
              >
                Sign up free
              </button>
            </p>
          ) : (
            <p>
              Already registered?{' '}
              <button
                onClick={() => setMode('login')}
                className="font-bold text-emerald-800 hover:underline"
              >
                Sign in here
              </button>
            </p>
          )}
        </div>

        {/* Quick Demo Logins for immediate testing */}
        <div className="pt-3 border-t border-stone-100 space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block text-center">
            Instant 1-Click Demo Logins:
          </span>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('customer')}
              className="py-1.5 px-2 bg-stone-50 hover:bg-emerald-50 text-stone-800 hover:text-emerald-900 border border-stone-200 rounded-lg text-[11px] font-semibold"
            >
              Customer
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('seller')}
              className="py-1.5 px-2 bg-stone-50 hover:bg-emerald-50 text-stone-800 hover:text-emerald-900 border border-stone-200 rounded-lg text-[11px] font-semibold"
            >
              Seller
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('admin')}
              className="py-1.5 px-2 bg-stone-50 hover:bg-emerald-50 text-stone-800 hover:text-emerald-900 border border-stone-200 rounded-lg text-[11px] font-semibold"
            >
              Admin
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
