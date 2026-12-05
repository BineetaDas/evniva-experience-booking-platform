import React from "react";

import type {
  BookingStatus,
  BookingTabsProps,
} from "../../../../types/interfaces/user/booking";

const BookingTabs: React.FC<BookingTabsProps> = ({
  activeTab,
  bookings,
  onTabChange,
}) => {
  const tabs: { label: string; value: BookingStatus }[] = [
    { label: "Upcoming", value: "upcoming" },
    { label: "Completed", value: "completed" },
    { label: "Cancelled", value: "cancelled" },
  ];

  return (
    <div className="mb-7 flex flex-wrap gap-3 border-b border-evniva-teal/10 pb-4">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.value;

        const count = bookings.filter(
          (booking) => booking.status === tab.value,
        ).length;

        return (
          <button
            key={tab.value}
            type="button"
            onClick={() => onTabChange(tab.value)}
            className={`flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-200 ${
              isActive
                ? "bg-evniva-teal text-white shadow-sm"
                : "bg-white text-evniva-muted hover:bg-evniva-teal/5 hover:text-evniva-teal"
            }`}
          >
            {tab.label}

            <span
              className={`rounded-full px-2 py-0.5 text-[10px] ${
                isActive
                  ? "bg-white/15 text-white"
                  : "bg-evniva-cream text-evniva-muted"
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default BookingTabs;
