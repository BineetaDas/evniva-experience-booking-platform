import React from "react";

import WishlistHeader from "../../../components/user/wishlist/WishlistHeader";
import WishlistTabs from "../../../components/user/wishlist/WishlistTabs";
import WishlistList from "../../../components/user/wishlist/WishlistList";
import EmptyWishlist from "../../../components/user/wishlist/EmptyWishlist";

import type { WishlistItem } from "../../../types/interfaces/user/wishlist";

const Wishlist: React.FC = () => {
  const wishlistItems: WishlistItem[] = [];

  return (
    <main className="min-h-screen bg-evniva-teal pt-20">
      <section className="min-h-162.5 bg-evniva-cream px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          {/* Wishlist Header */}
          <WishlistHeader totalItems={wishlistItems.length} />

          {/* Category Tabs */}
          <WishlistTabs activeCategory="All" onCategoryChange={() => {}} />

          {/* Dotted Separator */}
          <div className="mb-8 border-t border-dashed border-evniva-teal/20" />

          {/* Wishlist Content */}
          {wishlistItems.length > 0 ? (
            <WishlistList
              items={wishlistItems}
              onRemove={() => {}}
              onBook={() => {}}
            />
          ) : (
            <EmptyWishlist />
          )}
        </div>
      </section>
    </main>
  );
};

export default Wishlist;
