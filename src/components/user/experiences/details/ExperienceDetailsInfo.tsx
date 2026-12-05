import React from "react";
import {
  Clock3,
  Languages,
  CalendarCheck,
  CalendarDays,
  Users,
  UserCheck,
  Shirt,
  CloudSun,
  Monitor,
  MapPin,
  Ticket,
} from "lucide-react";

import type { ExperienceDetailsInfoProps } from "../../../../types/interfaces/user/experienceDetails";

const ExperienceDetailsInfo: React.FC<ExperienceDetailsInfoProps> = ({
  description,
  duration,
  language,
  availability,
  category,
  extraDetails = [],
}) => {
  const commonDetails = [
    {
      label: "Duration",
      value: duration,
      icon: Clock3,
    },
    {
      label: "Language",
      value: language,
      icon: Languages,
    },
    {
      label: "Availability",
      value: availability,
      icon: Ticket,
    },
  ];

  const categoryIcons = {
    Movies: [UserCheck, Monitor],
    Activities: [Users, UserCheck, Shirt, CloudSun],
    Plays: [UserCheck, MapPin],
    Events: [CalendarCheck, Ticket, Clock3, MapPin],
  };

  const details = [
    ...commonDetails,
    ...extraDetails.map((detail) => ({
      ...detail,
      icon:
        detail.label === "Date"
          ? CalendarDays
          : categoryIcons[category][
              extraDetails.indexOf(detail) % categoryIcons[category].length
            ],
    })),
  ];

  return (
    <section className="rounded-2xl border border-evniva-teal/10 bg-evniva-card p-5 sm:p-7">
      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-evniva-coral">
        About the Experience
      </p>

      <h2 className="mt-2 font-display text-2xl text-evniva-text sm:text-3xl">
        Get to Know This Experience
      </h2>

      <p className="mt-4 text-sm leading-7 text-evniva-muted">{description}</p>

      <div className="mt-7 border-t border-evniva-teal/10 pt-6">
        <h3 className="font-display text-xl text-evniva-text">Good to Know</h3>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {details.map((detail, index) => {
            const Icon = detail.icon;

            return (
              <div
                key={`${detail.label}-${index}`}
                className="flex items-start gap-3"
              >
                <Icon size={19} className="mt-0.5 shrink-0 text-evniva-coral" />

                <div>
                  <p className="text-xs text-evniva-muted">{detail.label}</p>

                  <p className="mt-1 text-sm font-semibold text-evniva-text">
                    {detail.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceDetailsInfo;
