import React from "react";
import { CheckCircle2 } from "lucide-react";

import type { ExperienceHighlightsProps } from "../../../../types/interfaces/user/experienceDetails";

const ExperienceHighlights: React.FC<ExperienceHighlightsProps> = ({
  highlights,
}) => {
  return (
    <section className="rounded-2xl border border-evniva-teal/10 bg-evniva-card p-5 sm:p-7">
      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-evniva-coral">
        What Makes It Special
      </p>

      <h2 className="mt-2 font-display text-2xl text-evniva-text">
        Experience Highlights
      </h2>

      <ul className="mt-5 space-y-4">
        {highlights.map((highlight, index) => (
          <li
            key={index}
            className="flex items-start gap-3 text-sm leading-6 text-evniva-muted"
          >
            <CheckCircle2
              size={18}
              className="mt-1 shrink-0 text-evniva-coral"
            />
            {highlight}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ExperienceHighlights;
