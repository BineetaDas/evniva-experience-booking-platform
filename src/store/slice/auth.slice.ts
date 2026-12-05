
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { AuthState } from "../../types/interfaces/auth/auth.interface";
import type { SignUpData } from "../../types/interfaces/auth/register.interface";
import type { LoginPayload } from "../../types/interfaces/auth/login.interface";
import type { AuthMode } from "../../types/type/auth/auth.type";

import {
  loginuserfns,
  logoutuserfns,
  registeruserfns,
} from "../../services/helper/api-functions/auth.function";

import Cookie from "js-cookie";

// Initial State
const initialState: AuthState = {
  authDialog: false,
  authMode: "LOGIN",
  isLoading: false,
  isError: null,
  isAuthenticate: !!Cookie.get("user"),
  role: Cookie.get("role") || null,
  user: Cookie.get("user")
    ? JSON.parse(Cookie.get("user") as string)
    : null,
};

// Register
export const registeruser = createAsyncThunk(
  "auth/register",
  async (payload: SignUpData, { rejectWithValue }) => {
    const response = await registeruserfns(payload);

    if (!response.success) {
      return rejectWithValue(response.message);
    }

    return response.data;
  },
);

// Login
export const loginuser = createAsyncThunk(
  "auth/login",
  async (payload: LoginPayload, { rejectWithValue }) => {
    const response = await loginuserfns(payload);

    if (!response.success) {
      return rejectWithValue(response.message);
    }

    return response;
  },
);

// Logout
export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    const response = await logoutuserfns();

    if (!response.success) {
      return rejectWithValue(response.message);
    }

    return response;
  },
);

// Auth Slice
const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    openAuthDialog: (state) => {
      state.authDialog = true;
    },

    closeAuthDialog: (state) => {
      state.authDialog = false;
    },

    setAuthMode: (state, action: PayloadAction<AuthMode>) => {
      state.authMode = action.payload;
    },

    clearAuthError: (state) => {
      state.isError = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // Register Pending
      .addCase(registeruser.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      // Register Fulfilled
      .addCase(registeruser.fulfilled, (state) => {
        state.isLoading = false;
        state.isError = null;
        state.authDialog = true;
        state.authMode = "LOGIN";
      })

      // Register Rejected
      .addCase(registeruser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload as string;
      })

      // Login Pending
      .addCase(loginuser.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      // Login Fulfilled
      .addCase(loginuser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticate = true;
        state.user = action.payload.data ?? null;
        state.role = action.payload.data?.role ?? null;
        state.authDialog = false;
        state.isError = null;

        Cookie.set("user", JSON.stringify(action.payload.data));
        Cookie.set("role", action.payload.data?.role ?? "user");
      })

      // Login Rejected
      .addCase(loginuser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload as string;
      })

      // Logout Pending
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      // Logout Fulfilled
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false;
        state.isAuthenticate = false;
        state.user = null;
        state.role = null;
        state.authDialog = false;
        state.authMode = "LOGIN";
        state.isError = null;

        Cookie.remove("user");
        Cookie.remove("role");
      })

      // Logout Rejected
      .addCase(logoutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload as string;
      });
  },
});

export const {
  openAuthDialog,
  closeAuthDialog,
  setAuthMode,
  clearAuthError,
} = authSlice.actions;

export default authSlice.reducer;
