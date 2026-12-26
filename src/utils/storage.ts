import { Booking, ContactMessage, PublicUser, UserAccount } from '../types';

const STORAGE_KEYS = {
  users: 'rideeasy_users_v1',
  session: 'rideeasy_session_v1',
  bookings: 'rideeasy_bookings_v1',
  messages: 'rideeasy_messages_v1',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

function simpleHash(input: string): string {
  // Lightweight non-cryptographic hash solely for local browser demo accounts
  let hash = 5381;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 33) ^ input.charCodeAt(i);
  }
  return `le_${(hash >>> 0).toString(16)}`;
}

export function getTodayISO(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60 * 1000);
  return local.toISOString().slice(0, 10);
}

export function addDaysISO(dateISO: string, days: number): string {
  const [year, month, day] = dateISO.split('-').map(Number);
  const d = new Date(Date.UTC(year, month - 1, day));
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function calculateRentalDays(pickupDate: string, returnDate: string): number {
  if (!pickupDate || !returnDate) return 1;
  const start = new Date(`${pickupDate}T00:00:00Z`).getTime();
  const end = new Date(`${returnDate}T00:00:00Z`).getTime();
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return 0;
  const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return Math.max(1, diffDays);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateDisplay(dateISO: string): string {
  if (!dateISO) return '';
  const [year, month, day] = dateISO.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function generateBookingReference(): string {
  const num = 1000 + Math.floor(Math.random() * 9000);
  return `RE-${num}`;
}

// Users & Session
export function getCurrentUser(): PublicUser | null {
  return safeRead<PublicUser | null>(STORAGE_KEYS.session, null);
}

export function registerAccount(data: {
  name: string;
  email: string;
  phone: string;
  password: string;
}): { ok: true; user: PublicUser } | { ok: false; error: string } {
  const normalizedEmail = data.email.trim().toLowerCase();
  const users = safeRead<UserAccount[]>(STORAGE_KEYS.users, []);
  if (users.some((u) => u.email === normalizedEmail)) {
    return {
      ok: false,
      error: 'An account with this email already exists. Please sign in instead.',
    };
  }

  const newAccount: UserAccount = {
    id: `usr_${Date.now()}`,
    name: data.name.trim(),
    email: normalizedEmail,
    phone: data.phone.trim(),
    passwordHash: simpleHash(`${normalizedEmail}:${data.password}`),
    createdAt: new Date().toISOString(),
  };

  safeWrite(STORAGE_KEYS.users, [...users, newAccount]);
  const publicUser: PublicUser = {
    id: newAccount.id,
    name: newAccount.name,
    email: newAccount.email,
    phone: newAccount.phone,
  };
  safeWrite(STORAGE_KEYS.session, publicUser);
  return { ok: true, user: publicUser };
}

export function loginAccount(
  email: string,
  password: string
): { ok: true; user: PublicUser } | { ok: false; error: string } {
  const normalizedEmail = email.trim().toLowerCase();
  const users = safeRead<UserAccount[]>(STORAGE_KEYS.users, []);
  const found = users.find((u) => u.email === normalizedEmail);
  if (!found || found.passwordHash !== simpleHash(`${normalizedEmail}:${password}`)) {
    return {
      ok: false,
      error: 'Incorrect email or password. Please check your details or create an account.',
    };
  }
  const publicUser: PublicUser = {
    id: found.id,
    name: found.name,
    email: found.email,
    phone: found.phone,
  };
  safeWrite(STORAGE_KEYS.session, publicUser);
  return { ok: true, user: publicUser };
}

export function logoutAccount(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEYS.session);
  } catch {
    // Ignore storage removal errors
  }
}

// Bookings
export function loadBookings(): Booking[] {
  return safeRead<Booking[]>(STORAGE_KEYS.bookings, []);
}

export function saveBooking(booking: Booking): Booking[] {
  const current = loadBookings();
  const updated = [booking, ...current];
  safeWrite(STORAGE_KEYS.bookings, updated);
  return updated;
}

export function updateBookingStatus(
  bookingId: string,
  status: Booking['status']
): Booking[] {
  const current = loadBookings();
  const updated = current.map((item) =>
    item.id === bookingId ? { ...item, status } : item
  );
  safeWrite(STORAGE_KEYS.bookings, updated);
  return updated;
}

// Contact Messages
export function saveContactMessage(message: ContactMessage): void {
  const current = safeRead<ContactMessage[]>(STORAGE_KEYS.messages, []);
  safeWrite(STORAGE_KEYS.messages, [message, ...current]);
}
