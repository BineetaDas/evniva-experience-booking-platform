import React from "react";
import { Search, X } from "lucide-react";

interface ExperienceLayoutProps {
  sectionId: string;
  eyebrow: string;
  title: string;
  highlight: string;
  searchPlaceholder: string;
  filters: React.ReactNode;
  children: React.ReactNode;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
}

const ExperienceLayout: React.FC<ExperienceLayoutProps> = ({
  sectionId,
  eyebrow,
  title,
  highlight,
  searchPlaceholder,
  filters,
  children,
  searchValue,
  onSearchChange,
}) => {
  return (
    <section
      id={sectionId}
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8"
    >
      {/* Heading and Search */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />

            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-evniva-muted">
              {eyebrow}
            </span>
          </div>

          <h2 className="max-w-2xl font-display text-3xl leading-tight text-evniva-text sm:text-4xl">
            {title}{" "}
            <span className="italic text-evniva-coral">{highlight}</span>
          </h2>
        </div>

        {/* Search */}
        <div className="flex w-full items-center gap-3 rounded-full border border-evniva-teal/10 bg-white px-4 py-3 transition-all duration-200 focus-within:border-evniva-coral/60 focus-within:ring-2 focus-within:ring-evniva-coral/10 lg:max-w-sm">
          <Search size={18} className="shrink-0 text-evniva-muted" />

          <input
            type="text"
            value={searchValue}
            onChange={(event) => onSearchChange?.(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="w-full bg-transparent text-sm text-evniva-text outline-none placeholder:text-evniva-muted"
          />

          {searchValue && onSearchChange && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="cursor-pointer text-evniva-muted transition hover:text-evniva-coral"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Sidebar and Listing */}
      <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[270px_minmax(0,1fr)]">
        <aside className="min-w-0">{filters}</aside>

        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
};

export default ExperienceLayout;
