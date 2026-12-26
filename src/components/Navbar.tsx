import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, LogOut, CalendarCheck } from 'lucide-react';
import { PageId, PublicUser } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  user: PublicUser | null;
  onLogout: () => void;
}

const NAV_LINKS: Array<{ label: string; page: PageId }> = [
  { label: 'Home', page: 'home' },
  { label: 'Cars', page: 'cars' },
  { label: 'Bikes', page: 'bikes' },
  { label: 'My Bookings', page: 'bookings' },
  { label: 'Contact', page: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  user,
  onLogout,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setAccountOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleLinkClick = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    setAccountOpen(false);
  };

  const isActive = (page: PageId) => {
    if (page === 'cars' && currentPage === 'fleet') return false;
    return currentPage === page;
  };

  const firstName = user ? user.name.trim().split(/\s+/)[0] : '';

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0b1b34] text-white border-b border-white/10">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer transition-opacity hover:opacity-90"
        >
          RideEasy
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.page);
            return (
              <button
                key={link.page}
                type="button"
                onClick={() => handleLinkClick(link.page)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                  active ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-white transition-transform duration-150 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0" ref={menuRef}>
          {user ? (
            <div className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setAccountOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-[#0b1b34] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-slate-100"
                aria-expanded={accountOpen}
                aria-haspopup="menu"
              >
                <span className="max-w-[120px] truncate">{firstName}</span>
                <ChevronDown className="h-4 w-4 text-slate-600" aria-hidden="true" />
              </button>

              {accountOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 rounded-lg bg-white text-[#0b1b34] shadow-xl border border-slate-200 py-2"
                >
                  <div className="px-4 py-2.5 border-b border-slate-100">
                    <p className="text-sm font-semibold truncate">{user.name}</p>
                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleLinkClick('bookings')}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <CalendarCheck className="h-4 w-4 text-slate-500" aria-hidden="true" />
                    My Bookings
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setAccountOpen(false);
                      onLogout();
                    }}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-rose-700 hover:bg-rose-50 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => handleLinkClick('login')}
              className="hidden md:inline-flex items-center justify-center rounded-md bg-white px-5 py-2 text-sm font-semibold text-[#0b1b34] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-slate-100"
            >
              Sign In
            </button>
          )}

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-md p-2 text-white hover:bg-white/10 min-h-[44px] min-w-[44px] cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#0f2342] border-t border-white/10 px-4 pt-2 pb-5 space-y-1"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.page);
            return (
              <button
                key={link.page}
                type="button"
                onClick={() => handleLinkClick(link.page)}
                className={`flex w-full items-center rounded-md px-3 py-3 text-base font-medium cursor-pointer transition-colors ${
                  active
                    ? 'bg-white/10 text-white'
                    : 'text-slate-200 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            );
          })}

          <div className="pt-3 mt-2 border-t border-white/10">
            {user ? (
              <div className="space-y-2">
                <div className="px-3 py-1">
                  <p className="text-sm font-semibold text-white">{user.name}</p>
                  <p className="text-xs text-slate-300">{user.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onLogout();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-md border border-white/25 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleLinkClick('login')}
                  className="rounded-md bg-white px-4 py-3 text-sm font-semibold text-[#0b1b34] text-center cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('register')}
                  className="rounded-md border border-white/30 px-4 py-3 text-sm font-semibold text-white text-center cursor-pointer"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};
