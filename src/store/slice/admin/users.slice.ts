import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import type {
  UsersState,
  UserStatsCount,
} from "../../../types/interfaces/admin/user.interface";

import {
  deleteUserfns,
  getUsersfns,
  getUserStatsfns,
  updateUserRolefns,
  updateUserStatusfns,
} from "../../../services/helper/api-functions/users.function";

import type {
  UserAccountType,
  UserSortOption,
  UserStatus,
} from "../../../types/type/admin/user.type";

const initialState: UsersState = {
  users: [],
  isLoading: false,
  isError: null,
  total: 0,
  stats: {
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    newUsers: 0,
  },
  statsLoading: false,
  statsLoaded: false,
  page: 1,
  limit: 10,
  search: "",
  status: "all",
  accountType: "all",
  sort: "newest",
  getUsersRequestId: null,
};

// Get users list
export const getUsersThunk = createAsyncThunk(
  "users/getUsers",
  async (
    params: {
      page: number;
      limit: number;
      search: string;
      status: UserStatus | "all";
      accountType: UserAccountType;
      sort: UserSortOption;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await getUsersfns(params);

      if (response.success) {
        return response;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to get users");
    }
  },
);

// Get user statistics
export const getUserStatsThunk = createAsyncThunk<
  UserStatsCount,
  void,
  { rejectValue: string }
>(
  "users/getUserStats",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getUserStatsfns();

      if (response.success) {
        return response.stats;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to get user statistics");
    }
  },
  {
    condition: (_, { getState }) => {
      const state = getState() as { users: UsersState };

      return !state.users.statsLoading && !state.users.statsLoaded;
    },
  },
);

// Update user role
export const updateUserRoleThunk = createAsyncThunk(
  "users/updateUserRole",
  async (
    payload: {
      userId: string;
      role: "user" | "organizer";
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await updateUserRolefns(payload.userId, payload.role);

      if (response.success) {
        return response;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to update user role");
    }
  },
);

// Update user status
export const updateUserStatusThunk = createAsyncThunk(
  "users/updateUserStatus",
  async (
    payload: {
      userId: string;
      isActive: boolean;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await updateUserStatusfns(
        payload.userId,
        payload.isActive,
      );

      if (response.success) {
        return response;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to update user status");
    }
  },
);

// Delete user
export const deleteUserThunk = createAsyncThunk(
  "users/deleteUser",
  async (userId: string, { rejectWithValue }) => {
    try {
      const response = await deleteUserfns(userId);

      if (response.success) {
        return userId;
      }

      return rejectWithValue(response.message);
    } catch {
      return rejectWithValue("Failed to delete user");
    }
  },
);

const usersSlice = createSlice({
  name: "users",
  initialState,

  reducers: {
    setUsersPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },

    setUsersLimit: (state, action: PayloadAction<number>) => {
      state.limit = action.payload;
      state.page = 1;
    },

    setUsersSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.page = 1;
    },

    setUsersStatus: (state, action: PayloadAction<UserStatus | "all">) => {
      state.status = action.payload;
      state.page = 1;
    },

    setUsersAccountType: (state, action: PayloadAction<UserAccountType>) => {
      state.accountType = action.payload;
      state.page = 1;
    },

    setUsersSort: (state, action: PayloadAction<UserSortOption>) => {
      state.sort = action.payload;
      state.page = 1;
    },

    clearUsersError: (state) => {
      state.isError = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getUsersThunk.pending, (state, action) => {
        state.isLoading = true;
        state.isError = null;
        state.getUsersRequestId = action.meta.requestId;
      })
      .addCase(getUsersThunk.fulfilled, (state, action) => {
        if (state.getUsersRequestId !== action.meta.requestId) return;

        state.isLoading = false;
        state.getUsersRequestId = null;
        state.users = action.payload.data;
        state.total = action.payload.total;
      })
      .addCase(getUsersThunk.rejected, (state, action) => {
        if (state.getUsersRequestId !== action.meta.requestId) return;

        state.isLoading = false;
        state.getUsersRequestId = null;
        state.isError = action.payload as string;
      });

    builder
      .addCase(getUserStatsThunk.pending, (state) => {
        state.statsLoading = true;
      })
      .addCase(getUserStatsThunk.fulfilled, (state, action) => {
        state.statsLoading = false;
        state.statsLoaded = true;
        state.stats = action.payload;
      })
      .addCase(getUserStatsThunk.rejected, (state, action) => {
        state.statsLoading = false;
        state.isError = action.payload as string;
      });

    builder
      .addCase(updateUserRoleThunk.fulfilled, (state, action) => {
        const updatedUser = action.payload.data;

        if (!updatedUser) return;

        if (
          state.accountType !== "all" &&
          updatedUser.role !== state.accountType
        ) {
          state.users = state.users.filter(
            (user) => user.$id !== updatedUser.$id,
          );
          state.total = Math.max(0, state.total - 1);
          return;
        }

        state.users = state.users.map((user) =>
          user.$id === updatedUser.$id ? updatedUser : user,
        );
      })
      .addCase(updateUserRoleThunk.rejected, (state, action) => {
        state.isError = action.payload as string;
      });

    builder
      .addCase(updateUserStatusThunk.fulfilled, (state, action) => {
        const updatedUser = action.payload.data;

        if (!updatedUser) return;

        const previousUser = state.users.find(
          (user) => user.$id === updatedUser.$id,
        );

        if (previousUser) {
          const wasActive = previousUser.isActive !== false;
          const isActive = updatedUser.isActive !== false;

          if (wasActive !== isActive) {
            if (isActive) {
              state.stats.activeUsers += 1;
              state.stats.inactiveUsers = Math.max(
                0,
                state.stats.inactiveUsers - 1,
              );
            } else {
              state.stats.inactiveUsers += 1;
              state.stats.activeUsers = Math.max(
                0,
                state.stats.activeUsers - 1,
              );
            }
          }
        }

        state.users = state.users.map((user) =>
          user.$id === updatedUser.$id ? updatedUser : user,
        );
      })
      .addCase(updateUserStatusThunk.rejected, (state, action) => {
        state.isError = action.payload as string;
      });

    builder
      .addCase(deleteUserThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(deleteUserThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        const deletedUser = state.users.find(
          (user) => user.$id === action.payload,
        );

        state.users = state.users.filter((user) => user.$id !== action.payload);

        state.total = Math.max(0, state.total - 1);
        state.stats.totalUsers = Math.max(0, state.stats.totalUsers - 1);

        if (deletedUser) {
          if (deletedUser.isActive === false) {
            state.stats.inactiveUsers = Math.max(
              0,
              state.stats.inactiveUsers - 1,
            );
          } else {
            state.stats.activeUsers = Math.max(0, state.stats.activeUsers - 1);
          }

          const joinedDate = new Date(deletedUser.$createdAt);
          const now = new Date();

          if (
            joinedDate.getMonth() === now.getMonth() &&
            joinedDate.getFullYear() === now.getFullYear()
          ) {
            state.stats.newUsers = Math.max(0, state.stats.newUsers - 1);
          }
        }

        if (state.users.length === 0 && state.page > 1) {
          state.page -= 1;
        }
      })
      .addCase(deleteUserThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload as string;
      });
  },
});

export const {
  setUsersPage,
  setUsersLimit,
  setUsersSearch,
  setUsersStatus,
  setUsersAccountType,
  setUsersSort,
  clearUsersError,
} = usersSlice.actions;

export default usersSlice.reducer;
