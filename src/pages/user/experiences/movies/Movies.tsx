import React from "react";

import MovieCTA from "../../../../components/user/experiences/movies/MovieCTA";
import MovieFilters from "../../../../components/user/experiences/movies/MovieFilters";
import MovieHero from "../../../../components/user/experiences/movies/MovieHero";
import MovieList from "../../../../components/user/experiences/movies/MovieList";
import ExperienceLayout from "../../../../components/user/experiences/common/ExperienceLayout";

const Movies: React.FC = () => {
  return (
    <main className="min-h-screen bg-evniva-cream">
      {/* Hero */}
      <MovieHero />

      {/* Movies Content */}
      <ExperienceLayout
        sectionId="movies-section"
        eyebrow="Find your next favourite"
        title="Explore your next"
        highlight="favourite movie."
        searchPlaceholder="Search movies..."
        filters={<MovieFilters />}
      >
        <MovieList />
      </ExperienceLayout>

      {/* CTA */}
      <MovieCTA />
    </main>
  );
};

export default Movies;
