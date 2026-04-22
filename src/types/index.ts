export type UserRole = 'client' | 'stylist' | 'admin';

export interface Profile {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  avatar_url?: string;
  created_at: string;
}

export interface Stylist {
  id: string;
  profile_id: string;
  name: string;
  avatar: string;
  bio: string;
  specialties: string[];
  rating: number;
  reviewCount: number;
  priceFrom: number;
  active: boolean;
  workHours: Record<string, { start: string; end: string } | null>;
}

export interface Service {
  id: string;
  stylist_id: string;
  name: string;
  price: number;
  duration: number;
  category: string;
  active: boolean;
}

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Appointment {
  id: string;
  client_id: string;
  client_name: string;
  stylist_id: string;
  stylist_name: string;
  services: string[];
  date: string;
  time: string;
  duration: number;
  total: number;
  status: AppointmentStatus;
  notes?: string;
  phone: string;
}

export interface GalleryImage {
  id: string;
  stylist_id: string;
  stylist_name: string;
  image_url: string;
  title: string;
  category: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  rating: number;
}

export type ExpenseCategory = 'rent' | 'supplies' | 'utilities' | 'salary' | 'marketing' | 'equipment' | 'other';
export interface Expense { id: string; date: string; category: ExpenseCategory; description: string; amount: number; paid: boolean; }
export interface InventoryItem { id: string; name: string; category: string; quantity: number; minStock: number; unitCost: number; supplier: string; lastRestocked: string; }
export interface Client { id: string; name: string; phone: string; email?: string; visits: number; totalSpent: number; lastVisit: string; favoriteStylist?: string; notes?: string; }
export interface Purchase { id: string; date: string; supplier: string; items: { name: string; qty: number; unitPrice: number }[]; total: number; status: 'pending' | 'received' | 'cancelled'; }
export interface GiftCard { id: string; code: string; balance: number; originalAmount: number; purchaserName: string; issueDate: string; expiryDate: string; active: boolean; }
export interface DailyRegister { id: string; date: string; openingBalance: number; cashSales: number; cardSales: number; tips: number; expenses: number; closingBalance: number; appointmentCount: number; }
export interface Commission { stylistId: string; stylistName: string; period: string; servicesRevenue: number; productSales: number; commissionRate: number; commissionAmount: number; tips: number; }

export interface BookingState {
  step: number;
  stylistId: string | null;
  selectedServices: string[];
  selectedDate: string | null;
  selectedTime: string | null;
  phone: string;
  notes: string;
}
