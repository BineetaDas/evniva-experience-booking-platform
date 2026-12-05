import React from "react";
import { Link } from "react-router-dom";
import { Clock3, MapPin, Star, Ticket } from "lucide-react";

import type { Activity } from "../../../../types/interfaces/user/activity";

interface ActivityCardProps {
  activity: Activity;
}

const ActivityCard: React.FC<ActivityCardProps> = ({ activity }) => {
  const availabilityLabels = {
    available: "Available",
    "few-left": "Few Left",
    "sold-out": "Sold Out",
  };

  const availabilityColor =
    activity.availability === "available"
      ? "bg-emerald-400"
      : activity.availability === "few-left"
        ? "bg-orange-400"
        : "bg-gray-300";

  return (
    <article className="group overflow-hidden rounded-[20px] border border-evniva-teal/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Activity Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-evniva-teal/5">
        {activity.image ? (
          <img
            src={activity.image}
            alt={activity.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 bg-linear-to-br from-evniva-teal to-[#16484b] p-5 text-center text-white">
            <span className="text-4xl">🌿</span>
            <p className="font-display text-xl">{activity.title}</p>
            <span className="text-xs text-white/60">EVNIVA Experiences</span>
          </div>
        )}

        {/* Availability Badge */}
        <span className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/25 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-lg backdrop-blur-md">
          <span
            className={`h-2 w-2 shrink-0 rounded-full shadow-sm ${availabilityColor}`}
          />
          {availabilityLabels[activity.availability]}
        </span>

        {/* Rating */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-evniva-teal/90 px-3 py-1.5 text-xs font-bold text-white">
          <Star size={13} fill="currentColor" className="text-evniva-coral" />
          {activity.rating.toFixed(1)}
        </div>
      </div>

      {/* Activity Information */}
      <div className="p-4">
        <p className="text-[10px] font-bold uppercase tracking-wide text-evniva-coral">
          {activity.category}
        </p>

        <h3 className="mt-1.5 line-clamp-2 min-h-11 font-display text-lg leading-snug text-evniva-text">
          {activity.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-xs leading-5 text-evniva-muted">
          {activity.description}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-evniva-muted">
          <span className="flex items-center gap-1.5">
            <Clock3 size={13} />
            {activity.duration}
          </span>

          <span className="flex items-center gap-1.5">
            <MapPin size={13} className="text-evniva-coral" />
            {activity.location}
          </span>
        </div>

        {/* Bottom Section */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-evniva-teal/10 pt-3">
          <div>
            <p className="text-[10px] text-evniva-muted">Starting from</p>

            <p className="mt-0.5 text-base font-extrabold text-evniva-teal">
              ₹{activity.price}
            </p>
          </div>

          {activity.availability === "sold-out" ? (
            <button
              type="button"
              disabled
              className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full bg-evniva-muted px-4 py-2 text-xs font-bold text-white"
            >
              <Ticket size={13} />
              View Details
            </button>
          ) : (
            <Link
              to={`/experiences/activities/${activity.id}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-evniva-coral px-4 py-2 text-xs font-bold text-white transition hover:bg-evniva-coral-hover"
            >
              <Ticket size={13} />
              View Details
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};

export default ActivityCard;
