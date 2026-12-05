import { Heart, Sparkles, Ticket } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Moments that matter",
    text: "The best plans become the stories we tell again and again.",
  },
  {
    icon: Sparkles,
    title: "Discover more",
    text: "From familiar favourites to something completely new, there is always more to explore.",
  },
  {
    icon: Ticket,
    title: "Simple booking",
    text: "Finding your next experience should feel clear, easy and enjoyable.",
  },
];

const OurMission = () => {
  return (
    <section className="bg-evniva-cream px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />

            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-evniva-muted">
              What matters to us
            </span>

            <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />
          </div>

          <h2 className="font-display text-3xl leading-tight text-evniva-text sm:text-4xl">
            Every plan should feel{" "}
            <span className="italic text-evniva-coral">special.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-evniva-muted">
            The little details matter. We want discovering and planning an
            experience to feel just as good as the moment itself.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }, index) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-[9px] border border-evniva-teal/10 bg-evniva-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-evniva-coral/40 hover:shadow-[0_16px_35px_rgba(6,39,42,0.08)] sm:p-8"
            >
              <span className="absolute right-5 top-4 font-display text-4xl text-evniva-teal/6">
                0{index + 1}
              </span>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-evniva-coral/20 bg-evniva-coral/10 text-evniva-coral transition-all duration-300 group-hover:bg-evniva-coral group-hover:text-white">
                <Icon size={21} strokeWidth={1.8} />
              </div>

              <h3 className="mt-6 font-display text-2xl text-evniva-text">
                {title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-evniva-muted">
                {text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurMission;