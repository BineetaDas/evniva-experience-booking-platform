import { ID, Query } from "appwrite";

import { storage, tabledb } from "../../../lib/AppwriteClient";

import type {
  AppwriteExperience,
  ExperiencePayload,
  ExperienceQueryParams,
  ExperienceStats,
  GetExperiencesResponse,
  ExperienceStatsResponse,
  ExperienceApiResponse,
  ExperienceImageResponse,
  ExperienceDeleteResponse,
} from "../../../types/interfaces/admin/experience.interface";
import type { ExperienceStatus } from "../../../types/type/admin/experience.type";

const databaseId = import.meta.env.VITE_APPWRITE_TABLEDB_ID;
const tableId = import.meta.env.VITE_APPWRITE_EXPERIENCE_TABLE_ID;
const bucketId = import.meta.env.VITE_APPWRITE_BUCKET_ID;

// Get Experiences
export const getExperiencesfns = async ({
  page,
  limit,
  search,
  status,
  sort,
}: ExperienceQueryParams): Promise<GetExperiencesResponse> => {
  try {
    const queries = [
      Query.limit(limit),
      Query.offset((page - 1) * limit),
      sort === "newest"
        ? Query.orderDesc("$createdAt")
        : Query.orderAsc("$createdAt"),
    ];

    if (search.trim()) {
      queries.push(
        Query.or([
          Query.contains("title", search.trim()),
          Query.contains("shortDescription", search.trim()),
          Query.contains("location", search.trim()),
        ]),
      );
    }

    if (status !== "all") {
      queries.push(Query.equal("status", status));
    }

    const response = await tabledb.listRows({
      databaseId,
      tableId,
      queries,
    });

    return {
      success: true,
      message: "Experiences fetched successfully",
      data: response.rows as unknown as AppwriteExperience[],
      total: response.total,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to fetch experiences",
      data: [],
      total: 0,
    };
  }
};

// Get Experience Statistics
export const getExperienceStatsfns =
  async (): Promise<ExperienceStatsResponse> => {
    try {
      const statuses: ExperienceStatus[] = [
        "draft",
        "pending",
        "published",
        "rejected",
        "inactive",
      ];

      const [totalResponse, ...statusResponses] = await Promise.all([
        tabledb.listRows({
          databaseId,
          tableId,
          queries: [Query.limit(1)],
        }),

        ...statuses.map((experienceStatus) =>
          tabledb.listRows({
            databaseId,
            tableId,
            queries: [Query.equal("status", experienceStatus), Query.limit(1)],
          }),
        ),
      ]);

      const stats: ExperienceStats = {
        totalExperiences: totalResponse.total,
        draftExperiences: statusResponses[0].total,
        pendingExperiences: statusResponses[1].total,
        publishedExperiences: statusResponses[2].total,
        rejectedExperiences: statusResponses[3].total,
        inactiveExperiences: statusResponses[4].total,
      };

      return {
        success: true,
        message: "Experience stats fetched successfully",
        stats,
      };
    } catch (error) {
      return {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Failed to fetch experience stats",
        stats: null,
      };
    }
  };

// Create Experience
export const createExperiencefns = async (
  data: ExperiencePayload,
): Promise<ExperienceApiResponse<AppwriteExperience>> => {
  try {
    const response = await tabledb.createRow({
      databaseId,
      tableId,
      rowId: ID.unique(),
      data,
    });

    return {
      success: true,
      message: "Experience created successfully",
      data: response as unknown as AppwriteExperience,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to create experience",
      data: null,
    };
  }
};

// Update Experience
export const updateExperiencefns = async (
  experienceId: string,
  data: ExperiencePayload,
  oldImageId: string | null,
): Promise<ExperienceApiResponse<AppwriteExperience>> => {
  try {
    const response = await tabledb.updateRow({
      databaseId,
      tableId,
      rowId: experienceId,
      data,
    });

    if (oldImageId && oldImageId !== data.thumbnail) {
      const deleteResponse = await deleteExperienceImagefns(oldImageId);

      if (!deleteResponse.success) {
        console.error(
          "Old experience image cleanup failed:",
          deleteResponse.message,
        );
      }
    }

    return {
      success: true,
      message: "Experience updated successfully",
      data: response as unknown as AppwriteExperience,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to update experience",
      data: null,
    };
  }
};

// Update Experience Status
export const statusUpdateExperiencefns = async (
  experienceId: string,
  status: ExperienceStatus,
): Promise<ExperienceApiResponse<AppwriteExperience>> => {
  try {
    const response = await tabledb.updateRow({
      databaseId,
      tableId,
      rowId: experienceId,
      data: { status },
    });

    return {
      success: true,
      message: "Experience status updated successfully",
      data: response as unknown as AppwriteExperience,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to update experience status",
      data: null,
    };
  }
};

// Delete Experience
export const deleteExperiencefns = async (
  experienceId: string,
  imageId: string | null,
): Promise<ExperienceDeleteResponse> => {
  try {
    await tabledb.deleteRow({
      databaseId,
      tableId,
      rowId: experienceId,
    });

    if (imageId) {
      const deleteResponse = await deleteExperienceImagefns(imageId);

      if (!deleteResponse.success) {
        console.error(
          "Experience image cleanup failed:",
          deleteResponse.message,
        );
      }
    }

    return {
      success: true,
      message: "Experience deleted successfully",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to delete experience",
    };
  }
};

// Upload Experience Image
export const uploadExperienceImagefns = async (
  file: File,
): Promise<ExperienceImageResponse> => {
  try {
    const response = await storage.createFile({
      bucketId,
      fileId: ID.unique(),
      file,
    });

    const imageUrl = getExperienceImageUrlfns(response.$id);

    return {
      success: true,
      message: "Experience image uploaded successfully",
      data: {
        fileId: response.$id,
        imageUrl,
      },
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to upload experience image",
      data: null,
    };
  }
};

// Get Experience Image URL
export const getExperienceImageUrlfns = (
  fileId: string | null,
): string | null => {
  if (!fileId || !bucketId) {
    return null;
  }

  try {
    return storage
      .getFileView({
        bucketId,
        fileId,
      })
      .toString();
  } catch {
    return null;
  }
};

// Delete Experience Image
export const deleteExperienceImagefns = async (
  fileId: string,
): Promise<ExperienceDeleteResponse> => {
  try {
    await storage.deleteFile({
      bucketId,
      fileId,
    });

    return {
      success: true,
      message: "Experience image deleted successfully",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to delete experience image",
    };
  }
};
