import React, { useState } from "react";

import { plays } from "../../../../services/json/plays";
import PlayCard from "./PlayCard";

import ExperienceCategoryChips from "../common/ExperienceCategoryChips";
import ExperienceCount from "../common/ExperienceCount";
import ExperienceGrid from "../common/ExperienceGrid";

const playCategories = [
  "All Plays",
  "Drama",
  "Comedy",
  "Mystery",
  "Thriller",
  "Romance",
  "Fantasy",
];

const PlayList: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Plays");

  return (
    <section className="min-w-0 scroll-mt-20">
      {/* Category Chips */}
      <ExperienceCategoryChips
        categories={playCategories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Play Count */}
      <ExperienceCount count={plays.length} label="Plays" />

      {/* Play Cards */}
      <ExperienceGrid>
        {plays.map((play) => (
          <PlayCard key={play.id} play={play} />
        ))}
      </ExperienceGrid>
    </section>
  );
};

export default PlayList;
