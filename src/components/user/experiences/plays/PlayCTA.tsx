import React from "react";
import { ArrowRight, Theater } from "lucide-react";

const PlayCTA: React.FC = () => {
  return (
    <section className="bg-evniva-cream px-5 pb-14 pt-4 sm:px-6 sm:pb-16 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-evniva-teal via-[#0b383a] to-[#164448] px-6 py-9 sm:px-10 sm:py-11 lg:px-14">
        {/* Subtle gradient glow */}
        <div className="pointer-events-none absolute -right-16 -top-24 h-56 w-56 rounded-full bg-evniva-coral/10 blur-3xl" />

        <div className="relative flex flex-col items-start justify-between gap-7 sm:flex-row sm:items-center">
          {/* Content */}
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-evniva-coral">
              <Theater size={16} />
              Your Next Theatre Experience
            </div>

            <h2 className="font-display text-3xl leading-tight text-white sm:text-4xl">
              Every Great Story Comes{" "}
              <span className="text-evniva-coral">Alive.</span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-white/65 sm:text-base">
              Discover captivating performances and make your theatre moments
              unforgettable with EVNIVA.
            </p>
          </div>

          {/* Button */}
          <a
            href="#plays-section"
            className="group inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-evniva-coral px-5 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-evniva-coral-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Explore Plays
            <ArrowRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default PlayCTA;
