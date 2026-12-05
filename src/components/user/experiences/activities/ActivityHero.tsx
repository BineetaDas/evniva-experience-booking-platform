import React from "react";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";

const ActivityHero: React.FC = () => {
  const handleExplore = () => {
    document.getElementById("activities-section")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="relative flex min-h-[480px] items-center justify-center overflow-hidden bg-evniva-teal px-5 py-20 sm:min-h-[540px] sm:px-6 lg:min-h-[600px] lg:px-8">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-evniva-teal/65 via-evniva-teal/60 to-evniva-teal/85" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Eyebrow */}
        <div className="mb-6 flex items-center gap-3">
          <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />

          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/80">
            Explore • Experience • Enjoy
          </span>

          <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />
        </div>

        {/* Main Heading */}
        <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Discover Experiences
          <br />
          <span className="italic text-evniva-coral">Beyond Ordinary.</span>
        </h1>

        {/* Description */}
        <p className="mt-6 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
          From thrilling adventures to creative workshops, find experiences that
          make every moment worth remembering.
        </p>

        {/* Action Buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:mt-8">
          {/* Explore Activities */}
          <button
            type="button"
            onClick={handleExplore}
            className="group relative inline-flex h-12 w-51.25 cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap rounded-full bg-evniva-coral px-6 text-sm font-bold text-white shadow-[0_8px_25px_rgba(251,113,133,0.22)] transition-all duration-300 hover:bg-evniva-coral-hover hover:shadow-[0_12px_30px_rgba(251,113,133,0.32)]"
          >
            <span className="relative z-10 flex items-center justify-center gap-2 whitespace-nowrap">
              Explore Activities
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

export default ActivityHero;
