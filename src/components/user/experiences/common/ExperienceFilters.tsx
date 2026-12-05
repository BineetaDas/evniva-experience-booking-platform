
import React from "react";
import { SlidersHorizontal } from "lucide-react";

interface ExperienceFiltersProps {
  title: string;
  onClear: () => void;
  children: React.ReactNode;
}

const ExperienceFilters: React.FC<ExperienceFiltersProps> = ({
  title,
  onClear,
  children,
}) => {
  return (
    <div className="rounded-2xl border border-evniva-teal/10 bg-white p-5">
      {/* Filter Header */}
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal
            size={17}
            className="text-evniva-coral"
          />

          <h3 className="text-sm font-extrabold text-evniva-teal">
            {title}
          </h3>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="cursor-pointer text-xs font-semibold text-evniva-coral transition hover:text-evniva-coral-hover"
        >
          Clear All
        </button>
      </div>

      {/* Filter Options */}
      <div className="divide-y divide-evniva-teal/10">
        {children}
      </div>
    </div>
  );
};

export default ExperienceFilters;
