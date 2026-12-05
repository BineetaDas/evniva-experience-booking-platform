import React, { useState } from "react";

import LiveEventHero from "../../../../components/user/experiences/liveEvents/LiveEventHero";
import LiveEventFilters from "../../../../components/user/experiences/liveEvents/LiveEventFilters";
import LiveEventList from "../../../../components/user/experiences/liveEvents/LiveEventList";

import ExperienceLayout from "../../../../components/user/experiences/common/ExperienceLayout";

const LiveEvents: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <main className="bg-evniva-cream">
      {/* Hero */}
      <LiveEventHero />

      {/* Live Events Content */}
      <ExperienceLayout
        sectionId="live-events-list"
        eyebrow="Discover unforgettable moments"
        title="Find your next"
        highlight="live experience."
        searchPlaceholder="Search live events..."
        filters={<LiveEventFilters />}
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
      >
        <LiveEventList />
      </ExperienceLayout>
    </main>
  );
};

export default LiveEvents;
