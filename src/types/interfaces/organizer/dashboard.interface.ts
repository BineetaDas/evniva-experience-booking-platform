export interface OrganizerDashboardStats {
  totalExperiences: number;
  published: number;
  pendingReview: number;
  totalBookings: number;
}

export interface OrganizerRecentBooking {
  id: string;
  customer: string;
  experience: string;
  date: string;
  status: "Confirmed" | "Pending";
}

export interface ExperienceStatusOverview {
  label: "Published" | "Pending Review" | "Drafts";
  count: number;
}

export interface OrganizerExperience {
  id: string;
  name: string;
  category: string;
  bookings: number;
  status: "Published" | "Pending" | "Draft";
}
export interface BookingTrend {
  day: string;
  bookings: number;
}

export interface BookingStatusData {
  status: "Confirmed" | "Pending" | "Cancelled";
  count: number;
}
