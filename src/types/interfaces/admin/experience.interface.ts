
import type {
  ExperienceFilterStatus,
  ExperienceFormMode,
  ExperienceSort,
  ExperienceStatus,
} from "../../type/admin/experience.type";

// Appwrite Experience
export interface AppwriteExperience {
  $id: string;
  title: string;
  slug: string;
  categoryId: string;
  organizerId: string | null;
  shortDescription: string;
  description: string;
  thumbnail: string;
  location: string;
  startDate: string;
  endDate: string | null;
  startTime: string | null;
  endTime: string | null;
  price: number;
  status: ExperienceStatus;
  isFeatured: boolean;
  $createdAt: string;
  $updatedAt: string;
}

// Experience Form Data
export interface ExperienceFormData {
  title: string;
  slug: string;
  categoryId: string;
  organizerId: string | null;
  shortDescription: string;
  description: string;
  thumbnail: string;
  location: string;
  startDate: string;
  endDate: string | null;
  startTime: string | null;
  endTime: string | null;
  price: number;
  status: ExperienceStatus;
  isFeatured: boolean;
}

// Create Experience Payload
export interface ExperiencePayload {
  title: string;
  slug: string;
  categoryId: string;
  organizerId: string | null;
  shortDescription: string;
  description: string;
  thumbnail: string;
  location: string;
  startDate: string;
  endDate: string | null;
  startTime: string | null;
  endTime: string | null;
  price: number;
  status: ExperienceStatus;
  isFeatured: boolean;
}

// Experience Query Params
export interface ExperienceQueryParams {
  page: number;
  limit: number;
  search: string;
  status: ExperienceFilterStatus;
  sort: ExperienceSort;
}

// Update Experience Payload
export interface UpdateExperiencePayload {
  experienceId: string;
  data: ExperiencePayload;
  oldImageId: string | null;
}

// Update Experience Status Payload
export interface UpdateExperienceStatusPayload {
  experienceId: string;
  status: ExperienceStatus;
}

// Delete Experience Payload
export interface DeleteExperiencePayload {
  experienceId: string;
  imageId: string | null;
}

// Experience Image Upload Result
export interface ExperienceImageUploadResult {
  fileId: string;
  imageUrl: string | null;
}

// Experience Statistics
export interface ExperienceStats {
  totalExperiences: number;
  draftExperiences: number;
  pendingExperiences: number;
  publishedExperiences: number;
  rejectedExperiences: number;
  inactiveExperiences: number;
}

// Experience Stats Props
export interface ExperienceStatsProps {
  stats: ExperienceStats;
}

// Experience Table Props
export interface ExperienceTableProps {
  experiences: AppwriteExperience[];
  onView: (experience: AppwriteExperience) => void;
  onEdit: (experience: AppwriteExperience) => void;
}

// Experience Form Props
export interface ExperienceFormProps {
  mode: ExperienceFormMode;
  initialData: AppwriteExperience | null;
  onClose: () => void;
}

// Experience API Response
export type ExperienceApiResponse<T> =
  | {
      success: true;
      message: string;
      data: T;
    }
  | {
      success: false;
      message: string;
      data: null;
    };

// Get Experiences Response
export type GetExperiencesResponse =
  | {
      success: true;
      message: string;
      data: AppwriteExperience[];
      total: number;
    }
  | {
      success: false;
      message: string;
      data: AppwriteExperience[];
      total: 0;
    };

// Experience Stats Response
export type ExperienceStatsResponse =
  | {
      success: true;
      message: string;
      stats: ExperienceStats;
    }
  | {
      success: false;
      message: string;
      stats: null;
    };

// Experience Image Response
export type ExperienceImageResponse =
  ExperienceApiResponse<ExperienceImageUploadResult>;

// Experience Delete Response
export type ExperienceDeleteResponse =
  | {
      success: true;
      message: string;
    }
  | {
      success: false;
      message: string;
    };

// Experience Redux State
export interface ExperienceState {
  experiences: AppwriteExperience[];

  isLoading: boolean;
  isImageUploading: boolean;
  error: string | null;
  total: number;

  stats: ExperienceStats;
  statsLoading: boolean;
  statsLoaded: boolean;

  search: string;
  status: ExperienceFilterStatus;
  sort: ExperienceSort;
  page: number;
  limit: number;

  formOpen: boolean;
  formMode: ExperienceFormMode | null;
  selectedExperience: AppwriteExperience | null;
  formData: ExperienceFormData;
  imagePreview: string | null;

  viewOpen: boolean;
  viewExperience: AppwriteExperience | null;

  getExperiencesRequestId: string | null;
}
