import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import moviesImage from "../../../assets/images/movies.png";
import eventsImage from "../../../assets/images/events.jpg";
import playsImage from "../../../assets/images/plays.jpg";
import activitiesImage from "../../../assets/images/activities.jpg";

const categories = [
  {
    title: "Movies",
    description: "Big-screen stories and cinematic moments.",
    image: moviesImage,
    path: "/experiences/movies",
  },
  {
    title: "Live Events",
    description: "Music, crowds and moments worth sharing.",
    image: eventsImage,
    path: "/experiences/events",
  },
  {
    title: "Plays & Theatre",
    description: "Feel the magic of stories told live on stage.",
    image: playsImage,
    path: "/experiences/plays",
  },
  {
    title: "Activities",
    description: "Try something new and make your day different.",
    image: activitiesImage,
    path: "/experiences/activities",
  },
];

const ExperienceCategories = () => {
  return (
    <section
      id="experiences-section"
      className="mt-2 scroll-mt-20 bg-evniva-teal px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />

              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/55">
                What you can explore
              </span>
            </div>

            <h2 className="max-w-2xl font-display text-3xl leading-tight text-white sm:text-4xl">
              Find your kind of{" "}
              <span className="italic text-evniva-coral">experience.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-white/55 sm:leading-7">
            From the big screen to live stages and hands-on activities, your
            next memorable moment is waiting to be discovered.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((item) => (
            <Link
              key={item.title}
              to={item.path}
              className="group relative min-h-75 overflow-hidden rounded-[9px] border border-white/10 bg-white/4 sm:min-h-85"
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-black/5 transition-all duration-300 group-hover:from-black/95 group-hover:via-black/40" />

              <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors duration-300 group-hover:border-evniva-coral group-hover:bg-evniva-coral">
                  <ArrowRight
                    size={16}
                    className="-rotate-45 transition-transform duration-300 group-hover:rotate-0"
                  />
                </div>

                <h3 className="font-display text-2xl leading-tight text-white">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-white/65">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceCategories;
