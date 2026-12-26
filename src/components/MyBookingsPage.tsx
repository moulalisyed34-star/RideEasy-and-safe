import React, { useState, useMemo } from 'react';
import { CheckCircle2, XCircle, CalendarDays, MapPin, Phone } from 'lucide-react';
import { Booking, PageId, PublicUser, Vehicle } from '../types';
import { VEHICLES } from '../data/vehicles';
import { formatCurrency, formatDateDisplay } from '../utils/storage';
import { VehicleImage } from './VehicleImage';

interface MyBookingsPageProps {
  bookings: Booking[];
  user: PublicUser | null;
  onCancelBooking: (bookingId: string) => void;
  onRebook: (vehicle: Vehicle) => void;
  onNavigate: (page: PageId) => void;
}

type StatusFilter = 'all' | 'Confirmed' | 'Cancelled';

export const MyBookingsPage: React.FC<MyBookingsPageProps> = ({
  bookings,
  user,
  onCancelBooking,
  onRebook,
  onNavigate,
}) => {
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);

  const visibleBookings = useMemo(() => {
    const owned = user
      ? bookings.filter((b) => b.userEmail === user.email || b.userEmail === null)
      : bookings;

    if (filter === 'all') return owned;
    return owned.filter((b) => b.status === filter);
  }, [bookings, user, filter]);

  const counts = useMemo(() => {
    const owned = user
      ? bookings.filter((b) => b.userEmail === user.email || b.userEmail === null)
      : bookings;
    return {
      all: owned.length,
      Confirmed: owned.filter((b) => b.status === 'Confirmed').length,
      Cancelled: owned.filter((b) => b.status === 'Cancelled').length,
    };
  }, [bookings, user]);

  return (
    <div className="bg-[#f4f7fb] min-h-[75vh]">
      <section className="bg-[#0b1b34] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              My Bookings
            </h1>
            <p className="mt-3 max-w-2xl text-base text-slate-300">
              {user
                ? `Review reservations saved for ${user.name}.`
                : 'View and manage your car and bike reservations saved in this browser.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('fleet')}
            className="inline-flex items-center justify-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#0b1b34] hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            New Booking
          </button>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Status Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter bookings by status"
            className="inline-flex items-center rounded-lg bg-white p-1 border border-slate-200"
          >
            {(['all', 'Confirmed', 'Cancelled'] as StatusFilter[]).map((tab) => {
              const label =
                tab === 'all'
                  ? `All (${counts.all})`
                  : `${tab} (${counts[tab]})`;
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`rounded-md px-4 py-2 text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors tabular-nums ${
                    active
                      ? 'bg-[#0b1b34] text-white'
                      : 'text-slate-600 hover:text-[#0b1b34]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bookings List */}
        {visibleBookings.length === 0 ? (
          <div className="mt-8 rounded-xl bg-white border border-slate-200 px-6 py-16 text-center">
            <h2 className="font-display text-xl font-bold text-[#0b1b34]">
              {counts.all === 0
                ? 'No bookings yet'
                : `No ${filter.toLowerCase()} bookings`}
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
              {counts.all === 0
                ? 'Choose a car or bike from our fleet to schedule your first trip with RideEasy.'
                : 'Switch filter tabs to view your other reservations.'}
            </p>
            <button
              type="button"
              onClick={() => (counts.all === 0 ? onNavigate('fleet') : setFilter('all'))}
              className="mt-6 inline-flex items-center justify-center rounded-md bg-[#0b1b34] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1d4ed8] cursor-pointer"
            >
              {counts.all === 0 ? 'Browse Vehicles' : 'Show All Bookings'}
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-5">
            {visibleBookings.map((booking) => {
              const matchedVehicle = VEHICLES.find((v) => v.id === booking.vehicleId);
              const isConfirmed = booking.status === 'Confirmed';

              return (
                <article
                  key={booking.id}
                  className="overflow-hidden rounded-xl bg-white border border-slate-200 shadow-xs"
                >
                  <div className="flex flex-col lg:flex-row">
                    {/* Vehicle image */}
                    <div className="w-full lg:w-64 aspect-[4/3] lg:aspect-auto shrink-0 bg-slate-100">
                      <VehicleImage
                        src={booking.vehicleImage}
                        alt={booking.vehicleName}
                        type={booking.vehicleType}
                        className="h-full w-full"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 p-6 flex flex-col justify-between gap-6">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                            <span className="tabular-nums font-semibold text-[#0b1b34]">
                              {booking.reference}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{booking.vehicleCategory}</span>
                            <span aria-hidden="true">·</span>
                            <span
                              className={`inline-flex items-center gap-1 font-semibold ${
                                isConfirmed ? 'text-emerald-700' : 'text-rose-700'
                              }`}
                            >
                              {isConfirmed ? (
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                              {booking.status}
                            </span>
                          </div>

                          <h2 className="mt-1.5 font-display text-xl font-bold text-[#0b1b34]">
                            {booking.vehicleName}
                          </h2>
                        </div>

                        <div className="text-left sm:text-right shrink-0">
                          <p className="font-display text-2xl font-bold text-[#0b1b34] tabular-nums">
                            {formatCurrency(booking.totalPrice)}
                          </p>
                          <p className="text-xs text-slate-500 tabular-nums">
                            {booking.days} {booking.days === 1 ? 'day' : 'days'} ×{' '}
                            {formatCurrency(booking.dailyRate)} + protection
                          </p>
                        </div>
                      </div>

                      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3 text-sm pt-4 border-t border-slate-100">
                        <div className="flex items-start gap-2">
                          <CalendarDays
                            className="h-4 w-4 text-slate-400 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <div>
                            <dt className="text-xs text-slate-500">Rental Period</dt>
                            <dd className="font-medium text-[#0b1b34]">
                              {formatDateDisplay(booking.pickupDate)} —{' '}
                              {formatDateDisplay(booking.returnDate)}
                            </dd>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <MapPin
                            className="h-4 w-4 text-slate-400 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <div>
                            <dt className="text-xs text-slate-500">Pickup Hub</dt>
                            <dd className="font-medium text-[#0b1b34]">
                              {booking.pickupLocation}
                            </dd>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <Phone
                            className="h-4 w-4 text-slate-400 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <div>
                            <dt className="text-xs text-slate-500">Customer</dt>
                            <dd className="font-medium text-[#0b1b34]">
                              {booking.customerName} ·{' '}
                              <span className="tabular-nums">{booking.customerPhone}</span>
                            </dd>
                          </div>
                        </div>
                      </dl>

                      {/* Actions */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                        {confirmCancelId === booking.id ? (
                          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                            <span className="text-sm font-medium text-rose-800">
                              Cancel this reservation?
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                onCancelBooking(booking.id);
                                setConfirmCancelId(null);
                              }}
                              className="rounded-md bg-rose-700 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-800 cursor-pointer"
                            >
                              Confirm Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmCancelId(null)}
                              className="rounded-md border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                            >
                              Keep Booking
                            </button>
                          </div>
                        ) : (
                          <div className="flex flex-wrap items-center gap-3">
                            {matchedVehicle && (
                              <button
                                type="button"
                                onClick={() => onRebook(matchedVehicle)}
                                className="rounded-md bg-[#0b1b34] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1d4ed8] cursor-pointer"
                              >
                                Book Again
                              </button>
                            )}
                            {isConfirmed && (
                              <button
                                type="button"
                                onClick={() => setConfirmCancelId(booking.id)}
                                className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-50 hover:border-rose-200 cursor-pointer"
                              >
                                Cancel Booking
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
