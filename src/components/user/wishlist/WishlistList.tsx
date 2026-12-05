import React from "react";

import WishlistCard from "./WishlistCard";
import type { WishlistListProps } from "../../../types/interfaces/user/wishlist";

const WishlistList: React.FC<WishlistListProps> = ({
  items,
  onRemove,
  onBook,
}) => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((experience) => (
        <WishlistCard
          key={experience.id}
          experience={experience}
          onRemove={onRemove}
          onBook={onBook}
        />
      ))}
    </div>
  );
};

export default WishlistList;
