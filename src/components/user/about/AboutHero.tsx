import { ArrowRight, BookOpen } from "lucide-react";

// import heroImage from "../../assets/images/hero.png";

const AboutHero = () => {
  const handleStoryScroll = () => {
    document.getElementById("our-story")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="relative flex min-h-130 items-center justify-center overflow-hidden bg-evniva-teal px-4 py-20 sm:min-h-140 sm:px-6 sm:py-24 lg:min-h-150">
      {/* ================= HERO IMAGE ================= */}
      <img
        src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=2000&q=85"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center brightness-[0.78] saturate-[0.9]"
      />

      {/* ================= HERO IMAGE TREATMENT ================= */}
      <div className="absolute inset-0 bg-evniva-teal/35" />

      <div className="absolute inset-0 bg-black/10" />

      <div className="absolute inset-0 bg-linear-to-r from-[#06272A]/55 via-[#06272A]/20 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-[#06272A]/75 via-[#06272A]/30 to-transparent" />

      {/* ================= CENTER CONTENT ================= */}
      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        {/* Eyebrow */}
        <div className="mb-5 flex items-center justify-center gap-3 sm:mb-6">
          <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />

          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/75">
            Get to Know EVNIVA
          </span>

          <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />
        </div>

        {/* Main Heading */}
        <h1 className="mx-auto max-w-3xl font-display text-4xl leading-[1.05] text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Life is better when
          <span className="mt-2 block italic text-evniva-coral">
            you experience more.
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-white/70 sm:mt-6 sm:text-base sm:leading-7">
          Discover unique experiences, explore your passions, and create
          memories that stay with you. At EVNIVA, every moment is an opportunity
          to experience something unforgettable.
        </p>

        {/* ================= ACTION BUTTONS ================= */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:mt-8">
          {/* Explore Experiences */}
          <button
            type="button"
            onClick={() => {
              document.getElementById("experiences-section")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
            className="group relative inline-flex h-12 w-[205px] cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap rounded-full bg-evniva-coral px-6 text-sm font-bold text-white shadow-[0_8px_25px_rgba(251,113,133,0.22)] transition-all duration-300 hover:bg-evniva-coral-hover hover:shadow-[0_12px_30px_rgba(251,113,133,0.32)]"
          >
            <span className="relative z-10 flex items-center justify-center gap-2 whitespace-nowrap">
              Explore Experiences
              <ArrowRight
                size={16}
                strokeWidth={2}
                className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>

            <span className="absolute inset-y-0 -left-12 w-8 rotate-12 bg-white/40 blur-sm transition-all duration-500 group-hover:left-[115%]" />
          </button>

          {/* Our Story */}
          <button
            type="button"
            onClick={handleStoryScroll}
            className="group relative inline-flex h-12 w-51.25 cursor-pointer items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full border border-white/20 bg-white/8 px-6 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-white/30 hover:bg-white/13"
          >
            <span className="absolute inset-y-0 -left-10 w-7 rotate-12 bg-white/20 blur-sm transition-all duration-500 group-hover:left-[115%]" />

            <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/8">
              <BookOpen size={14} strokeWidth={1.8} />
            </span>

            <span className="relative z-10 whitespace-nowrap">Our Story</span>

            <ArrowRight
              size={15}
              className="relative z-10 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
