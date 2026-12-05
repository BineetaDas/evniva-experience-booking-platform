import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

import ExperienceFilters from "../common/ExperienceFilters";

const locations = [
  "Kolkata",
  "Mumbai",
  "Delhi",
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Ahmedabad",
  "Goa",
  "Darjeeling",
  "Manali",
  "Jaipur",
];

const durations = ["Under 1 Hour", "1–3 Hours", "Half Day", "Full Day"];

const priceRanges = [
  "Under ₹500",
  "₹500 – ₹1,000",
  "₹1,000 – ₹2,000",
  "Above ₹2,000",
];

const sortingOptions = [
  "Most Popular",
  "Highest Rated",
  "Price: Low to High",
  "Price: High to Low",
];

type FilterType = "location" | "duration" | "price" | "sort";

const ActivityFilters: React.FC = () => {
  const [openFilter, setOpenFilter] = useState<FilterType | null>(null);

  const [location, setLocation] = useState("");
  const [duration, setDuration] = useState("");
  const [price, setPrice] = useState("");
  const [sortBy, setSortBy] = useState("");

  const handleClearAll = () => {
    setLocation("");
    setDuration("");
    setPrice("");
    setSortBy("");
    setOpenFilter(null);
  };

  const renderFilter = (
    name: FilterType,
    label: string,
    placeholder: string,
    options: string[],
    value: string,
    onChange: (value: string) => void,
  ) => {
    const isOpen = openFilter === name;

    return (
      <div className="relative min-w-0">
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() =>
            setOpenFilter((previous) => (previous === name ? null : name))
          }
          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-200 ${
            isOpen
              ? "border-evniva-coral/60 bg-white ring-2 ring-evniva-coral/10"
              : "border-evniva-teal/10 bg-evniva-cream/60 hover:border-evniva-teal/25"
          }`}
        >
          <span className="min-w-0">
            <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.12em] text-evniva-muted">
              {label}
            </span>

            <span
              className={`block truncate text-sm font-semibold ${
                value ? "text-evniva-text" : "text-evniva-muted"
              }`}
            >
              {value || placeholder}
            </span>
          </span>

          <ChevronDown
            size={17}
            className={`shrink-0 text-evniva-teal transition-transform duration-200 ${
              isOpen ? "rotate-180 text-evniva-coral" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className="mt-2 rounded-xl border border-evniva-teal/10 bg-white p-1.5">
            {options.map((option) => {
              const isSelected = value === option;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    onChange(option);
                    setOpenFilter(null);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors duration-150 ${
                    isSelected
                      ? "bg-evniva-cream font-semibold text-evniva-teal"
                      : "text-evniva-text hover:bg-evniva-cream/70"
                  }`}
                >
                  {option}

                  {isSelected && (
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-evniva-coral" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <ExperienceFilters title="Activity Filters" onClear={handleClearAll}>
      <div className="flex flex-col gap-3 pt-1">
        {renderFilter(
          "location",
          "Location",
          "Select location",
          locations,
          location,
          setLocation,
        )}

        {renderFilter(
          "duration",
          "Duration",
          "Select duration",
          durations,
          duration,
          setDuration,
        )}

        {renderFilter(
          "price",
          "Price Range",
          "Select price range",
          priceRanges,
          price,
          setPrice,
        )}

        {renderFilter(
          "sort",
          "Sort By",
          "Choose sorting order",
          sortingOptions,
          sortBy,
          setSortBy,
        )}
      </div>
    </ExperienceFilters>
  );
};

export default ActivityFilters;
