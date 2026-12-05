export interface Activity {
  id: number;
  title: string;
  category: string;
  rating: number;
  duration: string;
  location: string;
  price: number;
  image: string;
  badge?: string;
  description: string;
  detailsDescription?: string;
  highlights?: string[];
  extraDetails?: {
    label: string;
    value: string;
  }[];
  language: string;
  participants: string;
  ageLimit: string;
  date: string;
  availability: "available" | "few-left" | "sold-out";
}
