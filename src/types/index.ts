export type VehicleType = 'car' | 'bike';

export type TransmissionType = 'Automatic' | 'Manual';

export type PageId =
  | 'home'
  | 'fleet'
  | 'cars'
  | 'bikes'
  | 'bookings'
  | 'contact'
  | 'login'
  | 'register';

export type BookingStatus = 'Confirmed' | 'Cancelled';

export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  type: VehicleType;
  category: string;
  pricePerDay: number;
  transmission: TransmissionType;
  fuel: string;
  seats: number;
  year: number;
  mileage: string;
  image: string;
  description: string;
  features: string[];
}

export interface Booking {
  id: string;
  reference: string;
  vehicleId: string;
  vehicleName: string;
  vehicleType: VehicleType;
  vehicleImage: string;
  vehicleCategory: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  userEmail: string | null;
  pickupLocation: string;
  pickupDate: string;
  returnDate: string;
  days: number;
  dailyRate: number;
  insuranceFee: number;
  totalPrice: number;
  status: BookingStatus;
  createdAt: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  createdAt: string;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface FleetFilters {
  query: string;
  type: 'all' | VehicleType;
  category: string;
  transmission: 'all' | TransmissionType;
  maxPrice: number;
  sortBy: 'featured' | 'price-asc' | 'price-desc';
  pickupDate: string;
  returnDate: string;
}
