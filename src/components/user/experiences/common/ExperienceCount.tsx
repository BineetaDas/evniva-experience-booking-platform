
import React from "react";

interface ExperienceCountProps {
  count: number;
  label: string;
}

const ExperienceCount: React.FC<ExperienceCountProps> = ({
  count,
  label,
}) => {
  return (
    <div className="mb-6 flex justify-end">
      <span className="inline-flex items-center gap-2 rounded-full border border-evniva-coral/20 bg-evniva-coral/5 px-3.5 py-2 text-xs font-semibold text-evniva-text">
        <span className="h-1.5 w-1.5 rounded-full bg-evniva-coral" />
        <span>{count}</span>
        <span className="text-evniva-muted">{label}</span>
      </span>
    </div>
  );
};

export default ExperienceCount;
