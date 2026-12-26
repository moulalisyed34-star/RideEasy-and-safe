import React from 'react';
import { Vehicle } from '../types';
import { formatCurrency } from '../utils/storage';
import { VehicleImage } from './VehicleImage';

interface VehicleCardProps {
  vehicle: Vehicle;
  onBook: (vehicle: Vehicle) => void;
  variant?: 'standard' | 'wide';
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  onBook,
  variant = 'standard',
}) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg bg-white border border-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:border-slate-300">
      <div
        className={`relative w-full overflow-hidden bg-slate-100 ${
          variant === 'wide' ? 'aspect-[16/10]' : 'aspect-[4/3]'
        }`}
      >
        <VehicleImage
          src={vehicle.image}
          alt={vehicle.name}
          type={vehicle.type}
          className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
          <span>{vehicle.category}</span>
          <span aria-hidden="true">·</span>
          <span>{vehicle.transmission}</span>
          <span aria-hidden="true">·</span>
          <span>{vehicle.fuel}</span>
          <span aria-hidden="true">·</span>
          <span>{vehicle.seats} seats</span>
        </div>

        <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#0b1b34]">
          {vehicle.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-2">
          {vehicle.description}
        </p>

        <div className="mt-auto pt-5 flex items-center justify-between gap-4 border-t border-slate-100">
          <div>
            <p className="font-display text-xl font-bold text-[#0b1b34] tabular-nums">
              {formatCurrency(vehicle.pricePerDay)}
              <span className="ml-1 font-sans text-xs font-normal text-slate-500">
                / day
              </span>
            </p>
            <p className="text-xs text-slate-500">{vehicle.mileage} mileage</p>
          </div>

          <button
            type="button"
            onClick={() => onBook(vehicle)}
            className="inline-flex items-center justify-center rounded-md bg-[#0b1b34] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-[#1d4ed8] min-h-[42px]"
          >
            Book Now
          </button>
        </div>
      </div>
    </article>
  );
};
