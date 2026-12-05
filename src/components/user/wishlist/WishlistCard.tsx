import React from "react";
import {
  Heart,
  MapPin,
  Star,
  CalendarDays,
  Clock,
  ArrowRight,
} from "lucide-react";
import type { WishlistCardProps } from "../../../types/interfaces/user/wishlist";

const WishlistCard: React.FC<WishlistCardProps> = ({
  experience,
  onRemove,
  onBook,
}) => {
  return (
    <article className="group overflow-hidden rounded-2xl border border-evniva-teal/10 bg-evniva-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={experience.image}
          alt={experience.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute left-4 top-4 rounded-full bg-evniva-cream px-3 py-1.5 text-[11px] font-bold text-evniva-teal">
          {experience.category}
        </span>

        <button
          type="button"
          aria-label="Remove from wishlist"
          onClick={() => onRemove(experience.id)}
          className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-evniva-card text-evniva-coral shadow-sm transition-colors hover:bg-evniva-coral hover:text-evniva-white"
        >
          <Heart size={18} fill="currentColor" />
        </button>
      </div>

      {/* Details */}
      <div className="p-5">
        <div className="mb-3 flex items-center gap-1.5 text-xs">
          <Star size={15} className="fill-evniva-coral text-evniva-coral" />

          <span className="font-bold text-evniva-text">
            {experience.rating}
          </span>

          {experience.reviews !== undefined && (
            <span className="text-evniva-muted">
              ({experience.reviews} reviews)
            </span>
          )}
        </div>

        <h3 className="font-display text-xl leading-snug text-evniva-text">
          {experience.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-evniva-muted">
          {experience.description}
        </p>

        <div className="mt-4 space-y-2 text-sm text-evniva-muted">
          <p className="flex items-center gap-2">
            <MapPin size={15} className="shrink-0 text-evniva-coral" />
            {experience.location}
          </p>

          {experience.date && (
            <p className="flex items-center gap-2">
              <CalendarDays size={15} className="shrink-0 text-evniva-coral" />
              {experience.date}
            </p>
          )}

          {experience.time && (
            <p className="flex items-center gap-2">
              <Clock size={15} className="shrink-0 text-evniva-coral" />
              {experience.time}
            </p>
          )}
        </div>

        {/* Price and Action */}
        <div className="mt-5 flex items-center justify-between border-t border-evniva-teal/10 pt-4">
          <div>
            <p className="text-xs text-evniva-muted">Starting from</p>
            <p className="mt-0.5 text-lg font-extrabold text-evniva-text">
              ₹{experience.price}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onBook(experience)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-evniva-teal px-5 py-2.5 text-sm font-bold text-evniva-cream transition-colors hover:bg-evniva-coral"
          >
            Book Now
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default WishlistCard;
