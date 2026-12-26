import { Vehicle } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_rideeasy_1798215001322.jpg';

export const PICKUP_LOCATIONS = [
  'Downtown Hub — 240 Harbor Blvd',
  'Central Airport — Terminal 2 Garage',
  'Westside Station — 88 Market Ave',
  'North Marina — Pier 14 Plaza',
];

export const VEHICLES: Vehicle[] = [
  {
    id: 'car-exec-sedan',
    name: 'Apex Touring Sedan',
    brand: 'Bavaria Motors',
    type: 'car',
    category: 'Sedan',
    pricePerDay: 78,
    transmission: 'Automatic',
    fuel: 'Hybrid',
    seats: 5,
    year: 2026,
    mileage: 'Unlimited',
    image: '/src/assets/images/car_executive_sedan_1798215001962.jpg',
    description:
      'Composed executive sedan with quiet cabin insulation, adaptive cruise control, and generous luggage space for business travel or weekend escapes.',
    features: ['Adaptive Cruise', 'Apple CarPlay', 'Heated Seats', 'Rear Camera'],
  },
  {
    id: 'car-family-suv',
    name: 'Nordic Crest SUV',
    brand: 'Ingolstadt Auto',
    type: 'car',
    category: 'SUV',
    pricePerDay: 105,
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 7,
    year: 2026,
    mileage: 'Unlimited',
    image: '/src/assets/images/car_family_suv_1798215001115.jpg',
    description:
      'Spacious pearl-white seven-seat SUV engineered for highway comfort, family road trips, and effortless all-weather traction.',
    features: ['All-Wheel Drive', '7 Seats', 'Panoramic Roof', 'Tri-Zone Climate'],
  },
  {
    id: 'car-electric-hatch',
    name: 'Volt Compact EV',
    brand: 'Nordic Electric',
    type: 'car',
    category: 'Electric',
    pricePerDay: 64,
    transmission: 'Automatic',
    fuel: 'Electric',
    seats: 5,
    year: 2026,
    mileage: 'Unlimited',
    image: '/src/assets/images/car_electric_hatch_1798215001251.jpg',
    description:
      'Agile zero-emission city hatchback offering a 410 km driving range, fast charging support, and effortless urban parking.',
    features: ['410 km Range', 'Fast Charging', 'Lane Assist', 'Keyless Entry'],
  },
  {
    id: 'bike-sport-naked',
    name: 'Vortex 650R',
    brand: 'Kuroda Cycles',
    type: 'bike',
    category: 'Sport Bike',
    pricePerDay: 48,
    transmission: 'Manual',
    fuel: 'Petrol',
    seats: 2,
    year: 2026,
    mileage: '300 km/day',
    image: '/src/assets/images/bike_sport_naked_1798215002980.jpg',
    description:
      'Responsive naked streetfighter balancing crisp aluminum chassis geometry, dual-channel ABS, and upright ergonomic comfort for spirited rides.',
    features: ['649cc Inline', 'Dual ABS', 'LED Lighting', 'Helmet Included'],
  },
  {
    id: 'bike-cruiser-tourer',
    name: 'Horizon Cruiser 900',
    brand: 'Ironline Moto',
    type: 'bike',
    category: 'Cruiser',
    pricePerDay: 55,
    transmission: 'Manual',
    fuel: 'Petrol',
    seats: 2,
    year: 2026,
    mileage: 'Unlimited',
    image: '/src/assets/images/bike_cruiser_tourer_1798215001628.jpg',
    description:
      'Matte navy touring cruiser fitted with dual leather saddlebags, relaxed swept handlebars, and low-end torque built for coastal highways.',
    features: ['900cc V-Twin', 'Saddlebags', 'Cruise Comfort', '2 Helmets Included'],
  },
];

export const VEHICLE_CATEGORIES = Array.from(
  new Set(VEHICLES.map((v) => v.category))
);

export const MAX_VEHICLE_PRICE = Math.max(...VEHICLES.map((v) => v.pricePerDay));
