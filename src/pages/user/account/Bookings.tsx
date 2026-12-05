import React, { useState } from "react";
import type { BookingStatus } from "../../../types/interfaces/user/booking";
import BookingSummary from "../../../components/user/account/bookings/BookingSummary";
import BookingTabs from "../../../components/user/account/bookings/BookingTabs";
import BookingCard from "../../../components/user/account/bookings/BookingCard";
import BookingEmptyState from "../../../components/user/account/bookings/BookingEmptyState";
import { bookings } from "../../../services/json/bookings";

const Bookings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<BookingStatus>("upcoming");

  const filteredBookings = bookings.filter(
    (booking) => booking.status === activeTab,
  );

  return (
    <main className="min-h-screen bg-evniva-teal pt-20">
      <section className="min-h-162.5 bg-evniva-cream px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          {/* Page Header */}
          <div className="mb-8">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />

              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-evniva-muted">
                My Account
              </p>
            </div>

            <h1 className="font-display text-3xl leading-tight text-evniva-text sm:text-4xl lg:text-5xl">
              My Bookings
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-evniva-muted">
              Keep track of your upcoming plans and revisit your past
              experiences.
            </p>
          </div>

          {/* Summary */}
          <BookingSummary bookings={bookings} />

          {/* Tabs */}
          <BookingTabs
            activeTab={activeTab}
            bookings={bookings}
            onTabChange={setActiveTab}
          />

          {/* Booking List */}
          {filteredBookings.length > 0 ? (
            <div className="space-y-5">
              {filteredBookings.map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </div>
          ) : (
            <BookingEmptyState status={activeTab} />
          )}
        </div>
      </section>
    </main>
  );
};

export default Bookings;
