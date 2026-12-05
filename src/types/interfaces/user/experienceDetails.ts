export interface ExperienceDetailsHeroProps {
  title: string;
  category: string;
  experienceType: "Movies" | "Activities" | "Plays" | "Events";
  location: string;
  rating: number;
  reviews: number;
  image: string;
}

export interface ExperienceDetailsInfoProps {
  description: string;
  duration: string;
  language: string;
  availability: string;
  category: "Movies" | "Activities" | "Plays" | "Events";
  extraDetails?: {
    label: string;
    value: string;
  }[];
}

export interface ExperienceHighlightsProps {
  highlights: string[];
}

export interface ExperienceBookingCardProps {
  price: number;
  priceLabel: string;
  availability: string;
}
