import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";

const LiveEventHero = () => {
  return (
    <section className="relative flex min-h-130 items-center justify-center overflow-hidden bg-evniva-teal px-4 py-16 sm:min-h-140 sm:px-6 sm:py-20 lg:min-h-150">
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=2000&q=85"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Light Teal Overlay */}
      <div className="absolute inset-0 bg-evniva-teal/45" />

      {/* Subtle Gradient for Text Readability */}
      <div className="absolute inset-0 bg-linear-to-r from-[#06272A]/45 via-[#06272A]/10 to-transparent" />

      {/* Bottom Transition */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-[#06272A]/35" />

      {/* Center Content */}
      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        {/* Eyebrow */}
        <div className="mb-5 flex items-center justify-center gap-3 sm:mb-6">
          <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />

          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/75">
            Feel the Live Experience
          </span>

          <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />
        </div>

        {/* Main Heading */}
        <h1 className="mx-auto max-w-3xl font-display text-4xl leading-[1.08] text-white sm:text-5xl md:text-6xl">
          Live Moments.
          <span className="mt-2 block italic text-evniva-coral">
            Unforgettable Memories.
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-white/80 sm:mt-6 sm:text-base sm:leading-7">
          Discover exciting concerts, comedy shows, festivals and live
          performances. Find your next unforgettable experience with EVNIVA.
        </p>

        {/* Action Buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:mt-8">
          {/* Explore Live Events */}
          <button
            type="button"
            onClick={() => {
              document.getElementById("live-events-section")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
            className="group relative inline-flex h-12 w-51.25 cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap rounded-full bg-evniva-coral px-6 text-sm font-bold text-white shadow-[0_8px_25px_rgba(251,113,133,0.22)] transition-all duration-300 hover:bg-evniva-coral-hover hover:shadow-[0_12px_30px_rgba(251,113,133,0.32)]"
          >
            <span className="relative z-10 flex items-center justify-center gap-2 whitespace-nowrap">
              Explore Events
              <ArrowRight
                size={16}
                strokeWidth={2}
                className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>

            <span className="absolute inset-y-0 -left-12 w-8 rotate-12 bg-white/40 blur-sm transition-all duration-500 group-hover:left-[115%]" />
          </button>

          {/* Discover EVNIVA */}
          <Link
            to="/about"
            className="group relative inline-flex h-12 w-51.25 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full border border-white/20 bg-white/8 px-6 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-white/30 hover:bg-white/13"
          >
            <span className="absolute inset-y-0 -left-10 w-7 rotate-12 bg-white/20 blur-sm transition-all duration-500 group-hover:left-[115%]" />

            <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/8">
              <Play size={14} strokeWidth={1.8} />
            </span>

            <span className="relative z-10 whitespace-nowrap">
              Discover EVNIVA
            </span>

            <ArrowRight
              size={15}
              className="relative z-10 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LiveEventHero;
