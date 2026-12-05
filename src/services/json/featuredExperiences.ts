//
import type { Experience } from "../../types/interfaces/user/experience.interface";

import activitiesImage from "../../assets/images/mountain-adventure.jpg";

export const featuredExperiences: Experience[] = [
  {
    id: 1,
    title: "Kolkata Music Carnival 2026",
    description:
      "Experience an unforgettable evening of live music, amazing artists and energetic crowds.",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800",
    location: "Eco Park, Kolkata",
    category: "Events",
    date: "22 Nov 2026",
    time: "6:00 PM",
    rating: 4.8,
    reviews: 2409,
    price: 999,
  },
  {
    id: 2,
    title: "The Mousetrap",
    description:
      "A thrilling murder mystery where every guest has a secret and nobody is above suspicion.",
    image:
      "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=900&q=85",
    location: "Kolkata",
    category: "Plays",
    date: "22 Nov 2026",
    time: "07:30 PM",
    rating: 4.8,
    reviews: 856,
    price: 599,
  },
  {
    id: 3,
    title: "Mountain Trekking Adventure",
    description: "Discover scenic mountain trails and beautiful landscapes.",
    image: activitiesImage,
    location: "Darjeeling",
    category: "Activities",
    date: "20 Oct 2026",
    time: "06:00 AM",
    rating: 4.9,
    reviews: 342,
    price: 1499,
  },
  {
    id: 4,
    title: "Contemporary Art Exhibition",
    description:
      "Discover contemporary artworks, creative installations and inspiring artistic expressions.",
    image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=800",
    location: "Government Museum, Chennai",
    category: "Events",
    date: "30 Nov 2026",
    time: "12:00 PM",
    rating: 4.6,
    reviews: 621,
    price: 199,
  },
];
