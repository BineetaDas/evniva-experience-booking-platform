import React, { useState } from "react";

import { activities } from "../../../../services/json/activities";
import ActivityCard from "./ActivityCard";

import ExperienceCategoryChips from "../common/ExperienceCategoryChips";
import ExperienceCount from "../common/ExperienceCount";
import ExperienceGrid from "../common/ExperienceGrid";

const activityCategories = [
  "All Activities",
  "Adventure",
  "Wellness",
  "Creative Workshops",
  "Fun & Recreation",
];

const ActivityList: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Activities");

  return (
    <section className="w-full">
      {/* Category Chips */}
      <ExperienceCategoryChips
        categories={activityCategories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Activity Count */}
      <ExperienceCount count={activities.length} label="Activities" />

      {/* Activity Cards */}
      <ExperienceGrid>
        {activities.map((activity) => (
          <ActivityCard key={activity.id} activity={activity} />
        ))}
      </ExperienceGrid>
    </section>
  );
};

export default ActivityList;
