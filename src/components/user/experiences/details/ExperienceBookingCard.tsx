import React from "react";
import { ArrowRight, CalendarDays, Ticket } from "lucide-react";
import type { ExperienceBookingCardProps } from "../../../../types/interfaces/user/experienceDetails";

const ExperienceBookingCard: React.FC<ExperienceBookingCardProps> = ({
  price,
  priceLabel,
  availability,
}) => {
  const isComingSoon = availability === "Coming Soon";

  return (
    <aside className="h-fit rounded-2xl border border-evniva-teal/10 bg-evniva-card p-6 sm:p-7">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-evniva-muted">
          {isComingSoon ? "Movie Status" : "Starting from"}
        </span>

        {!isComingSoon && (
          <span className="rounded-full bg-evniva-cream px-3 py-1 text-[11px] font-bold text-evniva-teal">
            Best Price
          </span>
        )}
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        {isComingSoon ? (
          <span className="font-display text-3xl text-evniva-teal">
            Coming Soon
          </span>
        ) : (
          <>
            <span className="font-display text-4xl text-evniva-text">
              ₹{price.toLocaleString("en-IN")}
            </span>
            <span className="text-sm text-evniva-muted">{priceLabel}</span>
          </>
        )}
      </div>

      <div className="my-6 border-t border-dashed border-evniva-teal/15" />

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-evniva-cream">
            <CalendarDays size={18} className="text-evniva-coral" />
          </div>

          <div>
            <p className="text-xs text-evniva-muted">Availability</p>
            <p className="mt-1 text-sm font-bold text-evniva-text">
              {availability}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-evniva-cream">
            <Ticket size={18} className="text-evniva-coral" />
          </div>

          <div>
            <p className="text-xs text-evniva-muted">
              {isComingSoon ? "Notifications" : "Booking"}
            </p>
            <p className="mt-1 text-sm font-bold text-evniva-text">
              {isComingSoon
                ? "Get notified when booking opens"
                : "Easy & Secure Booking"}
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        className={`mt-7 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white transition-colors ${
          isComingSoon
            ? "bg-evniva-teal hover:bg-evniva-teal/90"
            : "bg-evniva-coral hover:bg-evniva-coral-hover"
        }`}
      >
        {isComingSoon ? "Notify Me" : "Book Now"}
        <ArrowRight size={17} />
      </button>

      <p className="mt-4 text-center text-xs leading-5 text-evniva-muted">
        {isComingSoon
          ? "Stay updated when movie bookings become available."
          : "Secure your spot and get ready for the experience."}
      </p>
    </aside>
  );
};

export default ExperienceBookingCard;
