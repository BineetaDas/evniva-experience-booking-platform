export interface Play {
  id: number;
  title: string;
  category: string;
  rating: number;
  duration: string;
  language: string;
  location: string;
  price: number;
  image: string;
  badge?: string;
  description: string;
  detailsDescription?: string;
  highlights?: string[];
  date: string;
  venue: string;

  director?: string;
  playwright?: string;
  cast?: {
    name: string;
    role: string;
    image?: string;
  }[];
}
