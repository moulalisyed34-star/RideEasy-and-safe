/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Booking, FleetFilters, PageId, PublicUser, Vehicle } from './types';
import { MAX_VEHICLE_PRICE } from './data/vehicles';
import {
  addDaysISO,
  getCurrentUser,
  getTodayISO,
  loadBookings,
  logoutAccount,
  saveBooking,
  updateBookingStatus,
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { FleetPage } from './components/FleetPage';
import { AuthPage } from './components/AuthPage';
import { MyBookingsPage } from './components/MyBookingsPage';
import { ContactPage } from './components/ContactPage';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';

const VALID_PAGES: PageId[] = [
  'home',
  'fleet',
  'cars',
  'bikes',
  'bookings',
  'contact',
  'login',
  'register',
];

function getInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function createDefaultFilters(): FleetFilters {
  const today = getTodayISO();
  return {
    query: '',
    type: 'all',
    category: 'all',
    transmission: 'all',
    maxPrice: MAX_VEHICLE_PRICE,
    sortBy: 'featured',
    pickupDate: today,
    returnDate: addDaysISO(today, 2),
  };
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [user, setUser] = useState<PublicUser | null>(() => getCurrentUser());
  const [bookings, setBookings] = useState<Booking[]>(() => loadBookings());
  const [filters, setFilters] = useState<FleetFilters>(() => createDefaultFilters());
  const [bookingTarget, setBookingTarget] = useState<{
    vehicle: Vehicle;
    pickupDate?: string;
    returnDate?: string;
  } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getInitialPage());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSearchSubmit = useCallback(
    (partial: Partial<FleetFilters>, targetPage: PageId) => {
      setFilters((prev) => ({
        ...prev,
        ...partial,
        category: 'all',
      }));
      navigate(targetPage);
    },
    [navigate]
  );

  const handleUpdateFilters = useCallback((next: Partial<FleetFilters>) => {
    setFilters((prev) => ({ ...prev, ...next }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilters(createDefaultFilters());
  }, []);

  const handleOpenBooking = useCallback(
    (vehicle: Vehicle, pickupDate?: string, returnDate?: string) => {
      setBookingTarget({ vehicle, pickupDate, returnDate });
    },
    []
  );

  const handleConfirmBooking = useCallback((booking: Booking) => {
    const updated = saveBooking(booking);
    setBookings(updated);
    setNotice(`Booking ${booking.reference} confirmed.`);
  }, []);

  const handleCancelBooking = useCallback((bookingId: string) => {
    const updated = updateBookingStatus(bookingId, 'Cancelled');
    setBookings(updated);
    setNotice('Reservation cancelled.');
  }, []);

  const handleAuthSuccess = useCallback(
    (loggedInUser: PublicUser) => {
      setUser(loggedInUser);
      setNotice(`Signed in as ${loggedInUser.name}.`);
      navigate('bookings');
    },
    [navigate]
  );

  const handleLogout = useCallback(() => {
    logoutAccount();
    setUser(null);
    setNotice('You have been signed out.');
    if (currentPage === 'bookings') {
      navigate('home');
    }
  }, [currentPage, navigate]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b34]">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        user={user}
        onLogout={handleLogout}
      />

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-lg bg-[#0b1b34] px-5 py-3 text-sm font-medium text-white shadow-xl border border-white/15"
        >
          {notice}
        </div>
      )}

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onBookVehicle={handleOpenBooking}
            onSearchSubmit={handleSearchSubmit}
          />
        )}

        {(currentPage === 'fleet' ||
          currentPage === 'cars' ||
          currentPage === 'bikes') && (
          <FleetPage
            mode={currentPage}
            filters={filters}
            onChangeFilters={handleUpdateFilters}
            onResetFilters={handleResetFilters}
            onBookVehicle={handleOpenBooking}
            onNavigate={navigate}
          />
        )}

        {(currentPage === 'login' || currentPage === 'register') && (
          <AuthPage
            mode={currentPage}
            onSwitchMode={navigate}
            onAuthSuccess={handleAuthSuccess}
          />
        )}

        {currentPage === 'bookings' && (
          <MyBookingsPage
            bookings={bookings}
            user={user}
            onCancelBooking={handleCancelBooking}
            onRebook={(vehicle) => handleOpenBooking(vehicle)}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />

      <BookingModal
        vehicle={bookingTarget?.vehicle || null}
        user={user}
        initialPickupDate={bookingTarget?.pickupDate}
        initialReturnDate={bookingTarget?.returnDate}
        onClose={() => setBookingTarget(null)}
        onConfirmBooking={handleConfirmBooking}
        onViewBookings={() => navigate('bookings')}
      />
    </div>
  );
}
