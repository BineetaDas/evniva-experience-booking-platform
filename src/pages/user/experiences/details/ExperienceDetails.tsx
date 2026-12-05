import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

import { Users, UserRound, Clapperboard } from "lucide-react";

import ExperienceDetailsHero from "../../../../components/user/experiences/details/ExperienceDetailsHero";
import ExperienceDetailsInfo from "../../../../components/user/experiences/details/ExperienceDetailsInfo";
import ExperienceHighlights from "../../../../components/user/experiences/details/ExperienceHighlights";
import ExperienceBookingCard from "../../../../components/user/experiences/details/ExperienceBookingCard";
import YouMayAlsoLike from "../../../../components/user/experiences/details/YouMayAlsoLike";

import { activities } from "../../../../services/json/activities";
import { movies } from "../../../../services/json/movies";
import { plays } from "../../../../services/json/plays";
import { liveEvents } from "../../../../services/json/liveEvents";

const ExperienceDetails: React.FC = () => {
  const { category, id } = useParams<{
    category: string;
    id: string;
  }>();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [category, id]);

  const activity =
    category === "activities"
      ? activities.find((item) => String(item.id) === id)
      : undefined;

  const movie =
    category === "movies"
      ? movies.find((item) => String(item.id) === id)
      : undefined;

  const play =
    category === "plays"
      ? plays.find((item) => String(item.id) === id)
      : undefined;

  const liveEvent =
    category === "events"
      ? liveEvents.find((item) => String(item.id) === id)
      : undefined;

  const experience = activity || movie || play || liveEvent;

  if (!experience) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-evniva-cream px-5 pt-20">
        <div className="text-center">
          <h2 className="font-display text-3xl text-evniva-text">
            Experience Not Found
          </h2>
          <p className="mt-2 text-sm text-evniva-muted">
            Sorry, this experience is not available.
          </p>
        </div>
      </main>
    );
  }

  const isMovie = Boolean(movie);
  const isPlay = Boolean(play);
  const isLiveEvent = Boolean(liveEvent);

  const experienceType = isMovie
    ? "Movies"
    : isPlay
      ? "Plays"
      : isLiveEvent
        ? "Events"
        : "Activities";

  // EXPERIENCE LOCATION
  const experienceLocation = movie
    ? movie.locations.join(", ")
    : activity
      ? activity.location
      : play
        ? play.location
        : liveEvent?.location || "";

  // AVAILABILITY
  const availabilityText = activity
    ? {
        available: "Available",
        "few-left": "Limited Slots",
        "sold-out": "Sold Out",
      }[activity.availability]
    : movie?.status === "now-showing"
      ? "Now Showing"
      : movie
        ? "Coming Soon"
        : liveEvent
          ? liveEvent.availability === "Few Left"
            ? "Limited Slots"
            : liveEvent.availability
          : "Available";

  // EXTRA DETAILS
  const extraDetails = activity
    ? [
        { label: "Participants", value: activity.participants },
        { label: "Age Limit", value: activity.ageLimit },
        {
          label: "What to Bring",
          value:
            activity.extraDetails?.find(
              (detail) => detail.label === "What to Bring",
            )?.value || "Not Specified",
        },
        {
          label: "Weather",
          value:
            activity.extraDetails?.find((detail) => detail.label === "Weather")
              ?.value || "Not Applicable",
        },
        { label: "Date", value: activity.date },
      ]
    : movie
      ? [
          {
            label: "Release Date",
            value: movie.releaseDate || "Already Released",
          },
          {
            label: "Available Locations",
            value: movie.locations.join(", "),
          },
        ]
      : play
        ? [
            { label: "Performance Date", value: play.date },
            { label: "Venue", value: play.venue },
          ]
        : [
            { label: "Event Date", value: liveEvent!.date },
            { label: "Event Time", value: liveEvent!.time },
            {
              label: "Venue",
              value: liveEvent!.venue || liveEvent!.location,
            },
            {
              label: "Organizer",
              value: liveEvent!.organizer || "Not Specified",
            },
          ];

  // RELATED MOVIES
  const relatedMovies = movie
    ? movies
        .filter((item) => item.id !== movie.id && item.genre === movie.genre)
        .slice(0, 3)
    : [];

  // RELATED ACTIVITIES
  const relatedActivities = activity
    ? activities
        .filter(
          (item) =>
            item.id !== activity.id && item.category === activity.category,
        )
        .slice(0, 3)
    : [];

  // RELATED PLAYS
  const relatedPlays = play
    ? plays
        .filter(
          (item) => item.id !== play.id && item.category === play.category,
        )
        .slice(0, 3)
    : [];

  // RELATED LIVE EVENTS
  const relatedLiveEvents = liveEvent
    ? liveEvents
        .filter(
          (item) =>
            item.id !== liveEvent.id && item.category === liveEvent.category,
        )
        .slice(0, 3)
    : [];

  const castMembers = movie?.cast || play?.cast;
  const performers = liveEvent?.performers;

  return (
    <main className="min-h-screen bg-evniva-teal pt-20">
      <ExperienceDetailsHero
        title={experience.title}
        category={
          isMovie
            ? movie!.genre
            : isPlay
              ? play!.category
              : isLiveEvent
                ? liveEvent!.category
                : activity!.category
        }
        experienceType={experienceType}
        location={experienceLocation}
        rating={experience.rating}
        reviews={124}
        image={experience.image}
      />

      <section className="bg-evniva-cream px-5 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-10">
          <div className="flex min-w-0 flex-col gap-6">
            <ExperienceDetailsInfo
              description={
                experience.detailsDescription || experience.description
              }
              duration={
                activity?.duration ||
                movie?.duration ||
                play?.duration ||
                "Event"
              }
              language={
                activity?.language ||
                movie?.language ||
                play?.language ||
                "Multiple"
              }
              availability={availabilityText}
              category={experienceType}
              extraDetails={extraDetails}
            />

            {experience.highlights && experience.highlights.length > 0 && (
              <ExperienceHighlights highlights={experience.highlights} />
            )}

            {/* MOVIE AND PLAY CAST & CREW */}
            {(movie || play) &&
              (movie?.director ||
                movie?.producer ||
                play?.director ||
                play?.playwright ||
                (castMembers && castMembers.length > 0)) && (
                <section className="rounded-2xl border border-evniva-teal/10 bg-evniva-card p-6 sm:p-8">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-evniva-coral/10 text-evniva-coral">
                      <Users size={20} />
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-evniva-muted">
                        {isPlay ? "Behind the Play" : "Behind the Movie"}
                      </p>

                      <h2 className="font-display text-2xl text-evniva-text">
                        Cast & Crew
                      </h2>
                    </div>
                  </div>

                  {(movie?.director ||
                    movie?.producer ||
                    play?.director ||
                    play?.playwright) && (
                    <div className="mb-7 grid gap-4 sm:grid-cols-2">
                      {(movie?.director || play?.director) && (
                        <div className="rounded-xl bg-evniva-cream p-4">
                          <div className="mb-2 flex items-center gap-2 text-evniva-muted">
                            <Clapperboard size={16} />
                            <span className="text-xs font-semibold">
                              Director
                            </span>
                          </div>

                          <p className="text-sm font-bold text-evniva-text">
                            {movie?.director || play?.director}
                          </p>
                        </div>
                      )}

                      {(movie?.producer || play?.playwright) && (
                        <div className="rounded-xl bg-evniva-cream p-4">
                          <div className="mb-2 flex items-center gap-2 text-evniva-muted">
                            <UserRound size={16} />
                            <span className="text-xs font-semibold">
                              {isPlay ? "Playwright" : "Producer"}
                            </span>
                          </div>

                          <p className="text-sm font-bold text-evniva-text">
                            {movie?.producer || play?.playwright}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {castMembers && castMembers.length > 0 && (
                    <div>
                      <h3 className="mb-4 text-sm font-bold text-evniva-text">
                        Main Cast
                      </h3>

                      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                        {castMembers.map((member, index) => (
                          <div
                            key={`${member.name}-${index}`}
                            className="rounded-xl border border-evniva-teal/10 bg-white p-3 text-center"
                          >
                            {member.image ? (
                              <img
                                src={member.image}
                                alt={member.name}
                                className="mx-auto h-20 w-20 rounded-full object-cover"
                              />
                            ) : (
                              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-evniva-teal text-2xl font-bold text-evniva-white">
                                {member.name.charAt(0).toUpperCase()}
                              </div>
                            )}

                            <h4 className="mt-3 text-sm font-bold text-evniva-text">
                              {member.name}
                            </h4>

                            <p className="mt-1 text-xs text-evniva-muted">
                              {member.role}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              )}

            {/* LIVE EVENT ORGANIZER & PERFORMERS */}
            {liveEvent &&
              (liveEvent.organizer ||
                (performers && performers.length > 0)) && (
                <section className="rounded-2xl border border-evniva-teal/10 bg-evniva-card p-6 sm:p-8">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-evniva-coral/10 text-evniva-coral">
                      <Users size={20} />
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-evniva-muted">
                        Event Team
                      </p>

                      <h2 className="font-display text-2xl text-evniva-text">
                        Organizer & Performers
                      </h2>
                    </div>
                  </div>

                  {liveEvent.organizer && (
                    <div className="mb-6 rounded-xl bg-evniva-cream p-4">
                      <div className="mb-2 flex items-center gap-2 text-evniva-muted">
                        <UserRound size={16} />
                        <span className="text-xs font-semibold">
                          Organized By
                        </span>
                      </div>

                      <p className="text-sm font-bold text-evniva-text">
                        {liveEvent.organizer}
                      </p>
                    </div>
                  )}

                  {performers && performers.length > 0 && (
                    <div>
                      <h3 className="mb-4 text-sm font-bold text-evniva-text">
                        {liveEvent.category === "Music Shows"
                          ? "Artists & Performers"
                          : "Speakers & Participants"}
                      </h3>

                      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                        {performers.map((performer, index) => (
                          <div
                            key={`${performer.name}-${index}`}
                            className="rounded-xl border border-evniva-teal/10 bg-white p-3 text-center"
                          >
                            {performer.image ? (
                              <img
                                src={performer.image}
                                alt={performer.name}
                                className="mx-auto h-20 w-20 rounded-full object-cover"
                              />
                            ) : (
                              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-evniva-teal text-2xl font-bold text-evniva-white">
                                {performer.name.charAt(0).toUpperCase()}
                              </div>
                            )}

                            <h4 className="mt-3 text-sm font-bold text-evniva-text">
                              {performer.name}
                            </h4>

                            <p className="mt-1 text-xs text-evniva-muted">
                              {performer.role}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              )}

            {/* YOU MAY ALSO LIKE */}
            <YouMayAlsoLike
              movies={relatedMovies}
              activities={relatedActivities}
              plays={relatedPlays}
              liveEvents={relatedLiveEvents}
            />
          </div>

          <aside className="w-full lg:sticky lg:top-28">
            <ExperienceBookingCard
              price={experience.price}
              priceLabel={
                isMovie || isPlay || isLiveEvent ? "/ ticket" : "/ person"
              }
              availability={availabilityText}
            />
          </aside>
        </div>
      </section>
    </main>
  );
};

export default ExperienceDetails;
