import type {
  DashboardStats,
  CategoryOverview,
  BookingOverview,
  RecentBooking,
  PopularExperience,
} from "../../../types/interfaces/admin/dashboard.interface";

export const dashboardStats: DashboardStats[] = [
  {
    totalExperiences: 46,
    totalBookings: 4,
    upcomingBookings: 2,
    bookingValue: 4499,
  },
];

export const categoryOverview: CategoryOverview[] = [
  {
    id: "movies",
    title: "Movies",
    count: 16,
    description: "Movies available",
    color: "#5276C7",
  },
  {
    id: "events",
    title: "Events",
    count: 10,
    description: "Events available",
    color: "#E58A45",
  },
  {
    id: "plays",
    title: "Plays",
    count: 8,
    description: "Plays available",
    color: "#9674B8",
  },
  {
    id: "activities",
    title: "Activities",
    count: 12,
    description: "Activities available",
    color: "#299B88",
  },
];

export const bookingOverview: BookingOverview[] = [
  {
    id: "upcoming",
    label: "Upcoming",
    count: 2,
    color: "#3185A5",
  },
  {
    id: "completed",
    label: "Completed",
    count: 1,
    color: "#21865B",
  },
  {
    id: "cancelled",
    label: "Cancelled",
    count: 1,
    color: "#D94343",
  },
];

export const recentBookings: RecentBooking[] = [
  {
    id: "EVN-2026-001",
    title: "Ramayana: Rise of a Legend",
    category: "Movie",
    date: "20 Nov 2026",
    totalAmount: 500,
    status: "upcoming",
  },
  {
    id: "EVN-2026-002",
    title: "Sunrise Kayaking",
    category: "Activity",
    date: "25 Nov 2026",
    totalAmount: 1800,
    status: "upcoming",
  },
  {
    id: "EVN-2026-003",
    title: "The Mousetrap",
    category: "Play",
    date: "10 Nov 2026",
    totalAmount: 1200,
    status: "completed",
  },
  {
    id: "EVN-2026-004",
    title: "Music Festival",
    category: "Event",
    date: "05 Nov 2026",
    totalAmount: 999,
    status: "cancelled",
  },
];

export const popularExperiences: PopularExperience[] = [
  {
    id: "1",
    title: "Ramayana: Rise of a Legend",
    category: "Movie",
  },
  {
    id: "2",
    title: "Music Festival",
    category: "Event",
  },
  {
    id: "3",
    title: "The Mousetrap",
    category: "Play",
  },
  {
    id: "4",
    title: "Sunrise Kayaking",
    category: "Activity",
  },
];
