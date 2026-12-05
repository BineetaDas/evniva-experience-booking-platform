import React, { useState } from "react";

import { liveEvents } from "../../../../services/json/liveEvents";
import LiveEventCard from "./LiveEventCard";

import ExperienceCategoryChips from "../common/ExperienceCategoryChips";
import ExperienceCount from "../common/ExperienceCount";
import ExperienceGrid from "../common/ExperienceGrid";

const eventCategories = [
  "All Events",
  "Music Shows",
  "Comedy Shows",
  "Festivals",
  "Workshops",
  "Talks & Seminars",
  "Conferences",
  "Meetups",
  "Exhibitions",
  "Online Events",
];

const LiveEventList: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Events");

  return (
    <section id="live-events-section" className="scroll-mt-20">
      {/* Category Chips */}
      <ExperienceCategoryChips
        categories={eventCategories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Event Count */}
      <ExperienceCount count={liveEvents.length} label="Events" />

      {/* Event Cards */}
      <ExperienceGrid>
        {liveEvents.map((event) => (
          <LiveEventCard key={event.id} event={event} />
        ))}
      </ExperienceGrid>
    </section>
  );
};

export default LiveEventList;
