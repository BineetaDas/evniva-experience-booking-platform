import React from "react";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Ticket,
  Download,
  ArrowUpRight,
} from "lucide-react";

import type { BookingCardProps } from "../../../../types/interfaces/user/booking";

const BookingCard: React.FC<BookingCardProps> = ({ booking }) => {
  const statusStyles = {
    upcoming: "bg-emerald-50 text-emerald-700",
    completed: "bg-blue-50 text-blue-700",
    cancelled: "bg-red-50 text-red-600",
  };

  const statusLabels = {
    upcoming: "Upcoming",
    completed: "Completed",
    cancelled: "Cancelled",
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-evniva-teal/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
      <div className="flex flex-col sm:flex-row">
        {/* Image */}
        <div className="relative h-48 shrink-0 overflow-hidden sm:h-auto sm:w-52">
          <img
            src={booking.image}
            alt={booking.title}
            className="h-full w-full object-cover"
          />

          <span className="absolute left-3 top-3 rounded-full bg-evniva-teal/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            {booking.category}
          </span>
        </div>

        {/* Content */}
        <div className="min-w-0 flex-1 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-evniva-muted">
                Booking ID: {booking.bookingId}
              </p>

              <h2 className="mt-2 font-display text-xl text-evniva-text sm:text-2xl">
                {booking.title}
              </h2>
            </div>

            <span
              className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold ${statusStyles[booking.status]}`}
            >
              {statusLabels[booking.status]}
            </span>
          </div>

          {/* Details */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-2.5 text-sm text-evniva-muted">
              <CalendarDays size={16} className="shrink-0 text-evniva-coral" />
              <span>{booking.date}</span>
            </div>

            <div className="flex items-center gap-2.5 text-sm text-evniva-muted">
              <Clock3 size={16} className="shrink-0 text-evniva-coral" />
              <span>{booking.time}</span>
            </div>

            <div className="flex items-start gap-2.5 text-sm text-evniva-muted sm:col-span-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-evniva-coral" />
              <span>{booking.location}</span>
            </div>

            <div className="flex items-center gap-2.5 text-sm text-evniva-muted">
              <Ticket size={16} className="shrink-0 text-evniva-coral" />
              <span>
                {booking.quantity} {booking.quantityLabel}
              </span>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-evniva-teal/10 pt-4">
            <div>
              <p className="text-xs text-evniva-muted">Total Amount</p>

              <p className="mt-1 text-lg font-extrabold text-evniva-text">
                ₹{booking.totalAmount.toLocaleString("en-IN")}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-full border border-evniva-teal/15 px-4 py-2 text-xs font-bold text-evniva-teal transition-colors hover:border-evniva-teal hover:bg-evniva-cream"
              >
                View Details
                <ArrowUpRight size={14} />
              </button>

              {booking.status !== "cancelled" && (
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-full bg-evniva-coral px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-evniva-coral-hover"
                >
                  <Download size={14} />
                  Ticket
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BookingCard;
