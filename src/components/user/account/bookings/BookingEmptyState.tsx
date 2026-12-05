import React from "react";
import { CalendarCheck, Ticket } from "lucide-react";

import type { BookingEmptyStateProps } from "../../../../types/interfaces/user/booking";

const BookingEmptyState: React.FC<BookingEmptyStateProps> = ({ status }) => {
  const emptyContent = {
    upcoming: {
      title: "No Upcoming Bookings",
      description:
        "You don't have any upcoming experiences yet. Explore something exciting!",
    },
    completed: {
      title: "No Completed Bookings",
      description:
        "Your completed experiences will appear here once you've attended them.",
    },
    cancelled: {
      title: "No Cancelled Bookings",
      description: "You don't have any cancelled bookings at the moment.",
    },
  };

  const content = emptyContent[status];

  return (
    <div className="rounded-2xl border border-evniva-teal/10 bg-white px-5 py-16 text-center shadow-sm">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-evniva-cream">
        {status === "upcoming" ? (
          <CalendarCheck size={28} className="text-evniva-coral" />
        ) : (
          <Ticket size={28} className="text-evniva-coral" />
        )}
      </div>

      <h2 className="mt-5 font-display text-2xl text-evniva-text">
        {content.title}
      </h2>

      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-evniva-muted">
        {content.description}
      </p>
    </div>
  );
};

export default BookingEmptyState;
