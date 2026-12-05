import React from "react";
import { Link } from "react-router-dom";
import { Heart, Compass } from "lucide-react";

const EmptyWishlist: React.FC = () => {
  return (
    <div className="flex min-h-90 flex-col items-center justify-center px-5 py-12 text-center">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-evniva-card">
        <Heart size={32} strokeWidth={1.5} className="text-evniva-coral" />
      </div>

      <h2 className="font-display text-2xl leading-tight text-evniva-text sm:text-3xl">
        Nothing saved just yet.
      </h2>

      <p className="mt-3 max-w-md text-sm leading-6 text-evniva-muted">
        Your favourite movies, activities and live experiences will appear here
        when you save them.
      </p>

      <Link
        to="/"
        className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-evniva-coral px-6 py-3 text-sm font-bold text-evniva-white transition-colors hover:bg-evniva-coral-hover"
      >
        <Compass size={17} />
        Explore
      </Link>
    </div>
  );
};

export default EmptyWishlist;
