import React from "react";

import ActivityCTA from "../../../../components/user/experiences/activities/ActivityCTA";
import ActivityFilters from "../../../../components/user/experiences/activities/ActivityFilters";
import ActivityHero from "../../../../components/user/experiences/activities/ActivityHero";
import ActivityList from "../../../../components/user/experiences/activities/ActivityList";

import ExperienceLayout from "../../../../components/user/experiences/common/ExperienceLayout";

const Activities: React.FC = () => {
  return (
    <main className="min-h-screen bg-evniva-cream">
      {/* Hero */}
      <ActivityHero />

      {/* Activities Content */}
      <ExperienceLayout
        sectionId="activities-section"
        eyebrow="Discover something extraordinary"
        title="Explore exciting"
        highlight="experiences & activities."
        searchPlaceholder="Search activities..."
        filters={<ActivityFilters />}
      >
        <ActivityList />
      </ExperienceLayout>

      {/* CTA */}
      <ActivityCTA />
    </main>
  );
};

export default Activities;
