export interface DashboardStats {
  totalExperiences: number;
  totalBookings: number;
  upcomingBookings: number;
  bookingValue: number;
}

export type CategoryId = "movies" | "events" | "plays" | "activities";

export interface CategoryOverview {
  id: CategoryId;
  title: string;
  count: number;
  description: string;
  color: string;
}

export type BookingStatus = "upcoming" | "completed" | "cancelled";

export interface BookingOverview {
  id: BookingStatus;
  label: string;
  count: number;
  color: string;
}

export interface RecentBooking {
  id: string;
  title: string;
  category: string;
  date: string;
  totalAmount: number;
  status: BookingStatus;
}

export interface PopularExperience {
  id: string;
  title: string;
  category: string;
  image?: string;
}
