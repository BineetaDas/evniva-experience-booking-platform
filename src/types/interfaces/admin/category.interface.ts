import type {
  CategoryFilterStatus,
  CategoryFormMode,
  CategorySort,
} from "../../type/admin/category.type";

export interface AppwriteCategory {
  $id: string;
  name: string;
  description: string;
  image: string | null;
  isActive: boolean;
  $createdAt: string;
  $updatedAt: string;
}

export interface CategoryListItem extends AppwriteCategory {
  imageUrl: string | null;
  experienceCount: number;
}

export interface CategoryPayload {
  name: string;
  description: string;
  image: string | null;
  isActive: boolean;
}

export interface CategoryFormData {
  name: string;
  description: string;
  image: string | null;
  isActive: boolean;
}

export interface CategoryStatsCount {
  totalCategories: number;
  activeCategories: number;
  inactiveCategories: number;
  totalExperiences: number;
}

export interface CategoryState {
  categories: CategoryListItem[];
  total: number;
  isLoading: boolean;
  isImageUploading: boolean;
  error: string | null;

  stats: CategoryStatsCount;
  statsLoading: boolean;
  statsLoaded: boolean;

  search: string;
  status: CategoryFilterStatus;
  sort: CategorySort;
  page: number;
  limit: number;

  formOpen: boolean;
  formMode: CategoryFormMode | null;
  selectedCategory: AppwriteCategory | null;
  formData: CategoryFormData;
  imagePreview: string | null;

  viewOpen: boolean;
  viewCategory: AppwriteCategory | null;

  getCategoriesRequestId: string | null;
}

export interface CategoryQueryParams {
  page: number;
  limit: number;
  search: string;
  status: CategoryFilterStatus;
  sort: CategorySort;
}

export interface UpdateCategoryPayload {
  categoryId: string;
  data: CategoryPayload;
  oldImageId: string | null;
}

export interface DeleteCategoryPayload {
  categoryId: string;
  imageId: string | null;
}

export interface CategoryImageUploadResult {
  fileId: string;
  imageUrl: string | null;
}

export interface CategoryStatsProps {
  stats: CategoryStatsCount;
}

export interface CategoryFiltersProps {
  search: string;
  status: CategoryFilterStatus;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: CategoryFilterStatus) => void;
}

export interface CategoryTableProps {
  categories: CategoryListItem[];
  page: number;
  limit: number;
  total: number;
  onView: (category: CategoryListItem) => void;
  onEdit: (category: CategoryListItem) => void;
}

export interface CategoryFormProps {
  mode: CategoryFormMode;
  onClose: () => void;
}
