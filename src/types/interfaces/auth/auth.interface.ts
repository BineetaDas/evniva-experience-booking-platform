export interface AuthState {
  authDialog: boolean;
  authMode: "LOGIN" | "SIGNUP";
  isLoading: boolean;
  isError: string | null;
  isAuthenticate: boolean;
  user: any | null;
  // role: "admin" | "user" | null;
  role: string | null;
}
