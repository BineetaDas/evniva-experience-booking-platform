import { useNavigate } from "react-router-dom";
import { CalendarDays, Clock3, MapPin, Star } from "lucide-react";
import type { Play } from "../../../../types/interfaces/user/play";

interface PlayCardProps {
  play: Play;
}

const PlayCard = ({ play }: PlayCardProps) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/experiences/plays/${play.id}`);
  };

  return (
    <article className="group overflow-hidden rounded-[20px] border border-evniva-teal/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Play Poster */}
      <div className="relative aspect-[4/4.5] overflow-hidden bg-evniva-teal/5">
        {play.image ? (
          <img
            src={play.image}
            alt={play.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 bg-linear-to-br from-evniva-teal to-[#16484b] p-5 text-center text-white">
            <span className="text-4xl">🎭</span>
            <p className="font-display text-2xl">{play.title}</p>
            <span className="text-xs text-white/60">EVNIVA Theatre</span>
          </div>
        )}

        {/* Play Badge */}
        {play.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-evniva-coral px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white">
            {play.badge}
          </span>
        )}

        {/* Rating */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-evniva-teal/90 px-3 py-1.5 text-xs font-bold text-white">
          <Star size={13} fill="currentColor" className="text-evniva-coral" />
          {play.rating.toFixed(1)}
        </div>
      </div>

      {/* Play Information */}
      <div className="p-4">
        <p className="text-[10px] font-bold uppercase tracking-wide text-evniva-coral">
          {play.category}
        </p>

        <h3 className="mt-1.5 line-clamp-2 min-h-11 font-display text-lg leading-snug text-evniva-text">
          {play.title}
        </h3>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-evniva-muted">
          <span className="flex items-center gap-1.5">
            <Clock3 size={13} />
            {play.duration}
          </span>

          <span>{play.language}</span>
        </div>

        {/* Venue */}
        <div className="mt-2.5 flex items-center gap-1.5 text-xs text-evniva-muted">
          <MapPin size={13} className="text-evniva-coral" />
          {play.venue}, {play.location}
        </div>

        {/* Show Date */}
        <div className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-evniva-teal">
          <CalendarDays size={13} className="text-evniva-coral" />
          Showing on {play.date}
        </div>

        {/* Bottom Section */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-evniva-teal/10 pt-3">
          <div>
            <p className="text-[10px] text-evniva-muted">Starting from</p>
            <p className="mt-0.5 text-base font-extrabold text-evniva-teal">
              ₹{play.price}
            </p>
          </div>

          <button
            type="button"
            onClick={handleViewDetails}
            className="cursor-pointer rounded-full bg-evniva-coral px-4 py-2 text-xs font-bold text-white transition hover:bg-evniva-coral-hover"
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
};

export default PlayCard;
