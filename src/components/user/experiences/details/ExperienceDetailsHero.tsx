import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, MapPin, Star } from "lucide-react";

import type { ExperienceDetailsHeroProps } from "../../../../types/interfaces/user/experienceDetails";

const ExperienceDetailsHero: React.FC<ExperienceDetailsHeroProps> = ({
  title,
  category,
  experienceType,
  location,
  rating,
  reviews,
  image,
}) => {
  const isMovie = experienceType === "Movies";

  return (
    <section className="relative bg-evniva-cream px-5 pb-12 pt-16 sm:px-6 sm:pb-16 lg:px-8 lg:pt-18">
      <div className="mx-auto max-w-7xl">
        {/* Experience Heading */}
        <div className="mb-7">
          <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="h-0.5 w-8 shrink-0 rounded-full bg-evniva-coral" />

              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-evniva-muted">
                {category} {isMovie ? "Movie Experience" : "Experience"}
              </span>
            </div>

            <Link
              to={`/experiences/${experienceType.toLowerCase()}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-evniva-teal/15 bg-evniva-card px-4 py-2.5 text-xs font-bold text-evniva-teal shadow-sm transition-all duration-300 hover:border-evniva-coral hover:bg-evniva-coral hover:text-white sm:px-5 sm:text-sm"
            >
              <ArrowLeft size={16} />
              Back to {experienceType}
            </Link>
          </div>

          <h1 className="mt-4 font-display text-3xl leading-tight text-evniva-text sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="flex items-center gap-1.5 text-sm text-evniva-muted">
              <MapPin size={16} className="text-evniva-coral" />
              {location}
            </span>

            <span className="flex items-center gap-1.5 text-sm text-evniva-text">
              <Star size={16} className="fill-evniva-coral text-evniva-coral" />
              <span className="font-bold">{rating}</span>
              <span className="text-evniva-muted">({reviews} reviews)</span>
            </span>
          </div>
        </div>

        {/* Main Experience Image */}
        <div className="group relative h-[280px] overflow-hidden rounded-2xl sm:h-[380px] lg:h-[440px]">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />

          <div className="absolute inset-0 bg-linear-to-t from-evniva-teal/35 via-transparent to-transparent" />

          <span className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-evniva-teal/65 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md sm:bottom-7 sm:left-7">
            Explore this experience
          </span>
        </div>
      </div>
    </section>
  );
};

export default ExperienceDetailsHero;
