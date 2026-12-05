import React, { useState } from "react";

import { movies } from "../../../../services/json/movies";
import MovieCard from "./MovieCard";

import ExperienceCategoryChips from "../common/ExperienceCategoryChips";
import ExperienceCount from "../common/ExperienceCount";
import ExperienceGrid from "../common/ExperienceGrid";

type MovieStatus = "now-showing" | "coming-soon";

const movieGenres = [
  "All Movies",
  "Action",
  "Comedy",
  "Drama",
  "Thriller",
  "Romance",
  "Horror",
];

const MovieList: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MovieStatus>("now-showing");

  const [selectedGenre, setSelectedGenre] = useState("All Movies");

  const filteredMovies = movies.filter(
    (movie) =>
      movie.status === activeTab &&
      (selectedGenre === "All Movies" || movie.genre === selectedGenre),
  );

  return (
    <section id="movie-list-section" className="min-w-0 scroll-mt-20">
      {/* Genre Chips */}
      <ExperienceCategoryChips
        categories={movieGenres}
        selectedCategory={selectedGenre}
        onCategoryChange={setSelectedGenre}
      />

      {/* Movie Tabs */}
      <div className="mb-7 flex w-full max-w-md gap-2 rounded-xl bg-white p-1.5 shadow-sm">
        <button
          type="button"
          onClick={() => setActiveTab("now-showing")}
          className={`flex-1 cursor-pointer rounded-lg px-4 py-3 text-sm font-bold transition ${
            activeTab === "now-showing"
              ? "bg-evniva-teal text-white shadow-sm"
              : "text-evniva-muted hover:bg-evniva-cream"
          }`}
        >
          Now Showing
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("coming-soon")}
          className={`flex-1 cursor-pointer rounded-lg px-4 py-3 text-sm font-bold transition ${
            activeTab === "coming-soon"
              ? "bg-evniva-teal text-white shadow-sm"
              : "text-evniva-muted hover:bg-evniva-cream"
          }`}
        >
          Coming Soon
        </button>
      </div>

      {/* Movie Count */}
      <ExperienceCount count={filteredMovies.length} label="Movies" />

      {/* Movie Cards */}
      {filteredMovies.length > 0 ? (
        <ExperienceGrid>
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </ExperienceGrid>
      ) : (
        <div className="rounded-2xl border border-evniva-teal/10 bg-white px-5 py-12 text-center">
          <p className="font-display text-xl text-evniva-text">
            No movies found
          </p>

          <p className="mt-2 text-sm text-evniva-muted">
            Try selecting another genre.
          </p>
        </div>
      )}
    </section>
  );
};

export default MovieList;
