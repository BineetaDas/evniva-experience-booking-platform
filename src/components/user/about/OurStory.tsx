import { CheckCircle2, Sparkles } from "lucide-react";
import eventsImage from "../../../assets/images/events.jpg";

const OurStory = () => {
  return (
    <section
      id="our-story"
      className="scroll-mt-20 bg-evniva-cream px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="relative">
          <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-[9px] border-l-2 border-t-2 border-evniva-coral sm:-left-5 sm:-top-5" />

          <img
            src={eventsImage}
            alt="A live event filled with energy and excitement"
            className="relative h-75 w-full rounded-[9px] object-cover sm:h-102.5"
          />

          <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-[9px] bg-evniva-teal px-5 py-4 shadow-[0_18px_40px_rgba(6,39,42,0.2)] sm:right-7">
            <Sparkles size={22} className="text-evniva-coral" />

            <div>
              <p className="font-display text-lg text-white">
                Your next story
              </p>

              <p className="text-[11px] text-white/50">
                Starts with an experience
              </p>
            </div>
          </div>
        </div>

        <div className="pt-3 lg:pt-0">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />

            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-evniva-muted">
              Our Story
            </span>
          </div>

          <h2 className="max-w-xl font-display text-3xl leading-tight text-evniva-text sm:text-4xl">
            More than a booking platform.{" "}
            <span className="italic text-evniva-coral">
              A way to experience life.
            </span>
          </h2>

          <p className="mt-6 text-sm leading-7 text-evniva-muted sm:text-[15px] sm:leading-8">
            Some of the best memories begin with a simple plan: a movie with
            friends, a night of live music, a story on stage or an activity you
            have never tried before. EVNIVA is built around those moments.
          </p>

          <p className="mt-4 text-sm leading-7 text-evniva-muted sm:text-[15px] sm:leading-8">
            We bring different kinds of experiences into one place, making it
            easier to explore your options, find something that fits your plans
            and get ready for your next outing.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-evniva-text">
              <CheckCircle2 size={17} className="shrink-0 text-evniva-coral" />
              Explore with ease
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-evniva-text">
              <CheckCircle2 size={17} className="shrink-0 text-evniva-coral" />
              Make time for memories
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;