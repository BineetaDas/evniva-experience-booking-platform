import React from "react";
import type { WishlistCategory } from "../../../types/type/wishlist";
import type { WishlistTabsProps } from "../../../types/interfaces/user/wishlist";

const categories: WishlistCategory[] = [
  "All",
  "Movies",
  "Activities",
  "Plays",
  "Live Events",
];

const WishlistTabs: React.FC<WishlistTabsProps> = ({
  activeCategory,
  onCategoryChange,
}) => {
  return (
    <div className="mb-8 flex flex-wrap items-center gap-2.5">
      {categories.map((category) => {
        const isActive = activeCategory === category;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onCategoryChange(category)}
            className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
              isActive
                ? "border-evniva-teal bg-evniva-teal text-evniva-cream shadow-sm"
                : "border-evniva-teal/10 bg-evniva-card text-evniva-muted hover:border-evniva-coral/40 hover:text-evniva-coral"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};

export default WishlistTabs;
