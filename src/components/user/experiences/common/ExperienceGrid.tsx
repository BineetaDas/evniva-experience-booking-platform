import React from "react";

interface ExperienceGridProps {
  children: React.ReactNode;
}

const ExperienceGrid: React.FC<ExperienceGridProps> = ({ children }) => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {children}
    </div>
  );
};

export default ExperienceGrid;
