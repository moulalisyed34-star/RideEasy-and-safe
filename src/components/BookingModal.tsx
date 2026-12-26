import React, { useState, useEffect, useMemo } from 'react';
import { X, CheckCircle2, Calendar, MapPin, ShieldCheck } from 'lucide-react';
import { Booking, PublicUser, Vehicle } from '../types';
import { PICKUP_LOCATIONS } from '../data/vehicles';
import {
  addDaysISO,
  calculateRentalDays,
  formatCurrency,
  formatDateDisplay,
  generateBookingReference,
  getTodayISO,
  isValidEmail,
  isValidPhone,
} from '../utils/storage';
import { VehicleImage } from './VehicleImage';

interface BookingModalProps {
  vehicle: Vehicle | null;
  user: PublicUser | null;
  initialPickupDate?: string;
  initialReturnDate?: string;
  onClose: () => void;
  onConfirmBooking: (booking: Booking) => void;
  onViewBookings: () => void;
}

const DAILY_INSURANCE = 12;

export const BookingModal: React.FC<BookingModalProps> = ({
  vehicle,
  user,
  initialPickupDate,
  initialReturnDate,
  onClose,
  onConfirmBooking,
  onViewBookings,
}) => {
  const today = getTodayISO();
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [pickupLocation, setPickupLocation] = useState(PICKUP_LOCATIONS[0]);
  const [pickupDate, setPickupDate] = useState(initialPickupDate || today);
  const [returnDate, setReturnDate] = useState(
    initialReturnDate || addDaysISO(initialPickupDate || today, 2)
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<Booking | null>(null);

  useEffect(() => {
    if (!vehicle) return;
    setCustomerName(user?.name || '');
    setPhone(user?.phone || '');
    setEmail(user?.email || '');
    setPickupLocation(PICKUP_LOCATIONS[0]);
    const start = initialPickupDate && initialPickupDate >= today ? initialPickupDate : today;
    const end =
      initialReturnDate && initialReturnDate >= start
        ? initialReturnDate
        : addDaysISO(start, 2);
    setPickupDate(start);
    setReturnDate(end);
    setErrors({});
    setConfirmed(null);
  }, [vehicle, user, initialPickupDate, initialReturnDate, today]);

  useEffect(() => {
    if (!vehicle) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [vehicle, onClose]);

  const rentalDays = useMemo(
    () => calculateRentalDays(pickupDate, returnDate),
    [pickupDate, returnDate]
  );

  if (!vehicle) return null;

  const baseCost = vehicle.pricePerDay * Math.max(1, rentalDays);
  const insuranceCost = DAILY_INSURANCE * Math.max(1, rentalDays);
  const totalCost = baseCost + insuranceCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }
    if (!isValidPhone(phone)) {
      nextErrors.phone = 'Enter a valid phone number (7–15 digits).';
    }
    if (email.trim() && !isValidEmail(email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!pickupDate || pickupDate < today) {
      nextErrors.pickupDate = 'Pickup date cannot be in the past.';
    }
    if (!returnDate || returnDate < pickupDate) {
      nextErrors.returnDate = 'Return date must be on or after the pickup date.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const days = calculateRentalDays(pickupDate, returnDate);
    const newBooking: Booking = {
      id: `bk_${Date.now()}`,
      reference: generateBookingReference(),
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      vehicleType: vehicle.type,
      vehicleImage: vehicle.image,
      vehicleCategory: vehicle.category,
      customerName: customerName.trim(),
      customerPhone: phone.trim(),
      customerEmail: email.trim(),
      userEmail: user?.email || null,
      pickupLocation,
      pickupDate,
      returnDate,
      days,
      dailyRate: vehicle.pricePerDay,
      insuranceFee: DAILY_INSURANCE * days,
      totalPrice: vehicle.pricePerDay * days + DAILY_INSURANCE * days,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };

    onConfirmBooking(newBooking);
    setConfirmed(newBooking);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071226]/70 p-4 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-2xl border border-slate-200 my-auto max-h-[92vh] overflow-y-auto">
        {/* Header bar */}
        <div className="flex items-center justify-between bg-[#0b1b34] px-6 py-4 text-white sticky top-0 z-10">
          <div>
            <h2 id="booking-modal-title" className="font-display text-lg font-bold">
              {confirmed ? 'Reservation Confirmed' : `Book ${vehicle.name}`}
            </h2>
            <p className="text-xs text-slate-300">
              {confirmed
                ? `Reference ${confirmed.reference}`
                : `${vehicle.category} · ${vehicle.transmission} · ${formatCurrency(
                    vehicle.pricePerDay
                  )} / day`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-200 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {confirmed ? (
          <div className="p-6 sm:p-8">
            <div className="flex items-start gap-4 rounded-lg bg-[#f4f7fb] p-5 border border-slate-200">
              <CheckCircle2
                className="h-7 w-7 text-emerald-700 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-lg font-bold text-[#0b1b34]">
                  Your ride is reserved
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  We saved your booking under reference{' '}
                  <span className="font-semibold text-[#0b1b34] tabular-nums">
                    {confirmed.reference}
                  </span>
                  . Present this reference and your license at pickup.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-5 border-b border-slate-200 pb-6">
              <div className="w-full sm:w-40 aspect-[4/3] overflow-hidden rounded-lg bg-slate-100 shrink-0">
                <VehicleImage
                  src={confirmed.vehicleImage}
                  alt={confirmed.vehicleName}
                  type={confirmed.vehicleType}
                  className="h-full w-full"
                />
              </div>
              <dl className="grid flex-1 grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                <div>
                  <dt className="text-slate-500">Customer</dt>
                  <dd className="font-semibold text-[#0b1b34]">
                    {confirmed.customerName}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Phone</dt>
                  <dd className="font-semibold text-[#0b1b34] tabular-nums">
                    {confirmed.customerPhone}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Pickup Date</dt>
                  <dd className="font-semibold text-[#0b1b34]">
                    {formatDateDisplay(confirmed.pickupDate)}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Return Date</dt>
                  <dd className="font-semibold text-[#0b1b34]">
                    {formatDateDisplay(confirmed.returnDate)}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-slate-500">Pickup Hub</dt>
                  <dd className="font-semibold text-[#0b1b34]">
                    {confirmed.pickupLocation}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600">
                Total ({confirmed.days} {confirmed.days === 1 ? 'day' : 'days'})
              </span>
              <span className="font-display text-2xl font-bold text-[#0b1b34] tabular-nums">
                {formatCurrency(confirmed.totalPrice)}
              </span>
            </div>

            <div className="mt-7 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0b1b34] hover:bg-slate-50 cursor-pointer"
              >
                Continue Browsing
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewBookings();
                }}
                className="rounded-md bg-[#0b1b34] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1d4ed8] cursor-pointer"
              >
                View My Bookings
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8" noValidate>
            {/* Vehicle preview row */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pb-6 border-b border-slate-200">
              <div className="w-full sm:w-36 aspect-[4/3] overflow-hidden rounded-lg bg-slate-100 shrink-0">
                <VehicleImage
                  src={vehicle.image}
                  alt={vehicle.name}
                  type={vehicle.type}
                  className="h-full w-full"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-slate-500">
                  {vehicle.brand} · {vehicle.category} · {vehicle.year}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-[#0b1b34]">
                  {vehicle.name}
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  {vehicle.features.slice(0, 3).join(' · ')}
                </p>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <p className="font-display text-xl font-bold text-[#0b1b34] tabular-nums">
                  {formatCurrency(vehicle.pricePerDay)}
                </p>
                <p className="text-xs text-slate-500">per day</p>
              </div>
            </div>

            {/* Form fields */}
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="booking-name"
                  className="block text-sm font-semibold text-[#0b1b34]"
                >
                  Customer Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    setErrors((prev) => ({ ...prev, customerName: '' }));
                  }}
                  placeholder="Jordan Patel"
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0b1b34] placeholder:text-slate-400 focus:border-[#1d4ed8]"
                  required
                />
                {errors.customerName && (
                  <p className="mt-1 text-xs font-medium text-rose-700">
                    {errors.customerName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-sm font-semibold text-[#0b1b34]"
                >
                  Phone Number
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setErrors((prev) => ({ ...prev, phone: '' }));
                  }}
                  placeholder="+1 555 234 5678"
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0b1b34] placeholder:text-slate-400 focus:border-[#1d4ed8]"
                  required
                />
                {errors.phone && (
                  <p className="mt-1 text-xs font-medium text-rose-700">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-email"
                  className="block text-sm font-semibold text-[#0b1b34]"
                >
                  Email <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <input
                  id="booking-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((prev) => ({ ...prev, email: '' }));
                  }}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0b1b34] placeholder:text-slate-400 focus:border-[#1d4ed8]"
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-rose-700">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-pickup"
                  className="flex items-center gap-1.5 text-sm font-semibold text-[#0b1b34]"
                >
                  <Calendar className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  Pickup Date
                </label>
                <input
                  id="booking-pickup"
                  type="date"
                  min={today}
                  value={pickupDate}
                  onChange={(e) => {
                    const nextPickup = e.target.value;
                    setPickupDate(nextPickup);
                    if (nextPickup && returnDate < nextPickup) {
                      setReturnDate(addDaysISO(nextPickup, 1));
                    }
                    setErrors((prev) => ({ ...prev, pickupDate: '', returnDate: '' }));
                  }}
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0b1b34] tabular-nums focus:border-[#1d4ed8]"
                  required
                />
                {errors.pickupDate && (
                  <p className="mt-1 text-xs font-medium text-rose-700">
                    {errors.pickupDate}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-return"
                  className="flex items-center gap-1.5 text-sm font-semibold text-[#0b1b34]"
                >
                  <Calendar className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  Return Date
                </label>
                <input
                  id="booking-return"
                  type="date"
                  min={pickupDate || today}
                  value={returnDate}
                  onChange={(e) => {
                    setReturnDate(e.target.value);
                    setErrors((prev) => ({ ...prev, returnDate: '' }));
                  }}
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0b1b34] tabular-nums focus:border-[#1d4ed8]"
                  required
                />
                {errors.returnDate && (
                  <p className="mt-1 text-xs font-medium text-rose-700">
                    {errors.returnDate}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="booking-location"
                  className="flex items-center gap-1.5 text-sm font-semibold text-[#0b1b34]"
                >
                  <MapPin className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  Pickup Hub
                </label>
                <select
                  id="booking-location"
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0b1b34] focus:border-[#1d4ed8]"
                >
                  {PICKUP_LOCATIONS.map((hub) => (
                    <option key={hub} value={hub}>
                      {hub}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Price summary */}
            <div className="mt-6 rounded-lg bg-[#f4f7fb] p-4 sm:p-5 border border-slate-200">
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between text-slate-600">
                  <span>
                    {formatCurrency(vehicle.pricePerDay)} × {Math.max(1, rentalDays)}{' '}
                    {Math.max(1, rentalDays) === 1 ? 'day' : 'days'}
                  </span>
                  <span className="font-medium text-[#0b1b34] tabular-nums">
                    {formatCurrency(baseCost)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-slate-500" aria-hidden="true" />
                    Standard protection ({formatCurrency(DAILY_INSURANCE)}/day)
                  </span>
                  <span className="font-medium text-[#0b1b34] tabular-nums">
                    {formatCurrency(insuranceCost)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-200 pt-3 mt-3">
                  <span className="font-semibold text-[#0b1b34]">Estimated Total</span>
                  <span className="font-display text-2xl font-bold text-[#0b1b34] tabular-nums">
                    {formatCurrency(totalCost)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0b1b34] hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-md bg-[#0b1b34] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1d4ed8] cursor-pointer"
              >
                Confirm Booking
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
