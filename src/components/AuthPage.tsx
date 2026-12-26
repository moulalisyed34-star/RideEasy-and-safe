import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { HERO_IMAGE } from '../data/vehicles';
import { PageId, PublicUser } from '../types';
import {
  isValidEmail,
  isValidPhone,
  loginAccount,
  registerAccount,
} from '../utils/storage';

interface AuthPageProps {
  mode: 'login' | 'register';
  onSwitchMode: (page: PageId) => void;
  onAuthSuccess: (user: PublicUser) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({
  mode,
  onSwitchMode,
  onAuthSuccess,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const isLogin = mode === 'login';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (isLogin) {
      const result = loginAccount(email, password);
      if (result.ok === false) {
        setError(result.error);
        return;
      }
      onAuthSuccess(result.user);
      return;
    }

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!isValidPhone(phone)) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const result = registerAccount({ name, email, phone, password });
    if (result.ok === false) {
      setError(result.error);
      return;
    }
    onAuthSuccess(result.user);
  };

  return (
    <section className="min-h-[calc(100vh-4rem)] bg-[#f4f7fb] py-12 px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-xl bg-white shadow-xl border border-slate-200 grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Navy Panel */}
        <div className="relative lg:col-span-5 bg-[#0b1b34] text-white p-8 sm:p-10 flex flex-col justify-between overflow-hidden min-h-[260px]">
          <img
            src={HERO_IMAGE}
            alt="RideEasy fleet showcase"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#071226] via-[#0b1b34]/80 to-[#0b1b34]/65"
          />

          <div className="relative z-10">
            <p className="font-display text-2xl font-bold tracking-tight">RideEasy</p>
            <h1 className="mt-8 font-display text-3xl font-bold leading-tight text-balance">
              {isLogin
                ? 'Welcome back to your next journey.'
                : 'Create your RideEasy account.'}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-200">
              {isLogin
                ? 'Sign in to access your upcoming reservations, speed up checkout, and manage rental dates.'
                : 'Register once for faster booking forms, saved contact details, and easy booking tracking.'}
            </p>
          </div>

          <div className="relative z-10 mt-10 pt-6 border-t border-white/15 text-xs text-slate-300">
            Accounts are saved locally in your browser for this frontend preview.
          </div>
        </div>

        {/* Right White Form */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <h2 className="font-display text-2xl font-bold text-[#0b1b34]">
              {isLogin ? 'Sign In' : 'Create Account'}
            </h2>
            <button
              type="button"
              onClick={() => {
                setError('');
                onSwitchMode(isLogin ? 'register' : 'login');
              }}
              className="text-sm font-semibold text-[#1d4ed8] hover:underline cursor-pointer whitespace-nowrap"
            >
              {isLogin ? 'Need an account?' : 'Already registered?'}
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-6 rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            {!isLogin && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="block text-sm font-semibold text-[#0b1b34]"
                >
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  autoComplete="name"
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0b1b34] placeholder:text-slate-400 focus:border-[#1d4ed8]"
                  required
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-sm font-semibold text-[#0b1b34]"
              >
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0b1b34] placeholder:text-slate-400 focus:border-[#1d4ed8]"
                required
              />
            </div>

            {!isLogin && (
              <div>
                <label
                  htmlFor="auth-phone"
                  className="block text-sm font-semibold text-[#0b1b34]"
                >
                  Phone Number
                </label>
                <input
                  id="auth-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 555 234 5678"
                  autoComplete="tel"
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0b1b34] placeholder:text-slate-400 focus:border-[#1d4ed8]"
                  required
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-password"
                className="block text-sm font-semibold text-[#0b1b34]"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  autoComplete={isLogin ? 'current-password' : 'new-password'}
                  className="w-full rounded-md border border-slate-300 bg-white pl-3.5 pr-11 py-2.5 text-sm text-[#0b1b34] placeholder:text-slate-400 focus:border-[#1d4ed8]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-[#0b1b34] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div>
                <label
                  htmlFor="auth-confirm-password"
                  className="block text-sm font-semibold text-[#0b1b34]"
                >
                  Confirm Password
                </label>
                <input
                  id="auth-confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  autoComplete="new-password"
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0b1b34] placeholder:text-slate-400 focus:border-[#1d4ed8]"
                  required
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-md bg-[#0b1b34] px-6 py-3 text-sm font-semibold text-white cursor-pointer transition-colors hover:bg-[#1d4ed8] min-h-[46px]"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            {isLogin ? "Don't have an account yet? " : 'Already have an account? '}
            <button
              type="button"
              onClick={() => {
                setError('');
                onSwitchMode(isLogin ? 'register' : 'login');
              }}
              className="font-semibold text-[#0b1b34] underline underline-offset-2 hover:text-[#1d4ed8] cursor-pointer"
            >
              {isLogin ? 'Register here' : 'Sign in here'}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
};
