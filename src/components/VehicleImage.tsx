import React, { useState } from 'react';
import { Car, Bike } from 'lucide-react';
import { VehicleType } from '../types';

interface VehicleImageProps {
  src: string;
  alt: string;
  type: VehicleType;
  className?: string;
}

export const VehicleImage: React.FC<VehicleImageProps> = ({
  src,
  alt,
  type,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0b1b34] to-[#193866] text-white p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        {type === 'car' ? (
          <Car className="h-10 w-10 text-slate-300 mb-2" aria-hidden="true" />
        ) : (
          <Bike className="h-10 w-10 text-slate-300 mb-2" aria-hidden="true" />
        )}
        <span className="text-sm font-medium text-slate-200 text-center">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
};
