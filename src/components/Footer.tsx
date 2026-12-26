import React from 'react';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0b1b34] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-2xl font-bold tracking-tight text-white cursor-pointer"
            >
              RideEasy
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Dependable car and motorcycle rentals with transparent daily pricing,
              maintained vehicles, and straightforward pickup across four city hubs.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('cars')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Cars
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('bikes')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Bikes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('bookings')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  My Bookings
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white">Support</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>240 Harbor Blvd, Downtown District</li>
              <li>+1 (555) 290-4812</li>
              <li>support@rideeasy.example</li>
              <li>Open daily, 7:00 AM – 10:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 RideEasy Rentals. All rights reserved.</p>
          <p>Bookings and accounts are saved locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
};
