import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import type {
  AppwriteExperience,
  ExperiencePayload,
  ExperienceQueryParams,
  ExperienceState,
  ExperienceFormData,
  UpdateExperiencePayload,
  DeleteExperiencePayload,
  UpdateExperienceStatusPayload,
} from "../../../types/interfaces/admin/experience.interface";

import {
  getExperiencesfns,
  getExperienceStatsfns,
  createExperiencefns,
  updateExperiencefns,
  deleteExperiencefns,
  uploadExperienceImagefns,
  deleteExperienceImagefns,
  statusUpdateExperiencefns,
} from "../../../services/helper/api-functions/experience.function";

const initialFormData: ExperienceFormData = {
  title: "",
  slug: "",
  categoryId: "",
  organizerId: null,
  shortDescription: "",
  description: "",
  thumbnail: "",
  location: "",
  startDate: "",
  endDate: null,
  startTime: null,
  endTime: null,
  price: 0,
  status: "draft",
  isFeatured: false,
};

const initialState: ExperienceState = {
  experiences: [],
  isLoading: false,
  isImageUploading: false,
  error: null,
  total: 0,

  stats: {
    totalExperiences: 0,
    draftExperiences: 0,
    pendingExperiences: 0,
    publishedExperiences: 0,
    rejectedExperiences: 0,
    inactiveExperiences: 0,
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
  selectedExperience: null,
  formData: { ...initialFormData },
  imagePreview: null,

  viewOpen: false,
  viewExperience: null,

  getExperiencesRequestId: null,
};

// Get Experiences
export const getExperiencesThunk = createAsyncThunk(
  "experience/getExperiences",
  async (params: ExperienceQueryParams, { rejectWithValue }) => {
    try {
      const response = await getExperiencesfns(params);

      if (response.success) {
        return response;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to get experiences");
    }
  },
);

// Get Experience Stats
export const getExperienceStatsThunk = createAsyncThunk(
  "experience/getExperienceStats",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getExperienceStatsfns();

      if (response.success) {
        return response.stats;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to get experience stats");
    }
  },
  {
    condition: (_, { getState }) => {
      const state = getState() as { experience: ExperienceState };

      return !state.experience.statsLoading && !state.experience.statsLoaded;
    },
  },
);

// Create Experience
export const createExperienceThunk = createAsyncThunk(
  "experience/createExperience",
  async (data: ExperiencePayload, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await createExperiencefns(data);

      if (response.success) {
        const state = getState() as { experience: ExperienceState };

        await dispatch(
          getExperiencesThunk({
            page: state.experience.page,
            limit: state.experience.limit,
            search: state.experience.search,
            status: state.experience.status,
            sort: state.experience.sort,
          }),
        );

        dispatch(resetExperienceStatsLoaded());
        dispatch(getExperienceStatsThunk());

        return response;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to create experience");
    }
  },
);

// Update Experience
export const updateExperienceThunk = createAsyncThunk(
  "experience/updateExperience",
  async (
    { experienceId, data, oldImageId }: UpdateExperiencePayload,
    { rejectWithValue, dispatch, getState },
  ) => {
    try {
      const response = await updateExperiencefns(
        experienceId,
        data,
        oldImageId,
      );

      if (response.success) {
        const state = getState() as { experience: ExperienceState };

        await dispatch(
          getExperiencesThunk({
            page: state.experience.page,
            limit: state.experience.limit,
            search: state.experience.search,
            status: state.experience.status,
            sort: state.experience.sort,
          }),
        );

        dispatch(resetExperienceStatsLoaded());
        dispatch(getExperienceStatsThunk());

        return response;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to update experience");
    }
  },
);

// Update Experience Status
export const updateExperienceStatusThunk = createAsyncThunk(
  "experience/updateExperienceStatus",
  async (
    { experienceId, status }: UpdateExperienceStatusPayload,
    { rejectWithValue, dispatch, getState },
  ) => {
    try {
      const response = await statusUpdateExperiencefns(experienceId, status);

      if (response.success) {
        const state = getState() as { experience: ExperienceState };

        await dispatch(
          getExperiencesThunk({
            page: state.experience.page,
            limit: state.experience.limit,
            search: state.experience.search,
            status: state.experience.status,
            sort: state.experience.sort,
          }),
        );

        dispatch(resetExperienceStatsLoaded());
        dispatch(getExperienceStatsThunk());

        return response;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to update experience status");
    }
  },
);

// Delete Experience
export const deleteExperienceThunk = createAsyncThunk(
  "experience/deleteExperience",
  async (
    { experienceId, imageId }: DeleteExperiencePayload,
    { rejectWithValue, dispatch, getState },
  ) => {
    try {
      const response = await deleteExperiencefns(experienceId, imageId);

      if (response.success) {
        const state = getState() as { experience: ExperienceState };

        const nextPage =
          state.experience.experiences.length === 1 && state.experience.page > 1
            ? state.experience.page - 1
            : state.experience.page;

        await dispatch(
          getExperiencesThunk({
            page: nextPage,
            limit: state.experience.limit,
            search: state.experience.search,
            status: state.experience.status,
            sort: state.experience.sort,
          }),
        );

        dispatch(resetExperienceStatsLoaded());
        dispatch(getExperienceStatsThunk());

        return experienceId;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to delete experience");
    }
  },
);

// Upload Experience Image
export const uploadExperienceImageThunk = createAsyncThunk(
  "experience/uploadExperienceImage",
  async (file: File, { rejectWithValue }) => {
    try {
      const response = await uploadExperienceImagefns(file);

      if (response.success) {
        return response.data;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to upload experience image");
    }
  },
);

// Delete Experience Image
export const deleteExperienceImageThunk = createAsyncThunk(
  "experience/deleteExperienceImage",
  async (fileId: string, { rejectWithValue }) => {
    try {
      const response = await deleteExperienceImagefns(fileId);

      if (response.success) {
        return fileId;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to delete experience image");
    }
  },
);

const experienceSlice = createSlice({
  name: "experience",
  initialState,

  reducers: {
    resetExperienceStatsLoaded: (state) => {
      state.statsLoaded = false;
    },

    setExperienceSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.page = 1;
    },

    setExperienceStatus: (
      state,
      action: PayloadAction<ExperienceState["status"]>,
    ) => {
      state.status = action.payload;
      state.page = 1;
    },

    setExperienceSort: (
      state,
      action: PayloadAction<ExperienceState["sort"]>,
    ) => {
      state.sort = action.payload;
      state.page = 1;
    },

    setExperiencePage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },

    setExperienceLimit: (state, action: PayloadAction<number>) => {
      state.limit = action.payload;
      state.page = 1;
    },

    openAddExperienceForm: (state) => {
      state.formOpen = true;
      state.formMode = "add";
      state.selectedExperience = null;
      state.formData = { ...initialFormData };
      state.imagePreview = null;
      state.error = null;

      state.viewOpen = false;
      state.viewExperience = null;
    },

    openEditExperienceForm: (
      state,
      action: PayloadAction<AppwriteExperience>,
    ) => {
      const experience = action.payload;

      state.formOpen = true;
      state.formMode = "edit";
      state.selectedExperience = experience;

      state.formData = {
        title: experience.title,
        slug: experience.slug,
        categoryId: experience.categoryId,
        organizerId: experience.organizerId,
        shortDescription: experience.shortDescription,
        description: experience.description,
        thumbnail: experience.thumbnail,
        location: experience.location,
        startDate: experience.startDate,
        endDate: experience.endDate,
        startTime: experience.startTime,
        endTime: experience.endTime,
        price: experience.price,
        status: experience.status,
        isFeatured: experience.isFeatured,
      };

      state.imagePreview = null;
      state.error = null;

      state.viewOpen = false;
      state.viewExperience = null;
    },

    closeExperienceForm: (state) => {
      state.formOpen = false;
      state.formMode = null;
      state.selectedExperience = null;
      state.formData = { ...initialFormData };
      state.imagePreview = null;
      state.error = null;
    },

    openViewExperience: (state, action: PayloadAction<AppwriteExperience>) => {
      state.viewExperience = action.payload;
      state.viewOpen = true;

      state.formOpen = false;
      state.formMode = null;
      state.selectedExperience = null;
      state.formData = { ...initialFormData };
      state.imagePreview = null;
    },

    closeViewExperience: (state) => {
      state.viewOpen = false;
      state.viewExperience = null;
    },

    setExperienceFormData: (
      state,
      action: PayloadAction<Partial<ExperienceFormData>>,
    ) => {
      state.formData = {
        ...state.formData,
        ...action.payload,
      };
    },

    setExperienceImagePreview: (
      state,
      action: PayloadAction<string | null>,
    ) => {
      state.imagePreview = action.payload;
    },

    clearExperienceError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    // Get Experiences
    builder
      .addCase(getExperiencesThunk.pending, (state, action) => {
        state.error = null;
        state.getExperiencesRequestId = action.meta.requestId;
      })
      .addCase(getExperiencesThunk.fulfilled, (state, action) => {
        if (state.getExperiencesRequestId !== action.meta.requestId) {
          return;
        }

        state.getExperiencesRequestId = null;
        state.experiences = action.payload.data;
        state.total = action.payload.total;
      })
      .addCase(getExperiencesThunk.rejected, (state, action) => {
        if (state.getExperiencesRequestId !== action.meta.requestId) {
          return;
        }

        state.getExperiencesRequestId = null;
        state.error =
          (action.payload as string) ??
          action.error.message ??
          "Failed to get experiences";
      });

    // Get Experience Stats
    builder
      .addCase(getExperienceStatsThunk.pending, (state) => {
        state.statsLoading = true;
      })
      .addCase(getExperienceStatsThunk.fulfilled, (state, action) => {
        state.statsLoading = false;
        state.statsLoaded = true;
        state.stats = action.payload;
      })
      .addCase(getExperienceStatsThunk.rejected, (state, action) => {
        state.statsLoading = false;
        state.statsLoaded = false;
        state.error =
          (action.payload as string) ??
          action.error.message ??
          "Failed to get experience stats";
      });

    // Create Experience
    builder
      .addCase(createExperienceThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createExperienceThunk.fulfilled, (state) => {
        state.isLoading = false;
        state.formOpen = false;
        state.formMode = null;
        state.selectedExperience = null;
        state.formData = { ...initialFormData };
        state.imagePreview = null;
      })
      .addCase(createExperienceThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          (action.payload as string) ??
          action.error.message ??
          "Failed to create experience";
      });

    // Update Experience
    builder
      .addCase(updateExperienceThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateExperienceThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        const updatedExperience = action.payload.data;

        if (updatedExperience) {
          const index = state.experiences.findIndex(
            (experience) => experience.$id === updatedExperience.$id,
          );

          if (index !== -1) {
            state.experiences[index] = updatedExperience;
          }
        }

        state.formOpen = false;
        state.formMode = null;
        state.selectedExperience = null;
        state.formData = { ...initialFormData };
        state.imagePreview = null;
      })
      .addCase(updateExperienceThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          (action.payload as string) ??
          action.error.message ??
          "Failed to update experience";
      });

    // Update Experience Status
    builder
      .addCase(updateExperienceStatusThunk.pending, (state) => {
        state.error = null;
      })
      .addCase(updateExperienceStatusThunk.fulfilled, (state, action) => {
        const updatedExperience = action.payload.data;

        if (!updatedExperience) return;

        const index = state.experiences.findIndex(
          (experience) => experience.$id === updatedExperience.$id,
        );

        if (index !== -1) {
          state.experiences[index] = updatedExperience;
        }
      })
      .addCase(updateExperienceStatusThunk.rejected, (state, action) => {
        state.error =
          (action.payload as string) ??
          action.error.message ??
          "Failed to update experience status";
      });

    // Delete Experience
    builder
      .addCase(deleteExperienceThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteExperienceThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        state.experiences = state.experiences.filter(
          (experience) => experience.$id !== action.payload,
        );

        state.total = Math.max(0, state.total - 1);

        if (state.experiences.length === 0 && state.page > 1) {
          state.page -= 1;
        }
      })
      .addCase(deleteExperienceThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          (action.payload as string) ??
          action.error.message ??
          "Failed to delete experience";
      });

    // Upload Experience Image
    builder
      .addCase(uploadExperienceImageThunk.pending, (state) => {
        state.isImageUploading = true;
        state.error = null;
      })
      .addCase(uploadExperienceImageThunk.fulfilled, (state, action) => {
        state.isImageUploading = false;
        state.formData.thumbnail = action.payload.fileId;
        state.imagePreview = action.payload.imageUrl;
      })
      .addCase(uploadExperienceImageThunk.rejected, (state, action) => {
        state.isImageUploading = false;
        state.error =
          (action.payload as string) ??
          action.error.message ??
          "Failed to upload experience image";
      });

    // Delete Experience Image
    builder.addCase(deleteExperienceImageThunk.rejected, (state, action) => {
      state.error =
        (action.payload as string) ??
        action.error.message ??
        "Failed to delete experience image";
    });
  },
});

export const {
  resetExperienceStatsLoaded,
  setExperienceSearch,
  setExperienceStatus,
  setExperienceSort,
  setExperiencePage,
  setExperienceLimit,
  openAddExperienceForm,
  openEditExperienceForm,
  closeExperienceForm,
  openViewExperience,
  closeViewExperience,
  setExperienceFormData,
  setExperienceImagePreview,
  clearExperienceError,
} = experienceSlice.actions;

export default experienceSlice.reducer;
