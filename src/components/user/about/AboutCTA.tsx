import { ArrowRight, Heart, Sparkles, Users } from "lucide-react";
import { Link } from "react-router-dom";

const AboutCTA = () => {
  return (
    <section className="px-5 pb-16 sm:px-6 sm:pb-20 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[9px] bg-evniva-teal px-6 py-12 sm:px-10 sm:py-16 lg:px-16">
        <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full bg-evniva-coral/10 blur-3xl" />

        <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-linear-to-r from-transparent via-white/20 to-transparent" />

        <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />

              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/55">
                Your next chapter
              </span>
            </div>

            <h2 className="font-display text-3xl leading-tight text-white sm:text-4xl">
              Ready to make a memory?{" "}
              <span className="italic text-evniva-coral">Let’s go.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/55">
              Browse experiences, find what excites you and make room for a
              moment worth remembering.
            </p>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/45">
              <span className="flex items-center gap-2">
                <Sparkles size={14} className="text-evniva-coral" />
                Plan your next outing
              </span>

              <span className="flex items-center gap-2">
                <Heart size={14} className="text-evniva-coral" />
                Share the moment
              </span>

              <span className="flex items-center gap-2">
                <Users size={14} className="text-evniva-coral" />
                Make memories together
              </span>
            </div>
          </div>

          <Link
            to="/experiences"
            className="group relative inline-flex h-12 shrink-0 items-center justify-center gap-2 self-start overflow-hidden rounded-full bg-evniva-coral px-6 text-sm font-bold text-white transition-all duration-300 hover:bg-evniva-coral-hover md:self-center"
          >
            <span className="relative z-10">Browse Experiences</span>

            <ArrowRight
              size={16}
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
            />

            <span className="absolute inset-y-0 -left-12 w-8 rotate-12 bg-white/40 blur-sm transition-all duration-500 group-hover:left-[115%]" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutCTA;