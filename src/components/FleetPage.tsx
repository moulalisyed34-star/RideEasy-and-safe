import React, { useMemo } from 'react';
import { Search, SlidersHorizontal, ArrowRight, RotateCcw } from 'lucide-react';
import { MAX_VEHICLE_PRICE, VEHICLE_CATEGORIES, VEHICLES } from '../data/vehicles';
import { FleetFilters, PageId, TransmissionType, Vehicle } from '../types';
import { formatCurrency } from '../utils/storage';
import { VehicleCard } from './VehicleCard';

interface FleetPageProps {
  mode: 'fleet' | 'cars' | 'bikes';
  filters: FleetFilters;
  onChangeFilters: (next: Partial<FleetFilters>) => void;
  onResetFilters: () => void;
  onBookVehicle: (vehicle: Vehicle, pickupDate?: string, returnDate?: string) => void;
  onNavigate: (page: PageId) => void;
}

export const FleetPage: React.FC<FleetPageProps> = ({
  mode,
  filters,
  onChangeFilters,
  onResetFilters,
  onBookVehicle,
  onNavigate,
}) => {
  const effectiveType = mode === 'cars' ? 'car' : mode === 'bikes' ? 'bike' : filters.type;

  const heading =
    mode === 'cars'
      ? 'Car Rentals'
      : mode === 'bikes'
        ? 'Bike Rentals'
        : 'All Vehicles';

  const subtitle =
    mode === 'cars'
      ? 'Search and compare sedans, SUVs, and electric hatchbacks ready for pickup.'
      : mode === 'bikes'
        ? 'Compare sport motorcycles and touring cruisers with helmets included.'
        : 'Browse our complete fleet of cars and motorcycles with real-time filtering.';

  const availableCategories = useMemo(() => {
    if (effectiveType === 'all') return VEHICLE_CATEGORIES;
    return Array.from(
      new Set(VEHICLES.filter((v) => v.type === effectiveType).map((v) => v.category))
    );
  }, [effectiveType]);

  const filteredVehicles = useMemo(() => {
    const q = filters.query.trim().toLowerCase();

    const list = VEHICLES.filter((v) => {
      if (effectiveType !== 'all' && v.type !== effectiveType) return false;
      if (filters.category !== 'all' && v.category !== filters.category) return false;
      if (filters.transmission !== 'all' && v.transmission !== filters.transmission)
        return false;
      if (v.pricePerDay > filters.maxPrice) return false;

      if (q) {
        const haystack = `${v.name} ${v.brand} ${v.category} ${v.fuel} ${v.type} ${v.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (filters.sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.pricePerDay - b.pricePerDay);
    }
    if (filters.sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.pricePerDay - a.pricePerDay);
    }
    return list;
  }, [effectiveType, filters]);

  const hasActiveFilters =
    filters.query.trim().length > 0 ||
    filters.category !== 'all' ||
    filters.transmission !== 'all' ||
    filters.maxPrice < MAX_VEHICLE_PRICE ||
    filters.sortBy !== 'featured';

  const showCustomRequestCard =
    mode === 'fleet' &&
    effectiveType === 'all' &&
    !hasActiveFilters &&
    filteredVehicles.length === 5;

  return (
    <div className="bg-[#f4f7fb] min-h-[75vh]">
      {/* Page Banner */}
      <section className="bg-[#0b1b34] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {heading}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">{subtitle}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Search & Filter Controls */}
        <section
          aria-label="Filter vehicles"
          className="rounded-xl bg-white p-5 sm:p-6 border border-slate-200 shadow-xs"
        >
          <div className="flex flex-col gap-5">
            {/* Top row: Search + Type Tabs */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1 max-w-xl">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={filters.query}
                  onChange={(e) => onChangeFilters({ query: e.target.value })}
                  placeholder="Search by vehicle name, category, or fuel..."
                  aria-label="Search vehicles"
                  className="w-full rounded-md border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-[#0b1b34] placeholder:text-slate-400 focus:border-[#1d4ed8]"
                />
              </div>

              <div
                role="tablist"
                aria-label="Filter by vehicle type"
                className="inline-flex items-center rounded-lg bg-slate-100 p-1 self-start"
              >
                {[
                  { id: 'fleet' as PageId, label: 'All', active: mode === 'fleet' && filters.type === 'all' },
                  { id: 'cars' as PageId, label: 'Cars', active: mode === 'cars' || (mode === 'fleet' && filters.type === 'car') },
                  { id: 'bikes' as PageId, label: 'Bikes', active: mode === 'bikes' || (mode === 'fleet' && filters.type === 'bike') },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={tab.active}
                    onClick={() => {
                      onChangeFilters({ category: 'all' });
                      onNavigate(tab.id);
                    }}
                    className={`rounded-md px-5 py-2 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      tab.active
                        ? 'bg-[#0b1b34] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#0b1b34]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom row: Category, Transmission, Max Price, Sort */}
            <div className="grid grid-cols-1 gap-4 pt-4 border-t border-slate-100 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label
                  htmlFor="filter-category"
                  className="block text-xs font-semibold text-slate-600 mb-1.5"
                >
                  Category
                </label>
                <select
                  id="filter-category"
                  value={
                    availableCategories.includes(filters.category)
                      ? filters.category
                      : 'all'
                  }
                  onChange={(e) => onChangeFilters({ category: e.target.value })}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#0b1b34] focus:border-[#1d4ed8]"
                >
                  <option value="all">All Categories</option>
                  {availableCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="filter-transmission"
                  className="block text-xs font-semibold text-slate-600 mb-1.5"
                >
                  Transmission
                </label>
                <select
                  id="filter-transmission"
                  value={filters.transmission}
                  onChange={(e) =>
                    onChangeFilters({
                      transmission: e.target.value as 'all' | TransmissionType,
                    })
                  }
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#0b1b34] focus:border-[#1d4ed8]"
                >
                  <option value="all">Any Transmission</option>
                  <option value="Automatic">Automatic</option>
                  <option value="Manual">Manual</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="filter-price"
                    className="text-xs font-semibold text-slate-600"
                  >
                    Max Daily Rate
                  </label>
                  <span className="text-xs font-bold text-[#0b1b34] tabular-nums">
                    {formatCurrency(filters.maxPrice)}
                  </span>
                </div>
                <input
                  id="filter-price"
                  type="range"
                  min={40}
                  max={MAX_VEHICLE_PRICE}
                  step={5}
                  value={filters.maxPrice}
                  onChange={(e) =>
                    onChangeFilters({ maxPrice: Number(e.target.value) })
                  }
                  className="mt-1.5 w-full accent-[#0b1b34] cursor-pointer"
                />
              </div>

              <div>
                <label
                  htmlFor="filter-sort"
                  className="block text-xs font-semibold text-slate-600 mb-1.5"
                >
                  Sort By
                </label>
                <select
                  id="filter-sort"
                  value={filters.sortBy}
                  onChange={(e) =>
                    onChangeFilters({
                      sortBy: e.target.value as FleetFilters['sortBy'],
                    })
                  }
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#0b1b34] focus:border-[#1d4ed8]"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Results Meta */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="flex items-center gap-2 text-sm font-medium text-slate-600 tabular-nums">
            <SlidersHorizontal className="h-4 w-4 text-slate-400" aria-hidden="true" />
            Showing {filteredVehicles.length}{' '}
            {filteredVehicles.length === 1 ? 'vehicle' : 'vehicles'}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1b34] hover:text-[#1d4ed8] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>

        {/* Fleet Grid */}
        {filteredVehicles.length === 0 ? (
          <div className="mt-8 rounded-xl bg-white border border-slate-200 px-6 py-16 text-center">
            <h2 className="font-display text-xl font-bold text-[#0b1b34]">
              No matching vehicles found
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
              Try raising your maximum daily rate, clearing the search term, or switching
              to a different vehicle category.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 inline-flex items-center justify-center rounded-md bg-[#0b1b34] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1d4ed8] cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div
            className={`mt-6 grid grid-cols-1 gap-7 ${
              mode === 'bikes' && filteredVehicles.length === 2
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {filteredVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                variant={mode === 'bikes' && filteredVehicles.length === 2 ? 'wide' : 'standard'}
                onBook={(selected) =>
                  onBookVehicle(selected, filters.pickupDate, filters.returnDate)
                }
              />
            ))}

            {showCustomRequestCard && (
              <div className="flex flex-col justify-between rounded-lg bg-[#0b1b34] p-8 text-white border border-[#0b1b34]">
                <div>
                  <p className="text-xs font-medium text-slate-300">
                    Corporate &amp; Long-Term
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-balance">
                    Need a custom rental plan or multi-vehicle booking?
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Contact our reservations team for weekly discounts, group itineraries,
                    or dedicated airport drop-off scheduling.
                  </p>
                </div>

                <div className="pt-8">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#0b1b34] cursor-pointer transition-colors hover:bg-slate-100"
                  >
                    Contact Our Team
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
