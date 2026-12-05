import React from "react";
import type { WishlistHeaderProps } from "../../../types/interfaces/user/wishlist";

const WishlistHeader: React.FC<WishlistHeaderProps> = ({ totalItems }) => {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <div className="mb-3 flex items-center gap-3">
          <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />

          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-evniva-muted">
            Your Collection
          </span>
        </div>

        <h1 className="font-display text-3xl leading-tight text-evniva-text sm:text-4xl">
          My Wishlist
        </h1>

        <p className="mt-2 text-sm leading-6 text-evniva-muted">
          Keep the experiences you love in one place.
        </p>
      </div>

      <p className="text-sm font-semibold text-evniva-muted">
        {totalItems} Saved Items
      </p>
    </div>
  );
};

export default WishlistHeader;
