import type {
  OrganizerDashboardStats,
  OrganizerRecentBooking,
  ExperienceStatusOverview,
  OrganizerExperience,
  BookingTrend,
  BookingStatusData,
} from "../../../types/interfaces/organizer/dashboard.interface";

// Dashboard Statistics
export const organizerDashboardStats: OrganizerDashboardStats[] = [
  {
    totalExperiences: 12,
    published: 8,
    pendingReview: 2,
    totalBookings: 156,
  },
];

// Recent Bookings
export const recentBookings: OrganizerRecentBooking[] = [
  {
    id: "BK-1048",
    customer: "Aarav Sharma",
    experience: "Music Festival 2026",
    date: "28 Nov 2026",
    status: "Confirmed",
  },
  {
    id: "BK-1047",
    customer: "Priya Das",
    experience: "Theatre Night",
    date: "27 Nov 2026",
    status: "Pending",
  },
  {
    id: "BK-1046",
    customer: "Rahul Roy",
    experience: "Adventure Trek",
    date: "26 Nov 2026",
    status: "Confirmed",
  },
  {
    id: "BK-1045",
    customer: "Ananya Sen",
    experience: "Art & Culture Workshop",
    date: "25 Nov 2026",
    status: "Confirmed",
  },
];

// Experience Status Overview
export const experienceOverview: ExperienceStatusOverview[] = [
  {
    label: "Published",
    count: 8,
  },
  {
    label: "Pending Review",
    count: 2,
  },
  {
    label: "Drafts",
    count: 2,
  },
];

// Organizer Experiences
export const organizerExperiences: OrganizerExperience[] = [
  {
    id: "EXP-001",
    name: "Music Festival 2026",
    category: "Events",
    bookings: 48,
    status: "Published",
  },
  {
    id: "EXP-002",
    name: "Theatre Night",
    category: "Plays",
    bookings: 32,
    status: "Published",
  },
  {
    id: "EXP-003",
    name: "Adventure Trek",
    category: "Activities",
    bookings: 26,
    status: "Pending",
  },
  {
    id: "EXP-004",
    name: "Art & Culture Workshop",
    category: "Activities",
    bookings: 18,
    status: "Draft",
  },
];

// Booking Trends - Last 7 Days
export const bookingTrends: BookingTrend[] = [
  { day: "Mon", bookings: 12 },
  { day: "Tue", bookings: 18 },
  { day: "Wed", bookings: 10 },
  { day: "Thu", bookings: 24 },
  { day: "Fri", bookings: 16 },
  { day: "Sat", bookings: 32 },
  { day: "Sun", bookings: 27 },
];

// Booking Status
export const bookingStatusData: BookingStatusData[] = [
  {
    status: "Confirmed",
    count: 110,
  },
  {
    status: "Pending",
    count: 28,
  },
  {
    status: "Cancelled",
    count: 18,
  },
];