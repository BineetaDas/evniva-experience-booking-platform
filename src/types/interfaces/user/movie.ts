export interface Movie {
  id: number;
  title: string;
  genre: string;
  rating: number;
  duration: string;
  language: string;
  locations: string[];
  price: number;
  image: string;
  badge?: string;
  description: string;
  detailsDescription?: string;
  highlights?: string[];
  status: "now-showing" | "coming-soon";
  releaseDate?: string;

  director?: string;
  producer?: string;
  cast?: {
    name: string;
    role: string;
    image?: string;
  }[];
}
