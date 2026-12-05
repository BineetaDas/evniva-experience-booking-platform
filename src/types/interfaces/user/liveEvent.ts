export interface LiveEvent {
  id: number;
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  venue?: string;
  price: number;
  rating: number;
  image: string;
  badge?: string;
  description: string;
  detailsDescription?: string;
  highlights?: string[];
  availability: string;

  organizer?: string;
  performers?: {
    name: string;
    role: string;
    image?: string;
  }[];
}
