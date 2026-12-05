import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import type {
  AppwriteCategory,
  CategoryPayload,
  CategoryQueryParams,
  CategoryState,
  CategoryFormData,
  UpdateCategoryPayload,
  DeleteCategoryPayload,
  CategoryImageUploadResult,
} from "../../../types/interfaces/admin/category.interface";

import {
  getCategoriesfns,
  createCategoryfns,
  updateCategoryfns,
  deleteCategoryfns,
  uploadCategoryImagefns,
  getCategoryImageUrlfns,
  statusUpdateCategoryfns,
  getCategoryStatsfns,
} from "../../../services/helper/api-functions/category.function";

const initialFormData: CategoryState["formData"] = {
  name: "",
  description: "",
  image: null,
  isActive: true,
};

const initialState: CategoryState = {
  categories: [],
  isLoading: false,
  isImageUploading: false,
  error: null,
  total: 0,

  stats: {
    totalCategories: 0,
    activeCategories: 0,
    inactiveCategories: 0,
    totalExperiences: 0,
  },
  statsLoading: false,
  statsLoaded: false,

  search: "",
  status: "all",
  sort: "newest",
  page: 1,
  limit: 10,

  formOpen: false,
  formMode: null,
  selectedCategory: null,
  formData: { ...initialFormData },
  imagePreview: null,

  viewOpen: false,
  viewCategory: null,

  getCategoriesRequestId: null,
};

// Get Categories
export const getCategoriesThunk = createAsyncThunk(
  "category/getCategories",
  async (params: CategoryQueryParams, { rejectWithValue }) => {
    try {
      const response = await getCategoriesfns(params);

      if (response.success) {
        return response;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to get categories");
    }
  },
);

// Get Overall Category Stats
export const getCategoryStatsThunk = createAsyncThunk(
  "category/getCategoryStats",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getCategoryStatsfns();

      if (response.success) {
        return response.stats;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to get category stats");
    }
  },
  {
    condition: (_, { getState }) => {
      const state = getState() as { category: CategoryState };

      return !state.category.statsLoading && !state.category.statsLoaded;
    },
  },
);

// Create Category
export const createCategoryThunk = createAsyncThunk(
  "category/createCategory",
  async (data: CategoryPayload, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await createCategoryfns(data);

      if (response.success && response.data) {
        const state = getState() as { category: CategoryState };

        await dispatch(
          getCategoriesThunk({
            page: state.category.page,
            limit: state.category.limit,
            search: state.category.search,
            status: state.category.status,
            sort: state.category.sort,
          }),
        );

        dispatch(resetCategoryStatsLoaded());
        dispatch(getCategoryStatsThunk());

        return response;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to create category");
    }
  },
);

// Update Category
export const updateCategoryThunk = createAsyncThunk(
  "category/updateCategory",
  async (
    { categoryId, data, oldImageId }: UpdateCategoryPayload,
    { rejectWithValue, dispatch, getState },
  ) => {
    try {
      const response = await updateCategoryfns(categoryId, data, oldImageId);

      if (response.success && response.data) {
        const state = getState() as { category: CategoryState };

        await dispatch(
          getCategoriesThunk({
            page: state.category.page,
            limit: state.category.limit,
            search: state.category.search,
            status: state.category.status,
            sort: state.category.sort,
          }),
        );

        dispatch(resetCategoryStatsLoaded());
        dispatch(getCategoryStatsThunk());

        return response;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to update category");
    }
  },
);

// Update Category Status
export const updateCategoryStatusThunk = createAsyncThunk(
  "category/updateCategoryStatus",
  async (
    category: AppwriteCategory,
    { rejectWithValue, dispatch, getState },
  ) => {
    try {
      const response = await statusUpdateCategoryfns(category);

      if (response.success && response.data) {
        const state = getState() as { category: CategoryState };

        await dispatch(
          getCategoriesThunk({
            page: state.category.page,
            limit: state.category.limit,
            search: state.category.search,
            status: state.category.status,
            sort: state.category.sort,
          }),
        );

        dispatch(resetCategoryStatsLoaded());
        dispatch(getCategoryStatsThunk());

        return response;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to update category status");
    }
  },
);

// Delete Category
export const deleteCategoryThunk = createAsyncThunk(
  "category/deleteCategory",
  async (
    { categoryId, imageId }: DeleteCategoryPayload,
    { rejectWithValue, dispatch, getState },
  ) => {
    try {
      const response = await deleteCategoryfns(categoryId, imageId);

      if (!response.success) {
        return rejectWithValue(response.message);
      }

      const state = getState() as { category: CategoryState };

      const nextPage =
        state.category.categories.length === 1 && state.category.page > 1
          ? state.category.page - 1
          : state.category.page;

      await dispatch(
        getCategoriesThunk({
          page: nextPage,
          limit: state.category.limit,
          search: state.category.search,
          status: state.category.status,
          sort: state.category.sort,
        }),
      );

      dispatch(resetCategoryStatsLoaded());
      dispatch(getCategoryStatsThunk());

      return categoryId;
    } catch {
      return rejectWithValue("Failed to delete category");
    }
  },
);

// Upload Category Image
export const uploadCategoryImageThunk = createAsyncThunk(
  "category/uploadCategoryImage",
  async (file: File, { rejectWithValue }) => {
    try {
      const response = await uploadCategoryImagefns(file);

      if (response.success && response.data) {
        const fileId = response.data.$id;

        const result: CategoryImageUploadResult = {
          fileId,
          imageUrl: getCategoryImageUrlfns(fileId),
        };

        return result;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to upload category image");
    }
  },
);

const categorySlice = createSlice({
  name: "category",
  initialState,

  reducers: {
    resetCategoryStatsLoaded: (state) => {
      state.statsLoaded = false;
    },

    setCategorySearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.page = 1;
    },

    setCategoryStatus: (
      state,
      action: PayloadAction<CategoryState["status"]>,
    ) => {
      state.status = action.payload;
      state.page = 1;
    },

    setCategorySort: (state, action: PayloadAction<CategoryState["sort"]>) => {
      state.sort = action.payload;
      state.page = 1;
    },

    setCategoryPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },

    setCategoryLimit: (state, action: PayloadAction<number>) => {
      state.limit = action.payload;
      state.page = 1;
    },

    openAddCategoryForm: (state) => {
      state.formOpen = true;
      state.formMode = "add";
      state.selectedCategory = null;
      state.formData = { ...initialFormData };
      state.imagePreview = null;
      state.error = null;

      state.viewOpen = false;
      state.viewCategory = null;
    },

    openEditCategoryForm: (state, action: PayloadAction<AppwriteCategory>) => {
      const category = action.payload;

      state.formOpen = true;
      state.formMode = "edit";
      state.selectedCategory = category;

      state.formData = {
        name: category.name,
        description: category.description,
        image: category.image,
        isActive: category.isActive,
      };

      state.imagePreview = null;
      state.error = null;

      state.viewOpen = false;
      state.viewCategory = null;
    },

    closeCategoryForm: (state) => {
      state.formOpen = false;
      state.formMode = null;
      state.selectedCategory = null;
      state.formData = { ...initialFormData };
      state.imagePreview = null;
      state.error = null;
    },

    openViewCategory: (state, action: PayloadAction<AppwriteCategory>) => {
      state.viewCategory = action.payload;
      state.viewOpen = true;

      state.formOpen = false;
      state.formMode = null;
      state.selectedCategory = null;
      state.formData = { ...initialFormData };
      state.imagePreview = null;
    },

    closeViewCategory: (state) => {
      state.viewOpen = false;
      state.viewCategory = null;
    },

    setCategoryFormData: (
      state,
      action: PayloadAction<Partial<CategoryFormData>>,
    ) => {
      state.formData = {
        ...state.formData,
        ...action.payload,
      };
    },

    setCategoryImagePreview: (state, action: PayloadAction<string | null>) => {
      state.imagePreview = action.payload;
    },

    clearCategoryError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    // Get Categories
    builder
      .addCase(getCategoriesThunk.pending, (state, action) => {
        state.error = null;
        state.getCategoriesRequestId = action.meta.requestId;
      })
      .addCase(getCategoriesThunk.fulfilled, (state, action) => {
        if (state.getCategoriesRequestId !== action.meta.requestId) {
          return;
        }

        state.getCategoriesRequestId = null;
        state.categories = action.payload.data;
        state.total = action.payload.total;
      })
      .addCase(getCategoriesThunk.rejected, (state, action) => {
        if (state.getCategoriesRequestId !== action.meta.requestId) {
          return;
        }

        state.getCategoriesRequestId = null;
        state.error =
          (action.payload as string) ??
          action.error.message ??
          "Failed to get categories";
      });

    // Get Category Stats
    builder
      .addCase(getCategoryStatsThunk.pending, (state) => {
        state.statsLoading = true;
      })
      .addCase(getCategoryStatsThunk.fulfilled, (state, action) => {
        state.statsLoading = false;
        state.statsLoaded = true;
        state.stats = action.payload;
      })
      .addCase(getCategoryStatsThunk.rejected, (state, action) => {
        state.statsLoading = false;
        state.statsLoaded = false;
        state.error =
          (action.payload as string) ??
          action.error.message ??
          "Failed to get category stats";
      });

    // Create Category
    builder
      .addCase(createCategoryThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createCategoryThunk.fulfilled, (state) => {
        state.isLoading = false;

        state.formOpen = false;
        state.formMode = null;
        state.selectedCategory = null;
        state.formData = { ...initialFormData };
        state.imagePreview = null;
      })
      .addCase(createCategoryThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          (action.payload as string) ??
          action.error.message ??
          "Failed to create category";
      });

    // Update Category
    builder
      .addCase(updateCategoryThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateCategoryThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        const updatedCategory = action.payload.data;

        if (updatedCategory) {
          state.categories = state.categories.map((category) =>
            category.$id === updatedCategory.$id
              ? { ...category, ...updatedCategory }
              : category,
          );
        }

        state.formOpen = false;
        state.formMode = null;
        state.selectedCategory = null;
        state.formData = { ...initialFormData };
        state.imagePreview = null;
      })
      .addCase(updateCategoryThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          (action.payload as string) ??
          action.error.message ??
          "Failed to update category";
      });

    // Update Category Status
    builder
      .addCase(updateCategoryStatusThunk.pending, (state) => {
        state.error = null;
      })
      .addCase(updateCategoryStatusThunk.fulfilled, (state, action) => {
        const updatedCategory = action.payload.data;

        if (!updatedCategory) return;

        state.categories = state.categories.map((category) =>
          category.$id === updatedCategory.$id
            ? { ...category, ...updatedCategory }
            : category,
        );
      })
      .addCase(updateCategoryStatusThunk.rejected, (state, action) => {
        state.error =
          (action.payload as string) ??
          action.error.message ??
          "Failed to update category status";
      });

    // Delete Category
    builder
      .addCase(deleteCategoryThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteCategoryThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        state.categories = state.categories.filter(
          (category) => category.$id !== action.payload,
        );

        state.total = Math.max(0, state.total - 1);

        if (state.categories.length === 0 && state.page > 1) {
          state.page -= 1;
        }
      })
      .addCase(deleteCategoryThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          (action.payload as string) ??
          action.error.message ??
          "Failed to delete category";
      });

    // Upload Category Image
    builder
      .addCase(uploadCategoryImageThunk.pending, (state) => {
        state.isImageUploading = true;
        state.error = null;
      })
      .addCase(uploadCategoryImageThunk.fulfilled, (state, action) => {
        state.isImageUploading = false;

        state.formData.image = action.payload.fileId;
        state.imagePreview = action.payload.imageUrl;
      })
      .addCase(uploadCategoryImageThunk.rejected, (state, action) => {
        state.isImageUploading = false;
        state.error =
          (action.payload as string) ??
          action.error.message ??
          "Failed to upload category image";
      });
  },
});

export const {
  resetCategoryStatsLoaded,
  setCategorySearch,
  setCategoryStatus,
  setCategorySort,
  setCategoryPage,
  setCategoryLimit,
  openAddCategoryForm,
  openEditCategoryForm,
  closeCategoryForm,
  openViewCategory,
  closeViewCategory,
  setCategoryFormData,
  setCategoryImagePreview,
  clearCategoryError,
} = categorySlice.actions;

export default categorySlice.reducer;
