import type { BookingCategory, BookingStatus } from "../../type/admin/booking.type";


export interface AdminBooking {
  _id: string;
  bookingId: string;
  customerName: string;
  customerEmail: string;
  experienceName: string;
  category: BookingCategory;
  bookingDate: string;
  tickets: number;
  amount: number;
  status: BookingStatus;
}

export interface BookingStatsProps {
  bookings: AdminBooking[];
}

export interface BookingTableProps {
  bookings: AdminBooking[];
  onView: (booking: AdminBooking) => void;
  onDelete: (booking: AdminBooking) => void;
}
