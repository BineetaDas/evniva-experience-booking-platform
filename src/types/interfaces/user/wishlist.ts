import type { WishlistCategory } from "../../type/wishlist";

export interface WishlistItem {
  id: number;
  title: string;
  description: string;
  image: string;
  location: string;
  category: WishlistCategory;
  date?: string;
  time?: string;
  rating: number;
  reviews?: number;
  price: number;
}

export interface WishlistHeaderProps {
  totalItems: number;
}

export interface WishlistTabsProps {
  activeCategory: WishlistCategory;
  onCategoryChange: (category: WishlistCategory) => void;
}

export interface WishlistCardProps {
  experience: WishlistItem;
  onRemove: (id: number) => void;
  onBook: (experience: WishlistItem) => void;
}

export interface WishlistListProps {
  items: WishlistItem[];
  onRemove: (id: number) => void;
  onBook: (experience: WishlistItem) => void;
}
