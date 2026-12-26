import React, { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { HERO_IMAGE, VEHICLES } from '../data/vehicles';
import { FleetFilters, PageId, Vehicle } from '../types';
import { addDaysISO, getTodayISO } from '../utils/storage';
import { VehicleCard } from './VehicleCard';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onBookVehicle: (vehicle: Vehicle, pickupDate?: string, returnDate?: string) => void;
  onSearchSubmit: (partial: Partial<FleetFilters>, targetPage: PageId) => void;
}

const SERVICE_HIGHLIGHTS = [
  {
    title: 'Fully Insured',
    detail: 'Every rental includes standard third-party and theft protection.',
  },
  {
    title: 'Four City Hubs',
    detail: 'Pick up and return at Downtown, Airport, Westside, or Marina.',
  },
  {
    title: 'Flexible Changes',
    detail: 'Cancel or reschedule eligible bookings from My Bookings anytime.',
  },
  {
    title: 'Daily Maintenance',
    detail: 'Multi-point safety inspection completed before every handover.',
  },
];

const STEPS = [
  {
    index: '01.',
    title: 'Choose Your Vehicle',
    description:
      'Browse maintained sedans, family SUVs, electric hatchbacks, sport bikes, and touring cruisers with clear daily pricing.',
  },
  {
    index: '02.',
    title: 'Reserve Your Dates',
    description:
      'Pick your dates, preferred city hub, and confirm your booking in under a minute with instant price calculation.',
  },
  {
    index: '03.',
    title: 'Pick Up and Ride',
    description:
      'Show your booking reference and valid driver license at the hub. Keys and helmets are ready when you arrive.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onBookVehicle,
  onSearchSubmit,
}) => {
  const today = getTodayISO();
  const [searchQuery, setSearchQuery] = useState('');
  const [vehicleType, setVehicleType] = useState<'all' | 'car' | 'bike'>('all');
  const [pickupDate, setPickupDate] = useState(today);
  const [returnDate, setReturnDate] = useState(addDaysISO(today, 2));

  const cars = VEHICLES.filter((v) => v.type === 'car');
  const bikes = VEHICLES.filter((v) => v.type === 'bike');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const target: PageId =
      vehicleType === 'car' ? 'cars' : vehicleType === 'bike' ? 'bikes' : 'fleet';
    onSearchSubmit(
      {
        query: searchQuery.trim(),
        type: vehicleType,
        pickupDate,
        returnDate: returnDate >= pickupDate ? returnDate : pickupDate,
      },
      target
    );
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0b1b34] text-white">
        <img
          src={HERO_IMAGE}
          alt="RideEasy navy luxury sedan and touring motorcycle parked outside a modern pavilion at dusk"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-right"
        />
        {/* Left-weighted measured scrim for high legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071226]/95 via-[#0b1b34]/80 to-[#0b1b34]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#071226]/85 via-transparent to-[#071226]/25"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 sm:pt-28 sm:pb-20 lg:px-8 lg:pt-32 lg:pb-24">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-slate-300">
                RideEasy Car &amp; Bike Rentals
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold leading-[1.1] tracking-tight text-white text-balance sm:text-5xl lg:text-[3.65rem]">
                Ready when you are. Cars and bikes built for every route.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Rent reliable sedans, spacious SUVs, electric compacts, and touring
                motorcycles with transparent daily rates and straightforward pickup.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('fleet')}
                  className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-[#0b1b34] cursor-pointer transition-colors hover:bg-slate-100 min-h-[46px]"
                >
                  Explore Fleet
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('bookings')}
                  className="inline-flex items-center text-sm font-semibold text-white underline underline-offset-4 decoration-white/50 hover:decoration-white cursor-pointer py-2"
                >
                  Manage My Bookings
                </button>
              </div>
            </div>

            {/* Inline Quick Search Form */}
            <form
              onSubmit={handleHeroSearch}
              className="mt-12 rounded-xl bg-white p-4 sm:p-5 text-[#0b1b34] shadow-2xl border border-slate-200/80"
              aria-label="Search available vehicles"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
                <div className="md:col-span-4">
                  <label
                    htmlFor="hero-search-query"
                    className="block text-xs font-semibold text-slate-600 mb-1.5"
                  >
                    Vehicle or category
                  </label>
                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="hero-search-query"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Sedan, SUV, cruiser, electric..."
                      className="w-full rounded-md border border-slate-300 bg-white pl-9 pr-3 py-2.5 text-sm text-[#0b1b34] placeholder:text-slate-400 focus:border-[#1d4ed8]"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="hero-search-type"
                    className="block text-xs font-semibold text-slate-600 mb-1.5"
                  >
                    Type
                  </label>
                  <select
                    id="hero-search-type"
                    value={vehicleType}
                    onChange={(e) =>
                      setVehicleType(e.target.value as 'all' | 'car' | 'bike')
                    }
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0b1b34] focus:border-[#1d4ed8]"
                  >
                    <option value="all">All Vehicles</option>
                    <option value="car">Cars Only</option>
                    <option value="bike">Bikes Only</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="hero-pickup-date"
                    className="block text-xs font-semibold text-slate-600 mb-1.5"
                  >
                    Pickup Date
                  </label>
                  <input
                    id="hero-pickup-date"
                    type="date"
                    min={today}
                    value={pickupDate}
                    onChange={(e) => {
                      const next = e.target.value;
                      setPickupDate(next);
                      if (next && returnDate < next) {
                        setReturnDate(addDaysISO(next, 1));
                      }
                    }}
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0b1b34] tabular-nums focus:border-[#1d4ed8]"
                  />
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="hero-return-date"
                    className="block text-xs font-semibold text-slate-600 mb-1.5"
                  >
                    Return Date
                  </label>
                  <input
                    id="hero-return-date"
                    type="date"
                    min={pickupDate || today}
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0b1b34] tabular-nums focus:border-[#1d4ed8]"
                  />
                </div>

                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0b1b34] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer transition-colors hover:bg-[#1d4ed8] min-h-[42px] whitespace-nowrap"
                  >
                    Search Rides
                  </button>
                </div>
              </div>
            </form>
        </div>
      </section>

      {/* 4-Column Service Highlights Strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_HIGHLIGHTS.map((item) => (
              <div key={item.title} className="space-y-1.5">
                <h2 className="font-display text-base font-bold text-[#0b1b34]">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="bg-[#f4f7fb] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#0b1b34]">
                Featured Cars
              </h2>
              <p className="mt-2 max-w-xl text-base text-slate-600">
                Sedans, SUVs, and zero-emission compacts prepared for city commutes and
                long highway drives.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('cars')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1b34] hover:text-[#1d4ed8] whitespace-nowrap shrink-0 cursor-pointer"
            >
              View all cars
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {cars.map((car) => (
              <VehicleCard
                key={car.id}
                vehicle={car}
                onBook={(selected) => onBookVehicle(selected, pickupDate, returnDate)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Bikes Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#0b1b34]">
                Featured Bikes
              </h2>
              <p className="mt-2 max-w-xl text-base text-slate-600">
                Precision street motorcycles and relaxed touring cruisers supplied with
                certified helmets.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('bikes')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1b34] hover:text-[#1d4ed8] whitespace-nowrap shrink-0 cursor-pointer"
            >
              View all bikes
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {bikes.map((bike) => (
              <VehicleCard
                key={bike.id}
                vehicle={bike}
                variant="wide"
                onBook={(selected) => onBookVehicle(selected, pickupDate, returnDate)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works — Dark Navy Contrast Band */}
      <section className="bg-[#0b1b34] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white">
              How renting with RideEasy works
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Three straightforward steps from choosing a vehicle to getting on the road.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 border-t border-white/15 pt-10">
            {STEPS.map((step) => (
              <div key={step.index} className="space-y-3">
                <p className="font-display text-2xl font-bold text-slate-300 tabular-nums">
                  {step.index}
                </p>
                <h3 className="font-display text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-10">
            <p className="text-lg font-medium text-white max-w-md">
              Planning a longer trip or corporate fleet booking? Speak with our desk.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-[#0b1b34] cursor-pointer transition-colors hover:bg-slate-100 whitespace-nowrap"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
