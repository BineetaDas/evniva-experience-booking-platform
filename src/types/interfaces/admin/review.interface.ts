import type { ReviewRating, ReviewSortOption, ReviewStatus } from "../../type/admin/review.type";


export interface AdminReview {
  _id: string;
  userName: string;
  userEmail: string;
  experienceName: string;
  category: string;
  rating: ReviewRating;
  comment: string;
  reviewDate: string;
  status: ReviewStatus;
}

export interface ReviewStatsProps {
  reviews: AdminReview[];
}

export interface ReviewFiltersProps {
  search: string;
  status: ReviewStatus | "all";
  rating: string;
  sort: ReviewSortOption;
}

export interface ReviewTableProps {
  reviews: AdminReview[];
  onView: (review: AdminReview) => void;
}

export interface ReviewDetailsDialogProps {
  open: boolean;
  review: AdminReview | null;
  onClose: () => void;
}
