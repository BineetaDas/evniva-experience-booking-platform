import React from "react";

interface ExperienceCategoryChipsProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const ExperienceCategoryChips: React.FC<ExperienceCategoryChipsProps> = ({
  categories,
  selectedCategory,
  onCategoryChange,
}) => {
  return (
    <div className="mb-7 flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onCategoryChange(category)}
          className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-bold transition-all duration-200 ${
            selectedCategory === category
              ? "border-evniva-coral/60 bg-evniva-coral/5 text-evniva-teal"
              : "border-evniva-teal/10 bg-white text-evniva-muted hover:border-evniva-coral/60 hover:bg-evniva-coral/5 hover:text-evniva-teal"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default ExperienceCategoryChips;
