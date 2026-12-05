import React from "react";

import PlayHero from "../../../../components/user/experiences/plays/PlayHero";
import PlayFilters from "../../../../components/user/experiences/plays/PlayFilters";
import PlayList from "../../../../components/user/experiences/plays/PlayList";
import PlayCTA from "../../../../components/user/experiences/plays/PlayCTA";

import ExperienceLayout from "../../../../components/user/experiences/common/ExperienceLayout";

const Plays: React.FC = () => {
  return (
    <main className="min-h-screen bg-evniva-cream">
      {/* Hero */}
      <PlayHero />

      {/* Plays Content */}
      <ExperienceLayout
        sectionId="plays-section"
        eyebrow="Discover the world of theatre"
        title="Explore captivating"
        highlight="plays & theatre."
        searchPlaceholder="Search plays..."
        filters={<PlayFilters />}
      >
        <PlayList />
      </ExperienceLayout>

      {/* CTA */}
      <PlayCTA />
    </main>
  );
};

export default Plays;
