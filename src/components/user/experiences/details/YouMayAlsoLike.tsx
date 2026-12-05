import React from "react";
import { Link } from "react-router-dom";
import { Clock3, MapPin, Star, ArrowRight } from "lucide-react";

import type { Movie } from "../../../../types/interfaces/user/movie";
import type { Activity } from "../../../../types/interfaces/user/activity";
import type { Play } from "../../../../types/interfaces/user/play";
import type { LiveEvent } from "../../../../types/interfaces/user/liveEvent";

interface YouMayAlsoLikeProps {
  movies?: Movie[];
  activities?: Activity[];
  plays?: Play[];
  liveEvents?: LiveEvent[];
}

const YouMayAlsoLike: React.FC<YouMayAlsoLikeProps> = ({
  movies = [],
  activities = [],
  plays = [],
  liveEvents = [],
}) => {
  const totalItems =
    movies.length + activities.length + plays.length + liveEvents.length;

  if (totalItems === 0) {
    return null;
  }

  const gridColumns =
    totalItems === 1
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : totalItems === 2
        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section className="rounded-2xl border border-evniva-teal/10 bg-evniva-card p-5 sm:p-7">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-evniva-coral">
          Explore More
        </p>

        <h2 className="mt-2 font-display text-2xl text-evniva-text">
          You May Also Like
        </h2>

        <p className="mt-2 text-sm leading-6 text-evniva-muted">
          Discover more experiences you might enjoy.
        </p>
      </div>

      <div className={`mt-5 grid ${gridColumns} gap-4`}>
        {/* RELATED MOVIES */}
        {movies.map((movie) => (
          <Link
            key={movie.id}
            to={`/experiences/movies/${movie.id}`}
            className="group overflow-hidden rounded-xl border border-evniva-teal/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-evniva-teal/5">
              <img
                src={movie.image}
                alt={movie.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-evniva-teal/90 px-2.5 py-1 text-xs font-semibold text-white">
                <Star
                  size={12}
                  className="fill-evniva-coral text-evniva-coral"
                />
                {movie.rating}
              </div>
            </div>

            <div className="p-3">
              <p className="text-[10px] font-bold uppercase tracking-wide text-evniva-coral">
                {movie.genre} Movie
              </p>

              <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-bold leading-snug text-evniva-text">
                {movie.title}
              </h3>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] text-evniva-muted">
                <span className="flex items-center gap-1">
                  <Clock3 size={12} />
                  {movie.duration}
                </span>

                <span className="flex items-center gap-1">
                  <MapPin size={12} />
                  {movie.locations[0]}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-evniva-teal/10 pt-3 text-xs font-bold text-evniva-teal">
                <span>View Details</span>
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </div>
            </div>
          </Link>
        ))}

        {/* RELATED ACTIVITIES */}
        {activities.map((activity) => (
          <Link
            key={activity.id}
            to={`/experiences/activities/${activity.id}`}
            className="group overflow-hidden rounded-xl border border-evniva-teal/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-evniva-teal/5">
              <img
                src={activity.image}
                alt={activity.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-evniva-teal/90 px-2.5 py-1 text-xs font-semibold text-white">
                <Star
                  size={12}
                  className="fill-evniva-coral text-evniva-coral"
                />
                {activity.rating}
              </div>
            </div>

            <div className="p-3">
              <p className="text-[10px] font-bold uppercase tracking-wide text-evniva-coral">
                {activity.category}
              </p>

              <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-bold leading-snug text-evniva-text">
                {activity.title}
              </h3>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] text-evniva-muted">
                <span className="flex items-center gap-1">
                  <Clock3 size={12} />
                  {activity.duration}
                </span>

                <span className="flex items-center gap-1">
                  <MapPin size={12} />
                  {activity.location}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-evniva-teal/10 pt-3 text-xs font-bold text-evniva-teal">
                <span>View Details</span>
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </div>
            </div>
          </Link>
        ))}

        {/* RELATED PLAYS */}
        {plays.map((play) => (
          <Link
            key={play.id}
            to={`/experiences/plays/${play.id}`}
            className="group overflow-hidden rounded-xl border border-evniva-teal/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-evniva-teal/5">
              <img
                src={play.image}
                alt={play.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-evniva-teal/90 px-2.5 py-1 text-xs font-semibold text-white">
                <Star
                  size={12}
                  className="fill-evniva-coral text-evniva-coral"
                />
                {play.rating}
              </div>
            </div>

            <div className="p-3">
              <p className="text-[10px] font-bold uppercase tracking-wide text-evniva-coral">
                {play.category} Theatre
              </p>

              <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-bold leading-snug text-evniva-text">
                {play.title}
              </h3>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] text-evniva-muted">
                <span className="flex items-center gap-1">
                  <Clock3 size={12} />
                  {play.duration}
                </span>

                <span className="flex items-center gap-1">
                  <MapPin size={12} />
                  {play.location}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-evniva-teal/10 pt-3 text-xs font-bold text-evniva-teal">
                <span>View Details</span>
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </div>
            </div>
          </Link>
        ))}

        {/* RELATED LIVE EVENTS */}
        {liveEvents.map((event) => (
          <Link
            key={event.id}
            to={`/experiences/events/${event.id}`}
            className="group overflow-hidden rounded-xl border border-evniva-teal/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-evniva-teal/5">
              <img
                src={event.image}
                alt={event.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-evniva-teal/90 px-2.5 py-1 text-xs font-semibold text-white">
                <Star
                  size={12}
                  className="fill-evniva-coral text-evniva-coral"
                />
                {event.rating}
              </div>
            </div>

            <div className="p-3">
              <p className="text-[10px] font-bold uppercase tracking-wide text-evniva-coral">
                {event.category}
              </p>

              <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-bold leading-snug text-evniva-text">
                {event.title}
              </h3>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] text-evniva-muted">
                <span className="flex items-center gap-1">
                  <Clock3 size={12} />
                  {event.time}
                </span>

                <span className="flex items-center gap-1">
                  <MapPin size={12} />
                  {event.location}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-evniva-teal/10 pt-3 text-xs font-bold text-evniva-teal">
                <span>View Details</span>
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default YouMayAlsoLike;
