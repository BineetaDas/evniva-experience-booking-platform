import { ID, Query } from "appwrite";

import { storage, tabledb } from "../../../lib/AppwriteClient";

import type {
  AppwriteCategory,
  CategoryListItem,
  CategoryPayload,
  CategoryQueryParams,
} from "../../../types/interfaces/admin/category.interface";

const databaseId = import.meta.env.VITE_APPWRITE_TABLEDB_ID;
const tableId = import.meta.env.VITE_APPWRITE_CATEGORY_TABLE_ID;
const experienceTableId = import.meta.env.VITE_APPWRITE_EXPERIENCE_TABLE_ID;
const bucketId = import.meta.env.VITE_APPWRITE_BUCKET_ID;

// Get Categories
export const getCategoriesfns = async ({
  page,
  limit,
  search,
  status,
  sort,
}: CategoryQueryParams) => {
  try {
    if (!experienceTableId) {
      throw new Error(
        "Experience table ID is missing from environment variables.",
      );
    }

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
          Query.contains("name", search.trim()),
          Query.contains("description", search.trim()),
        ]),
      );
    }

    if (status === "active") {
      queries.push(Query.equal("isActive", true));
    }

    if (status === "inactive") {
      queries.push(Query.equal("isActive", false));
    }

    const response = await tabledb.listRows({
      databaseId,
      tableId,
      queries,
    });

    const categories: CategoryListItem[] = await Promise.all(
      response.rows.map(async (row) => {
        const category = row as unknown as AppwriteCategory;

        const experienceResponse = await tabledb.listRows({
          databaseId,
          tableId: experienceTableId,
          queries: [Query.equal("categoryId", category.$id), Query.limit(1)],
        });

        console.log("Category:", category.name);
        console.log("Category ID:", category.$id);
        console.log("Matching Experiences:", experienceResponse.total);

        return {
          ...category,
          imageUrl: getCategoryImageUrlfns(category.image),
          experienceCount: experienceResponse.total,
        };
      }),
    );

    return {
      success: true,
      message: "Categories fetched successfully",
      data: categories,
      total: response.total,
    };
  } catch (error) {
    console.error("Get categories error:", error);

    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to fetch categories",
      data: [] as CategoryListItem[],
      total: 0,
    };
  }
};

// Get Category Stats
export const getCategoryStatsfns = async () => {
  try {
    if (!experienceTableId) {
      throw new Error(
        "Experience table ID is missing from environment variables.",
      );
    }

    const [
      totalResponse,
      activeResponse,
      inactiveResponse,
      experienceResponse,
    ] = await Promise.all([
      tabledb.listRows({
        databaseId,
        tableId,
        queries: [Query.limit(1)],
      }),
      tabledb.listRows({
        databaseId,
        tableId,
        queries: [Query.equal("isActive", true), Query.limit(1)],
      }),
      tabledb.listRows({
        databaseId,
        tableId,
        queries: [Query.equal("isActive", false), Query.limit(1)],
      }),
      tabledb.listRows({
        databaseId,
        tableId: experienceTableId,
        queries: [Query.limit(1)],
      }),
    ]);

    return {
      success: true,
      message: "Category stats fetched successfully",
      stats: {
        totalCategories: totalResponse.total,
        activeCategories: activeResponse.total,
        inactiveCategories: inactiveResponse.total,
        totalExperiences: experienceResponse.total,
      },
    };
  } catch (error) {
    console.error("Get category stats error:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to fetch category stats",
      stats: {
        totalCategories: 0,
        activeCategories: 0,
        inactiveCategories: 0,
        totalExperiences: 0,
      },
    };
  }
};

// Create Category
export const createCategoryfns = async (data: CategoryPayload) => {
  try {
    const response = await tabledb.createRow({
      databaseId,
      tableId,
      rowId: ID.unique(),
      data,
    });

    return {
      success: true,
      message: "Category created successfully",
      data: response as unknown as AppwriteCategory,
    };
  } catch (error) {
    console.error("Create category error:", error);

    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to create category",
      data: null,
    };
  }
};

// Update Category
export const updateCategoryfns = async (
  categoryId: string,
  data: CategoryPayload,
  oldImageId: string | null,
) => {
  try {
    const response = await tabledb.updateRow({
      databaseId,
      tableId,
      rowId: categoryId,
      data,
    });

    if (oldImageId && oldImageId !== data.image) {
      await deleteCategoryImagefns(oldImageId);
    }

    return {
      success: true,
      message: "Category updated successfully",
      data: response as unknown as AppwriteCategory,
    };
  } catch (error) {
    console.error("Update category error:", error);

    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to update category",
      data: null,
    };
  }
};

// Update Category Status
export const statusUpdateCategoryfns = async (category: AppwriteCategory) => {
  try {
    const response = await tabledb.updateRow({
      databaseId,
      tableId,
      rowId: category.$id,
      data: {
        isActive: !category.isActive,
      },
    });

    return {
      success: true,
      message: "Category status updated successfully",
      data: response as unknown as AppwriteCategory,
    };
  } catch (error) {
    console.error("Category status update error:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to update category status",
      data: null,
    };
  }
};

// Delete Category
export const deleteCategoryfns = async (
  categoryId: string,
  imageId: string | null,
) => {
  try {
    const experienceResponse = await tabledb.listRows({
      databaseId,
      tableId: experienceTableId,
      queries: [Query.equal("categoryId", categoryId), Query.limit(1)],
    });

    if (experienceResponse.total > 0) {
      return {
        success: false,
        message:
          "This category has experiences. Please reassign or delete them first.",
      };
    }

    await tabledb.deleteRow({
      databaseId,
      tableId,
      rowId: categoryId,
    });

    if (imageId) {
      const imageResponse = await deleteCategoryImagefns(imageId);

      if (!imageResponse.success) {
        console.error("Category image cleanup failed:", imageResponse.message);
      }
    }

    return {
      success: true,
      message: "Category deleted successfully",
    };
  } catch (error) {
    console.error("Delete category error:", error);

    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to delete category",
    };
  }
};

// Upload Category Image
export const uploadCategoryImagefns = async (file: File) => {
  try {
    const response = await storage.createFile({
      bucketId,
      fileId: ID.unique(),
      file,
    });

    return {
      success: true,
      message: "Category image uploaded successfully",
      data: response,
    };
  } catch (error) {
    console.error("Upload category image error:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to upload category image",
      data: null,
    };
  }
};

// Get Category Image URL
export const getCategoryImageUrlfns = (fileId: string | null) => {
  if (!fileId || !bucketId) return null;

  return storage
    .getFileView({
      bucketId,
      fileId,
    })
    .toString();
};

// Delete Category Image
export const deleteCategoryImagefns = async (fileId: string) => {
  try {
    await storage.deleteFile({
      bucketId,
      fileId,
    });

    return {
      success: true,
      message: "Category image deleted successfully",
    };
  } catch (error) {
    console.error("Delete category image error:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to delete category image",
    };
  }
};
