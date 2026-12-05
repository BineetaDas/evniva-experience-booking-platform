
export type BookingStatus = "upcoming" | "completed" | "cancelled";

export interface Booking {
  id: number;
  bookingId: string;
  title: string;
  category: string;
  image: string;
  date: string;
  time: string;
  location: string;
  quantity: number;
  quantityLabel: string;
  totalAmount: number;
  status: BookingStatus;
}

export interface BookingSummaryProps {
  bookings: Booking[];
}

export interface BookingTabsProps {
  activeTab: BookingStatus;
  bookings: Booking[];
  onTabChange: (status: BookingStatus) => void;
}

export interface BookingCardProps {
  booking: Booking;
}

export interface BookingEmptyStateProps {
  status: BookingStatus;
}
