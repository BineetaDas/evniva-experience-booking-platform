import React from "react";
import { CalendarCheck, CheckCircle2, XCircle } from "lucide-react";

import type { BookingSummaryProps } from "../../../../types/interfaces/user/booking";

const BookingSummary: React.FC<BookingSummaryProps> = ({ bookings }) => {
  const upcomingCount = bookings.filter(
    (booking) => booking.status === "upcoming",
  ).length;

  const completedCount = bookings.filter(
    (booking) => booking.status === "completed",
  ).length;

  const cancelledCount = bookings.filter(
    (booking) => booking.status === "cancelled",
  ).length;

  const summaryItems = [
    {
      label: "Upcoming",
      count: upcomingCount,
      icon: CalendarCheck,
    },
    {
      label: "Completed",
      count: completedCount,
      icon: CheckCircle2,
    },
    {
      label: "Cancelled",
      count: cancelledCount,
      icon: XCircle,
    },
  ];

  return (
    <div className="mb-8 grid gap-4 sm:grid-cols-3">
      {summaryItems.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="flex items-center gap-4 rounded-2xl border border-evniva-teal/10 bg-white p-5 shadow-sm"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-evniva-cream">
              <Icon size={21} className="text-evniva-coral" />
            </div>

            <div>
              <p className="text-xs font-medium text-evniva-muted">
                {item.label} Bookings
              </p>

              <p className="mt-1 text-2xl font-extrabold text-evniva-text">
                {item.count}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BookingSummary;
