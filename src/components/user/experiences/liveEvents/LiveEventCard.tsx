import React from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays, Clock3, MapPin, Ticket } from "lucide-react";

import type { LiveEvent } from "../../../../types/interfaces/user/liveEvent";

interface LiveEventCardProps {
  event: LiveEvent;
}

const LiveEventCard: React.FC<LiveEventCardProps> = ({ event }) => {
  const navigate = useNavigate();

  const availabilityColor =
    event.availability.toLowerCase() === "available"
      ? "bg-emerald-400"
      : event.availability.toLowerCase() === "few left"
        ? "bg-orange-400"
        : "bg-gray-300";

  const handleViewDetails = () => {
    navigate(`/experiences/events/${event.id}`);
  };

  return (
    <article className="group overflow-hidden rounded-[20px] border border-evniva-teal/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Event Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-evniva-teal/5">
        <img
          src={event.image}
          alt={event.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Glass Availability Badge */}
        {event.availability && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/25 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-lg backdrop-blur-md">
            <span
              className={`h-2 w-2 shrink-0 rounded-full shadow-sm ${availabilityColor}`}
            />
            {event.availability}
          </span>
        )}
      </div>

      {/* Event Information */}
      <div className="p-4">
        <p className="text-[11px] font-bold uppercase tracking-wide text-evniva-coral">
          {event.category}
        </p>

        <h3 className="mt-1.5 line-clamp-2 min-h-12 font-display text-xl leading-snug text-evniva-text">
          {event.title}
        </h3>

        <div className="mt-3 flex flex-col gap-2 text-xs text-evniva-muted">
          <span className="flex items-center gap-1.5">
            <CalendarDays size={14} className="shrink-0 text-evniva-coral" />
            {event.date}
          </span>

          <span className="flex items-center gap-1.5">
            <Clock3 size={14} className="shrink-0 text-evniva-coral" />
            {event.time}
          </span>

          <span className="flex items-center gap-1.5">
            <MapPin size={14} className="shrink-0 text-evniva-coral" />
            <span className="line-clamp-1">{event.location}</span>
          </span>
        </div>

        {/* Price and Action */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-evniva-teal/10 pt-3">
          <div>
            <p className="text-[11px] text-evniva-muted">Starting from</p>
            <p className="mt-0.5 text-lg font-extrabold text-evniva-teal">
              ₹{event.price}
            </p>
          </div>

          <button
            type="button"
            onClick={handleViewDetails}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-evniva-coral px-4 py-2.5 text-xs font-bold text-white transition hover:bg-evniva-coral-hover sm:text-sm"
          >
            <Ticket size={14} />
            View Details
          </button>
        </div>
      </div>
    </article>
  );
};

export default LiveEventCard;
